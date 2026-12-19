// Claim Pack pricing tiers. Coming soon: nothing here is for sale, there is
// no checkout, and no payment is taken. Prices are the launch spec approved
// for display only until payment and download delivery pass test mode.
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
    price: "USD 99",
    tagline: "Everything in Claim Pack, plus reply help.",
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

export default function PricingTiers() {
  return (
    <section className="band" aria-label="Claim Pack pricing, coming soon">
      <div className="wrap">
        <h2 className="s">Flat price. No percentage.</h2>
        <p className="sub">
          Claims companies keep about 35%: EUR 210 of EUR 600, GBP 182 of
          GBP 520, CAD 350 of CAD 1,000, USD 752.50 of USD 2,150. The Claim
          Pack is one flat price. You keep everything the airline pays. No
          amount is promised. The airline decides your claim.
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
              <p>
                <a href={tier.href}>{tier.cta}</a>
              </p>
            </div>
          ))}
        </div>
        <p className="note">
          Coming soon. Not for sale yet, no checkout on this site, and no
          payment is taken. Prices in USD; local currency and any tax shown
          at checkout when sales open.
        </p>
      </div>
    </section>
  );
}
