// Create a Stripe Checkout session for the Claim Pack (USD 29) or
// Claim Pack Premium (USD 99).
//
// Disabled by default, twice over: the frontend only shows buy buttons when
// VITE_CHECKOUT_ENABLED=true, and this function refuses unless the
// CHECKOUT_ENABLED secret is "true" and the Stripe secrets are set. Price
// IDs come from STRIPE_PRICE_CLAIM_PACK / STRIPE_PRICE_PREMIUM secrets and
// are checked against the USD 29 / USD 99 spec before a session is made, so
// a mis-pasted price cannot quietly sell the pack at the wrong amount.
//
// The buyer's pack answers are stored on a pending order row; Stripe
// metadata carries only the tier, the order ID, and a hash of the answers.

import {
  CHECKOUT_TIERS,
  hashPackInputs,
  isCheckoutEnabled,
  isCheckoutTier,
} from "../_shared/checkout.ts";
// @deno-types="../_shared/claimPackBundle.d.ts"
import { checkPackInputs } from "../_shared/claimPackBundle.js";
import {
  corsHeaders,
  json,
  serviceClient,
  siteUrl,
  stripeClient,
} from "../_shared/stripeEdge.ts";

const MAX_PACK_INPUTS_BYTES = 16_384;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  if (!isCheckoutEnabled(Deno.env.get("CHECKOUT_ENABLED"))) {
    return json({ error: "checkout_disabled" }, 503);
  }
  const stripe = stripeClient();
  if (!stripe) return json({ error: "checkout_not_configured" }, 503);

  let body: { tier?: unknown; packInputs?: unknown; email?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ error: "invalid_json" }, 400);
  }
  if (!isCheckoutTier(body.tier)) return json({ error: "invalid_tier" }, 400);
  const spec = CHECKOUT_TIERS[body.tier];

  const packInputs =
    body.packInputs && typeof body.packInputs === "object" &&
      !Array.isArray(body.packInputs)
      ? (body.packInputs as Record<string, unknown>)
      : {};
  if (new TextEncoder().encode(JSON.stringify(packInputs)).length > MAX_PACK_INPUTS_BYTES) {
    return json({ error: "pack_inputs_too_large" }, 400);
  }
  // Fail closed before any payment: the pack must be generable from these
  // answers, and the checker must show the flight as possibly eligible.
  const packCheck = checkPackInputs(spec.tier, packInputs);
  if (!packCheck.ok) return json({ error: packCheck.reason }, 400);

  const email =
    typeof body.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())
      ? body.email.trim().toLowerCase()
      : undefined;

  const priceId = Deno.env.get(spec.priceSecretName);
  if (!priceId) return json({ error: "checkout_not_configured" }, 503);

  try {
    // Guard against a wrong price ID in secrets: it must be the spec amount.
    const price = await stripe.prices.retrieve(priceId);
    if (
      price.unit_amount !== spec.amountCents ||
      price.currency !== spec.currency ||
      !price.active
    ) {
      console.error(
        `Price in ${spec.priceSecretName} does not match spec ${spec.amountCents} ${spec.currency}`,
      );
      return json({ error: "checkout_misconfigured" }, 500);
    }

    const packInputsHash = await hashPackInputs(packInputs);
    const supabase = serviceClient();
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        tier: spec.tier,
        status: "pending",
        email: email ?? null,
        pack_inputs: packInputs,
        pack_inputs_hash: packInputsHash,
      })
      .select("id")
      .single();
    if (orderError || !order) throw orderError ?? new Error("order insert failed");

    const automaticTax = isCheckoutEnabled(
      Deno.env.get("STRIPE_AUTOMATIC_TAX_ENABLED"),
    );
    const adaptivePricing = isCheckoutEnabled(
      Deno.env.get("STRIPE_ADAPTIVE_PRICING_ENABLED"),
    );

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${siteUrl()}/checkout-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl()}/claim-pack?checkout=cancelled`,
      customer_email: email,
      customer_creation: "always",
      // Stripe Tax calculates tax at checkout when enabled. It needs the
      // buyer's address, and tax registrations must exist in Stripe first
      // (see docs/stripe-setup.md). Off until Tommy turns it on.
      automatic_tax: { enabled: automaticTax },
      billing_address_collection: automaticTax ? "required" : "auto",
      ...(adaptivePricing
        ? { adaptive_pricing: { enabled: true } } as Record<string, unknown>
        : {}),
      metadata: {
        tier: spec.tier,
        order_id: order.id,
        pack_inputs_hash: packInputsHash,
      },
      payment_intent_data: {
        metadata: {
          tier: spec.tier,
          order_id: order.id,
          pack_inputs_hash: packInputsHash,
        },
      },
    });

    const { error: updateError } = await supabase
      .from("orders")
      .update({ stripe_checkout_session_id: session.id, updated_at: new Date().toISOString() })
      .eq("id", order.id);
    if (updateError) throw updateError;

    return json({ url: session.url, orderId: order.id });
  } catch (err) {
    console.error("create-checkout-session failed:", err);
    return json({ error: "checkout_failed" }, 500);
  }
});
