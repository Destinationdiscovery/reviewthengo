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

export type MissingPackField = { id: string; label: string };

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const obj = (v: unknown): Record<string, unknown> =>
  v && typeof v === "object" ? (v as Record<string, unknown>) : {};

/**
 * Required pack fields, checked before checkout starts. Ids match the
 * pd-* fields in PackDetailsForm (which carry the same labels in
 * data-required). Parsed defensively as strings: "" and "unsure" from the
 * checker count as not chosen. Distance only applies to EU/UK flights.
 * The server still re-checks eligibility before creating a session.
 */
export function validatePackInputs(
  packInputs: Record<string, unknown> = {},
): MissingPackField[] {
  const passenger = obj(packInputs["passenger"]);
  const checker = obj(packInputs["checker"]);
  const country = str(checker["country"]).toLowerCase();
  const missing: MissingPackField[] = [];
  const requireText = (id: string, label: string, value: unknown) => {
    if (!str(value)) missing.push({ id, label });
  };
  const requireChoice = (
    id: string,
    label: string,
    value: unknown,
    allowed: string[],
  ) => {
    if (!allowed.includes(str(value).toLowerCase())) missing.push({ id, label });
  };
  requireText("pd-name", "Your full name", passenger["fullName"] ?? packInputs["fullName"]);
  requireText("pd-airline", "Airline", packInputs["airline"]);
  requireText("pd-flight", "Flight number", packInputs["flightNumber"]);
  requireText("pd-date", "Flight date", packInputs["flightDate"]);
  requireText("pd-from", "Departure airport or city", packInputs["departure"]);
  requireText("pd-to", "Final destination airport or city", packInputs["arrival"]);
  requireChoice("pd-country", "Where your flight started", checker["country"], ["eu", "uk", "ca", "us"]);
  requireChoice("pd-issue", "What happened to your flight", checker["issue"], ["delay", "cancel", "bumped"]);
  requireChoice("pd-delay", "How late you arrived", checker["delay"], ["under3", "3to4", "4to6", "3to6", "6to9", "9plus"]);
  if (country === "eu" || country === "uk") {
    requireChoice("pd-distance", "Flight distance", checker["distance"], ["short", "medium", "long"]);
  }
  return missing;
}

function highlightMissingFields(missing: MissingPackField[]) {
  if (typeof document === "undefined") return;
  document.querySelectorAll("[data-required].field-error").forEach((el) => {
    el.classList.remove("field-error");
    el.removeAttribute("aria-invalid");
  });
  document.querySelectorAll(".field-inline-error").forEach((el) => el.remove());
  for (const field of missing) {
    const el = document.getElementById(field.id);
    if (el) {
      el.classList.add("field-error");
      el.setAttribute("aria-invalid", "true");
      const msg = document.createElement("p");
      msg.className = "field-error field-inline-error";
      msg.setAttribute("role", "alert");
      msg.textContent = `Fill in: ${field.label}. Nothing was charged.`;
      el.insertAdjacentElement("afterend", msg);
    }
  }
  const first = missing[0] ? document.getElementById(missing[0].id) : null;
  if (first) {
    if (typeof first.scrollIntoView === "function") {
      first.scrollIntoView({ block: "center", behavior: "smooth" });
    }
    first.focus({ preventScroll: true });
  }
}

/** Trust facts shown beside Buy and again above the embedded Pay form. */
function CheckoutTrust() {
  return (
    <div className="checkout-trust">
      <p><strong>Choose US$29.00 in checkout.</strong> Do not choose local currency: it may add about 4% conversion fee plus tax.</p>
      <ul>
        <li>Seller shown as <strong>Life Hacks</strong>, the seller for ReviewThenGo.</li>
        <li>Download after payment, plus emailed link: 7 days, up to 5 downloads.</li>
        <li>14-day refund if faulty, materially wrong, or delivery fails. No refund after successful download for change of mind or airline refusal. <a href="/terms-of-sale">Terms</a>.</li>
        <li>Checkout email gets delivery/receipt. Postal code is for tax.</li>
      </ul>
    </div>
  );
}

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
  const [notice, setNotice] = useState("");
  const [missing, setMissing] = useState<MissingPackField[]>([]);

  const [checkout, setCheckout] = useState<{
    tier: CheckoutTier;
    clientSecret: string;
  } | null>(null);
  const checkoutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (checkout) checkoutRef.current?.scrollIntoView({ block: "start" });
  }, [checkout]);
  useEffect(() => {
    if (missing.length && validatePackInputs(packInputs).length < missing.length) {
      const still = validatePackInputs(packInputs);
      setMissing(still);
      highlightMissingFields(still);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [packInputs]);

  async function buy(tier: CheckoutTier) {
    const missingFields = validatePackInputs(packInputs);
    if (missingFields.length > 0) {
      setMissing(missingFields);
      setError("");
      setCheckout(null);
      highlightMissingFields(missingFields);
      return;
    }
    setMissing([]);
    highlightMissingFields([]);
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
                <>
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
                <CheckoutTrust />
                </>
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
        {missing.length > 0 ? (
          <div className="note" role="alert">
            <p>
              Before checkout, fill in these required fields above. Nothing
              was charged.
            </p>
            <ul>
              {missing.map((field) => (
                <li key={field.id}>
                  <a href={`#${field.id}`}>{field.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {notice ? <p className="note" role="status">{notice}</p> : null}
        {error ? (
          <p className="note" role="alert">
            {error}
          </p>
        ) : null}
        {checkout ? (
          <div className="card checkout-shell" ref={checkoutRef} data-testid="claim-pack-checkout">
            <h3>
              Secure checkout: {CHECKOUT_PRICE_SPEC[checkout.tier].name},{" "}
              {CHECKOUT_PRICE_SPEC[checkout.tier].display}
            </h3>
            <CheckoutTrust />
            <Suspense fallback={<p className="note">Opening secure checkout...</p>}>
              <ClaimPackCheckout
                key={checkout.clientSecret}
                clientSecret={checkout.clientSecret}
              />
            </Suspense>
            <p>
              <button className="btn" type="button" onClick={() => { setCheckout(null); setNotice("Checkout cancelled. Nothing was charged. Your form is still filled in."); }}>
                Cancel checkout, pay nothing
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
            Choose US$29.00 in checkout. Local currency may add about 4%
            conversion fee plus tax. No amount is promised.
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
