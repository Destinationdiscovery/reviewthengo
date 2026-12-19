// Claim Pack orders, server side: starting a checkout, and everything the
// payment notifications do afterwards. The only place an order becomes paid
// is handleClaimPackEvent, after the notification's signature is verified.
//
// On payment the order is marked paid, the buyer's pack (PDF and DOCX in one
// zip) is generated into the private claim-packs bucket, a download token is
// created (hash stored, 7 days, max 5 downloads) and the link is emailed.
// Refunds and chargebacks revoke every download token on the order.
// Idempotency is on the event ID in stripe_events.

import type Stripe from "stripe";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { Json } from "@/integrations/supabase/types";
import {
  CHECKOUT_TIERS,
  DOWNLOAD_TOKEN_MAX_DOWNLOADS,
  downloadTokenExpiry,
  generateDownloadToken,
  hashDownloadToken,
  hashPackInputs,
  isCheckoutEnabled,
  isCheckoutTier,
  planWebhookEvent,
  type CheckoutTier,
} from "../../supabase/functions/_shared/checkout";
import { buildPackArchive, checkPackInputs } from "./claim-pack/edge";
import {
  createStripeClient,
  getStripeErrorMessage,
  type StripeEnv,
  type WebhookEvent,
} from "./stripe.server";

export const PACK_FILE_NAME = "reviewthengo-claim-pack.zip";
const MAX_PACK_INPUTS_BYTES = 16_384;

/** Human-readable price IDs, the same in test and live. */
export const PRICE_LOOKUP_KEYS: Record<CheckoutTier, string> = {
  "claim-pack": "claim_pack_onetime",
  "claim-pack-premium": "claim_pack_premium_onetime",
};

export type StartCheckoutResult =
  | { clientSecret: string; orderId: string }
  | { error: string };

function siteUrl(): string {
  return (process.env["SITE_URL"] ?? "https://reviewthengo.com").replace(/\/+$/, "");
}

export async function startClaimPackCheckout(args: {
  tier: CheckoutTier;
  packInputs: Record<string, unknown>;
  origin: string;
  environment: StripeEnv;
}): Promise<StartCheckoutResult> {
  // CHECKOUT_ENABLED opens real sales. CHECKOUT_TEST_ENABLED opens test
  // payments only, so a test run never opens the door to real money.
  const open =
    isCheckoutEnabled(process.env["CHECKOUT_ENABLED"]) ||
    (args.environment === "sandbox" &&
      isCheckoutEnabled(process.env["CHECKOUT_TEST_ENABLED"]));
  if (args.tier !== "claim-pack") return { error: "premium_coming_soon" };
  if (!open) return { error: "checkout_disabled" };
  const spec = CHECKOUT_TIERS[args.tier];
  if (
    new TextEncoder().encode(JSON.stringify(args.packInputs)).length >
    MAX_PACK_INPUTS_BYTES
  ) {
    return { error: "pack_inputs_too_large" };
  }
  // Fail closed before any payment: the pack must be generable from these
  // answers, and the checker must show the flight as possibly eligible.
  const packCheck = checkPackInputs(spec.tier, args.packInputs);
  if (!packCheck.ok) return { error: packCheck.reason };

  try {
    const stripe = createStripeClient(args.environment);
    const prices = await stripe.prices.list({
      lookup_keys: [PRICE_LOOKUP_KEYS[spec.tier]],
    });
    const price = prices.data[0];
    // Guard against a changed price: it must be the spec amount.
    if (
      !price ||
      price.unit_amount !== spec.amountCents ||
      price.currency !== spec.currency ||
      !price.active
    ) {
      console.error(`Price for ${spec.tier} does not match spec ${spec.amountCents} ${spec.currency}`);
      return { error: "checkout_misconfigured" };
    }
    const productId =
      typeof price.product === "string" ? price.product : price.product.id;
    const product = await stripe.products.retrieve(productId);

    const packInputsHash = await hashPackInputs(args.packInputs);
    const { data: order, error: orderError } = await supabaseAdmin
      .from("orders")
      .insert({
        tier: spec.tier,
        status: "pending",
        pack_inputs: args.packInputs as NonNullable<Json>,
        pack_inputs_hash: packInputsHash,
        environment: args.environment,
      })
      .select("id")
      .single();
    if (orderError || !order) throw orderError ?? new Error("order insert failed");

    const metadata = {
      tier: spec.tier,
      order_id: order.id,
      pack_inputs_hash: packInputsHash,
      managed_payments: "true",
    };
    // The pack answers stay in our database; the payment provider only gets
    // the tier, the order ID and a hash of the answers.
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      ui_mode: "embedded_page",
      line_items: [{ price: price.id, quantity: 1 }],
      return_url: `${args.origin}/checkout-success?session_id={CHECKOUT_SESSION_ID}`,
      // Tax is calculated, collected, filed and remitted for the seller.
      managed_payments: { enabled: true },
      metadata,
      payment_intent_data: { description: product.name, metadata },
    } as Stripe.Checkout.SessionCreateParams);

    const { error: updateError } = await supabaseAdmin
      .from("orders")
      .update({
        stripe_checkout_session_id: session.id,
        updated_at: new Date().toISOString(),
      })
      .eq("id", order.id);
    if (updateError) throw updateError;
    if (!session.client_secret) return { error: "checkout_failed" };
    return { clientSecret: session.client_secret, orderId: order.id };
  } catch (error) {
    console.error("Claim Pack checkout failed:", getStripeErrorMessage(error));
    return { error: getStripeErrorMessage(error) };
  }
}

