// Stripe webhook: the only place an order becomes paid.
//
// Signature is verified against STRIPE_WEBHOOK_SECRET before anything is
// trusted. Idempotency is on the Stripe event ID in stripe_events: a
// finished event is acknowledged as a duplicate, an unfinished one is
// reprocessed when Stripe retries. On payment the order is marked paid, a
// download token is created (hash stored, 7 days, max 5 downloads) and the
// download link is emailed through Resend. Refunds and chargebacks revoke
// every download token on the order.

import {
  DOWNLOAD_TOKEN_MAX_DOWNLOADS,
  downloadTokenExpiry,
  generateDownloadToken,
  hashDownloadToken,
  isCheckoutTier,
  planWebhookEvent,
} from "../_shared/checkout.ts";
import {
  json,
  sendResendEmail,
  serviceClient,
  siteUrl,
  stripeClient,
} from "../_shared/stripeEdge.ts";
import { ensurePackFile } from "../_shared/packFiles.ts";
import Stripe from "https://esm.sh/stripe@14.21.0?target=deno";

type Supabase = ReturnType<typeof serviceClient>;

async function fulfilOrder(
  supabase: Supabase,
  session: Stripe.Checkout.Session,
): Promise<void> {
  if (session.payment_status !== "paid") return; // async payment not settled yet

  const tier = isCheckoutTier(session.metadata?.tier)
    ? session.metadata.tier
    : null;
  const email =
    session.customer_details?.email ?? session.customer_email ?? null;
  const paymentIntentId =
    typeof session.payment_intent === "string"
      ? session.payment_intent
      : session.payment_intent?.id ?? null;
  const customerId =
    typeof session.customer === "string"
      ? session.customer
      : session.customer?.id ?? null;

  const paidFields = {
    status: "paid",
    email,
    stripe_checkout_session_id: session.id,
    stripe_payment_intent_id: paymentIntentId,
    stripe_customer_id: customerId,
    amount_total_cents: session.amount_total,
    amount_tax_cents: session.total_details?.amount_tax ?? null,
    currency: session.currency,
    paid_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  // Prefer the pending order created before checkout; fall back to an
  // upsert by session ID so a paid session is never lost.
  let orderId: string | null = session.metadata?.order_id ?? null;
  if (orderId) {
    const { data } = await supabase
      .from("orders")
      .update(paidFields)
      .eq("id", orderId)
      .select("id, fulfilment_email_sent_at")
      .maybeSingle();
    if (!data) orderId = null;
    else if (data.fulfilment_email_sent_at) return; // already fulfilled
  }
  if (!orderId) {
    if (!tier) throw new Error(`Paid session ${session.id} has no tier metadata`);
    const { data, error } = await supabase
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

  // Generate the buyer's pack (PDF and DOCX in one zip) into private
  // storage. A failure here is logged and does not block the email:
  // download-pack retries generation, and until the file exists a download
  // answers pack_not_ready without using one of the 5 downloads.
  await ensurePackFile(supabase, orderId);

  if (!email) return; // no address to send to; success page token still works

  const token = generateDownloadToken();
  const { error: tokenError } = await supabase.from("download_tokens").insert({
    order_id: orderId,
    token_hash: await hashDownloadToken(token),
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
    // Leave fulfilment_email_sent_at unset and fail the webhook so Stripe
    // retries; a fresh token is minted on the retry.
    throw new Error(`Fulfilment email to order ${orderId} failed`);
  }

  const { error: markError } = await supabase
    .from("orders")
    .update({
      fulfilment_email_sent_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", orderId);
  if (markError) throw markError;
}

async function revokeOrder(
  supabase: Supabase,
  charge: Stripe.Charge,
  status: "refunded" | "disputed",
): Promise<void> {
  const paymentIntentId =
    typeof charge.payment_intent === "string"
      ? charge.payment_intent
      : charge.payment_intent?.id ?? null;
  if (!paymentIntentId) return;

  const { data: order } = await supabase
    .from("orders")
    .select("id, email")
    .eq("stripe_payment_intent_id", paymentIntentId)
    .maybeSingle();
  if (!order) return;

  const now = new Date().toISOString();
  const { error: orderError } = await supabase
    .from("orders")
    .update({
      status,
      ...(status === "refunded" ? { refunded_at: now } : {}),
      updated_at: now,
    })
    .eq("id", order.id);
  if (orderError) throw orderError;

  const { error: revokeError } = await supabase
    .from("download_tokens")
    .update({ revoked_at: now, revoked_reason: status })
    .eq("order_id", order.id)
    .is("revoked_at", null);
  if (revokeError) throw revokeError;

  if (status === "refunded" && order.email) {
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

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  const stripe = stripeClient();
  const webhookSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET");
  if (!stripe || !webhookSecret) {
    return json({ error: "webhook_not_configured" }, 503);
  }

  const signature = req.headers.get("stripe-signature");
  if (!signature) return json({ error: "missing_signature" }, 400);

  let event: Stripe.Event;
  try {
    const rawBody = await req.text();
    event = await stripe.webhooks.constructEventAsync(
      rawBody,
      signature,
      webhookSecret,
      undefined,
      Stripe.createSubtleCryptoProvider(),
    );
  } catch {
    return json({ error: "invalid_signature" }, 400);
  }

  const supabase = serviceClient();
  try {
    const { data: existing } = await supabase
      .from("stripe_events")
      .select("event_id, processed_at")
      .eq("event_id", event.id)
      .maybeSingle();

    const plan = planWebhookEvent(event.type, Boolean(existing?.processed_at));
    if (plan.action === "duplicate") {
      return json({ received: true, duplicate: true });
    }
    if (!existing) {
      const { error } = await supabase
        .from("stripe_events")
        .insert({ event_id: event.id, event_type: event.type });
      // A concurrent delivery may have inserted first; that is fine, the
      // order writes below are idempotent and only one email is marked sent.
      if (error && error.code !== "23505") throw error;
    }

    switch (plan.action) {
      case "fulfil_order":
        await fulfilOrder(supabase, event.data.object as Stripe.Checkout.Session);
        break;
      case "expire_order": {
        const session = event.data.object as Stripe.Checkout.Session;
        await supabase
          .from("orders")
          .update({ status: "expired", updated_at: new Date().toISOString() })
          .eq("stripe_checkout_session_id", session.id)
          .eq("status", "pending");
        break;
      }
      case "revoke_for_refund":
        await revokeOrder(supabase, event.data.object as Stripe.Charge, "refunded");
        break;
      case "revoke_for_dispute": {
        const dispute = event.data.object as Stripe.Dispute;
        await revokeOrder(
          supabase,
          { payment_intent: dispute.payment_intent } as Stripe.Charge,
          "disputed",
        );
        break;
      }
      case "ignore":
        break;
    }

    const { error: doneError } = await supabase
      .from("stripe_events")
      .update({ processed_at: new Date().toISOString() })
      .eq("event_id", event.id);
    if (doneError) throw doneError;

    return json({ received: true });
  } catch (err) {
    // Non-200 makes Stripe retry; processed_at stays unset so the retry
    // reprocesses instead of being treated as a duplicate.
    console.error(`stripe-webhook ${event.type} ${event.id} failed:`, err);
    return json({ error: "webhook_processing_failed" }, 500);
  }
});
