// Claim Pack pricing tiers. Coming soon by default: buy buttons only appear
// when VITE_CHECKOUT_ENABLED=true at build time, and the checkout server
// function refuses unless its own CHECKOUT_ENABLED secret is also "true". Until both are on, nothing here
// is for sale, there is no checkout, and no payment is taken.

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  CHECKOUT_PRICE_SPEC,
  isClaimPackCheckoutVisible,
  paymentsEnvironment,
  startCheckout,
  type CheckoutTier,
} from "@/lib/stripe";

const ClaimPackCheckout = lazy(() => import("./ClaimPackCheckout"));

const CHECKOUT_ERROR_COPY: Record<string, string> = {
  checkout_disabled:
    "Public sales are not open yet while we finish delivery checks. Nothing was charged.",
  premium_coming_soon:
    "Premium is coming soon and cannot be purchased. Nothing was charged.",
  pack_details_invalid:
    "Fill in the required flight details above first, so your pack can be written for your flight. Nothing was charged.",
  pack_not_eligible:
    "Based on your answers, the checker does not show this flight as possibly eligible, so we have not started checkout. Nothing was charged. The free guide explains the rule.",
};

export const PRICING_TIERS = [
  {
    id: "free-guide",
    name: "Free guide",
    price: "Free",
    tagline: "Do it yourself, step by step.",
    features: [
      "The rule for Europe, the UK, Canada and the USA",
      "Amounts and deadlines by country",
      "Evidence to gather and where to file",
    ],
    cta: "Read the free guide",
    href: "/free-guide",
    featured: false,
  },
  {
    id: "claim-pack",
    name: "Claim Pack",
    price: "USD 29",
    tagline: "Best deal. One flat price, no percentage.",
    features: [
      "Personalised claim letter for your exact flight",
      "Evidence checklist and escalation letters",
      "Regulator complaint pack and deadline sheet",
      "PDF plus editable DOCX, download and email delivery",
    ],
    cta: "Join the waitlist",
    href: "#waitlist",
    featured: true,
  },
  {
    id: "claim-pack-premium",
    name: "Claim Pack Premium",
    price: "Coming soon",
    tagline: "Not for sale. In development.",
    features: [
      "Everything in Claim Pack",
      "Airline reply review template pack",
      "Second escalation and regulator follow-up letters",
      "Priority email support on using the pack",
    ],
    cta: "Join the waitlist",
    href: "#waitlist",
    featured: false,
  },
] as const;

export default function PricingTiers({
  checkoutEnabled = isClaimPackCheckoutVisible(),
  packInputs = {},
}: {
  /** Override for tests; defaults to the VITE_CHECKOUT_ENABLED build flag. */
  checkoutEnabled?: boolean;
  /** Pack answers collected before checkout, sent to our own server only. */
  packInputs?: Record<string, unknown>;
} = {}) {
  const [busyTier, setBusyTier] = useState<CheckoutTier | null>(null);
  const [error, setError] = useState("");

  const [checkout, setCheckout] = useState<{
    tier: CheckoutTier;
    clientSecret: string;
  } | null>(null);
  const checkoutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (checkout) checkoutRef.current?.scrollIntoView({ block: "start" });
  }, [checkout]);

  async function buy(tier: CheckoutTier) {
    setBusyTier(tier);
    setError("");
    setCheckout(null);
    try {
      const clientSecret = await startCheckout(tier, packInputs);
      setCheckout({ tier, clientSecret });
      setBusyTier(null);
    } catch (err) {
      setBusyTier(null);
      const code = err instanceof Error ? err.message : "";
      setError(
        CHECKOUT_ERROR_COPY[code] ??
          "Checkout could not start. Nothing was charged. Please try again, or join the waitlist below.",
      );
    }
  }

  return (
    <section
      className="band"
      aria-label={
        checkoutEnabled
          ? "Claim Pack pricing"
          : "Claim Pack pricing, coming soon"
      }
    >
      <div className="wrap">
        <h2 className="s">Flat price. No percentage.</h2>
        <p className="sub">
          Claims companies keep about 35%: EUR 210 of EUR 600, GBP 182 of GBP
          520, CAD 350 of CAD 1,000, USD 752.50 of USD 2,150. The Claim Pack is
          one flat price. You keep everything the airline pays. No amount is
          promised. The airline decides your claim.
        </p>
        <div className="tools">
          {PRICING_TIERS.map((tier) => (
            <div className="tool" key={tier.id}>
              <h3>
                {tier.name}: {tier.price}
              </h3>
              <p>
                <strong>{tier.tagline}</strong>
              </p>
              <ul>
                {tier.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              {checkoutEnabled && tier.id === "claim-pack" ? (
                <p>
                  <button
                    className="btn solid"
                    type="button"
                    disabled={busyTier !== null}
                    onClick={() => buy(tier.id as CheckoutTier)}
                  >
                    {busyTier === tier.id
                      ? "Opening secure checkout..."
                      : `Buy the ${tier.name}: ${tier.price}`}
                  </button>
                </p>
              ) : tier.id === "claim-pack-premium" ? (
                <p><button className="btn" type="button" disabled>Coming soon</button></p>
              ) : (
                <p>
                  <a className="btn" href={tier.href}>{tier.cta}</a>
                </p>
              )}
            </div>
          ))}
        </div>
        {error ? (
          <p className="note" role="alert">
            {error}
          </p>
        ) : null}
        {checkout ? (
          <div className="card" ref={checkoutRef} data-testid="claim-pack-checkout">
            <h3>
              Secure checkout: {CHECKOUT_PRICE_SPEC[checkout.tier].name},{" "}
              {CHECKOUT_PRICE_SPEC[checkout.tier].display}
            </h3>
            <Suspense fallback={<p className="note">Opening secure checkout...</p>}>
              <ClaimPackCheckout
                key={checkout.clientSecret}
                clientSecret={checkout.clientSecret}
              />
            </Suspense>
            <p>
              <button type="button" onClick={() => setCheckout(null)}>
                Cancel checkout
              </button>
            </p>
          </div>
        ) : null}
        {checkoutEnabled && paymentsEnvironment() === "sandbox" ? (
          <p className="note" role="status">
            Test mode. Payments made here use test cards only and no real
            money is taken.
          </p>
        ) : null}
        {checkoutEnabled ? (
          <p className="note">
            Prices in USD; local currency and any tax are shown at checkout
            before you pay. No amount is promised. The airline decides your
            claim.
          </p>
        ) : (
          <p className="note">
            Coming soon. Not for sale yet, no checkout on this site, and no
            payment is taken. Prices in USD; local currency and any tax shown at
            checkout when sales open.
          </p>
        )}
      </div>
    </section>
  );
}