/**
 * Generate a paid order's pack into private storage. Returns the storage
 * path, or null when the order is not paid or generation failed (the
 * download function then retries and no download is counted).
 */
export async function ensurePackFile(orderId: string): Promise<string | null> {
  const { data: order } = await supabaseAdmin
    .from("orders")
    .select("id, tier, status, pack_inputs, pack_storage_path")
    .eq("id", orderId)
    .maybeSingle();
  if (!order || order.status !== "paid" || !isCheckoutTier(order.tier)) return null;
  if (order.pack_storage_path) return order.pack_storage_path;

  let bytes: Uint8Array;
  try {
    bytes = buildPackArchive(order.tier, order.pack_inputs).bytes;
  } catch (err) {
    // Message only: never log the buyer's answers.
    console.error(
      `Pack generation failed for order ${order.id}:`,
      err instanceof Error ? err.message : "unknown error",
    );
    return null;
  }
  const path = `${order.id}/${PACK_FILE_NAME}`;
  const { error: uploadError } = await supabaseAdmin.storage
    .from("claim-packs")
    .upload(path, bytes, { contentType: "application/zip", upsert: true });
  if (uploadError) {
    console.error(`Pack upload failed for order ${order.id}:`, uploadError.message);
    return null;
  }
  const { error: updateError } = await supabaseAdmin
    .from("orders")
    .update({ pack_storage_path: path, updated_at: new Date().toISOString() })
    .eq("id", order.id);
  if (updateError) {
    console.error(`Pack path save failed for order ${order.id}:`, updateError.message);
    return null;
  }
  return path;
}

async function sendResendEmail(args: {
  to: string;
  subject: string;
  text: string;
}): Promise<boolean> {
  const apiKey = process.env["RESEND_API_KEY"];
  if (!apiKey) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env["EMAIL_FROM"] ?? "support@reviewthengo.com",
        to: [args.to],
        subject: args.subject,
        text: args.text,
      }),
    });
    if (!res.ok) console.error(`Order email failed with status ${res.status}`);
    return res.ok;
  } catch {
    return false;
  }
}

function idOf(value: unknown): string | null {
  if (typeof value === "string") return value;
  if (value && typeof value === "object" && "id" in value) {
    const id = (value as { id?: unknown }).id;
    return typeof id === "string" ? id : null;
  }
  return null;
}

async function fulfilOrder(session: any, env: StripeEnv): Promise<void> {
  // Delayed payment methods report "unpaid" until the money settles; the
  // async_payment_succeeded notification then comes through this same path.
  if (session.payment_status === "unpaid") return;

  const tier = isCheckoutTier(session.metadata?.tier) ? session.metadata.tier : null;
  const email: string | null =
    session.customer_details?.email ?? session.customer_email ?? null;

  const paidFields = {
    status: "paid",
    email,
    stripe_checkout_session_id: session.id as string,
    stripe_payment_intent_id: idOf(session.payment_intent),
    stripe_customer_id: idOf(session.customer),
    amount_total_cents: (session.amount_total ?? null) as number | null,
    amount_tax_cents: (session.total_details?.amount_tax ?? null) as number | null,
    currency: (session.currency ?? null) as string | null,
    environment: env,
    paid_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  // Prefer the pending order created before checkout; fall back to an
  // upsert by session ID so a paid session is never lost.
  let orderId: string | null = session.metadata?.order_id ?? null;
  if (orderId) {
    const { data: current } = await supabaseAdmin
      .from("orders")
      .select("id, status, paid_at, fulfilment_email_sent_at")
      .eq("id", orderId)
      .maybeSingle();
    if (!current) orderId = null;
    // A refunded or disputed order is never reopened by a late or repeated
    // payment notification.
    else if (current.status === "refunded" || current.status === "disputed") return;
    else {
      const { error } = await supabaseAdmin
        .from("orders")
        .update({ ...paidFields, paid_at: current.paid_at ?? paidFields.paid_at })
        .eq("id", orderId);
      if (error) throw error;
      if (current.fulfilment_email_sent_at) return; // already fulfilled
    }
  }
  if (!orderId) {
    if (!tier) throw new Error(`Paid session ${session.id} has no tier metadata`);
    const { data, error } = await supabaseAdmin
      .from("orders")
      .upsert(
        {
          ...paidFields,
          tier,
          pack_inputs: {},
          pack_inputs_hash: session.metadata?.pack_inputs_hash ?? "",
        },
        { onConflict: "stripe_checkout_session_id" },
      )
      .select("id, fulfilment_email_sent_at")
      .single();
    if (error || !data) throw error ?? new Error("order upsert failed");
    orderId = data.id;
    if (data.fulfilment_email_sent_at) return;
  }

  // A failure here is logged and does not block the email: the download
  // function retries generation, and until the file exists a download
  // answers pack_not_ready without using one of the 5 downloads.
  await ensurePackFile(orderId);

  if (!email) return; // no address to send to; success page token still works

  const token = generateDownloadToken();
  const tokenHash = await hashDownloadToken(token);
  const { error: tokenError } = await supabaseAdmin.from("download_tokens").insert({
    order_id: orderId,
    token_hash: tokenHash,
    source: "email",
    expires_at: downloadTokenExpiry(new Date()).toISOString(),
    max_downloads: DOWNLOAD_TOKEN_MAX_DOWNLOADS,
  });
  if (tokenError) throw tokenError;

  const packName = tier === "claim-pack-premium" ? "Claim Pack Premium" : "Claim Pack";
  const sent = await sendResendEmail({
    to: email,
    subject: `Your ReviewThenGo ${packName} download`,
    text: [
      `Thank you. Your ${packName} is ready to download:`,
      "",
      `${siteUrl()}/pack-download?token=${token}`,
      "",
      "The link works for 7 days and up to 5 downloads. Keep this email.",
      "If the link expires, reply to this email and we will send a new one.",
      "",
      "General information only, not legal advice. The airline decides your claim.",
    ].join("\n"),
  });
  if (!sent) {
    // Leave fulfilment_email_sent_at unset and fail the notification so it
    // is retried; a fresh token is minted on the retry.
    // The unsent token is removed so retries do not pile up unused links.
    await supabaseAdmin.from("download_tokens").delete().eq("token_hash", tokenHash);
    throw new Error(`Fulfilment email to order ${orderId} failed`);
  }

  const { error: markError } = await supabaseAdmin
    .from("orders")
    .update({
      fulfilment_email_sent_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", orderId);
  if (markError) throw markError;
}

async function revokeOrder(
  paymentIntentId: string | null,
  status: "refunded" | "disputed",
): Promise<void> {
  if (!paymentIntentId) return;
  const { data: order } = await supabaseAdmin
    .from("orders")
    .select("id, email, status")
    .eq("stripe_payment_intent_id", paymentIntentId)
    .maybeSingle();
  if (!order) return;

  const now = new Date().toISOString();
  const { error: orderError } = await supabaseAdmin
    .from("orders")
    .update({
      status,
      ...(status === "refunded" ? { refunded_at: now } : {}),
      updated_at: now,
    })
    .eq("id", order.id);
  if (orderError) throw orderError;

  const { error: revokeError } = await supabaseAdmin
    .from("download_tokens")
    .update({ revoked_at: now, revoked_reason: status })
    .eq("order_id", order.id)
    .is("revoked_at", null);
  if (revokeError) throw revokeError;

  if (status === "refunded" && order.status !== "refunded" && order.email) {
    await sendResendEmail({
      to: order.email,
      subject: "Your ReviewThenGo Claim Pack refund",
      text: [
        "Your Claim Pack payment has been refunded to your original payment method.",
        "The download link for the pack no longer works.",
        "Questions: reply to this email.",
      ].join("\n"),
    });
  }
}

/** Handle one verified payment notification. Throws to request a retry. */
export async function handleClaimPackEvent(
  event: WebhookEvent,
  env: StripeEnv,
): Promise<{ duplicate: boolean }> {
  const { data: existing } = await supabaseAdmin
    .from("stripe_events")
    .select("event_id, processed_at")
    .eq("event_id", event.id)
    .maybeSingle();

  const plan = planWebhookEvent(event.type, Boolean(existing?.processed_at));
  if (plan.action === "duplicate") return { duplicate: true };
  if (!existing) {
    const { error } = await supabaseAdmin
      .from("stripe_events")
      .insert({ event_id: event.id, event_type: event.type });
    // A concurrent delivery may have inserted first; the order writes below
    // are idempotent and only one email is marked sent.
    if (error && error.code !== "23505") throw error;
  }

  const object = event.data.object;
  switch (plan.action) {
    case "fulfil_order":
      await fulfilOrder(object, env);
      break;
    case "expire_order":
      await supabaseAdmin
        .from("orders")
        .update({ status: "expired", updated_at: new Date().toISOString() })
        .eq("stripe_checkout_session_id", object.id)
        .eq("status", "pending");
      break;
    case "revoke_for_refund":
      await revokeOrder(idOf(object.payment_intent), "refunded");
      break;
    case "revoke_for_dispute":
      await revokeOrder(idOf(object.payment_intent), "disputed");
      break;
    case "ignore":
      break;
  }

  const { error: doneError } = await supabaseAdmin
    .from("stripe_events")
    .update({ processed_at: new Date().toISOString() })
    .eq("event_id", event.id);
  if (doneError) throw doneError;
  return { duplicate: false };
}
