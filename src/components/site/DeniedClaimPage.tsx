import { trackClaimCta } from "@/lib/site";

export default function DeniedClaimPage({ airline, pattern, extra }: { airline?: string; pattern?: string; extra?: string }) {
  const name = airline ?? "the airline";
  const title = airline ? `${airline} denied your claim? What to do next` : "Airline denied your claim? What to do next";
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Denied claim help</p>
        <h1>{title}</h1>
        <p className="lede">
          Reply to {name} in writing. Quote their reason back exactly and ask for the specific cause, the rule they relied on, and the evidence for your flight. {pattern ?? ""} In Canada, a large airline pays CAD 400, 700 or 1,000 by arrival delay when you were told 14 days or less before departure, arrived 3 hours or more late, and the cause was within airline control and not required for safety. File within 1 year of the flight. If your written claim is not resolved after 30 days, complain free to the Canadian Transportation Agency. {extra ?? ""}
        </p>
        <p>
          Need help? Our Denial and Escalation Pack is $29 per booking with escalation letters, evidence checklist, regulator pack and deadline sheet. No percentage, no payout promised.{" "}
          <a href="/claim-pack#denial" onClick={() => trackClaimCta(airline ? `${airline.toLowerCase().replaceAll(" ", "-")}-denied-page` : "generic-denied-page", "claim-pack")}>Buy the Claim Pack</a>.
        </p>
        <p className="hint">Sources checked Jan 1, 2027: Canadian Transportation Agency and Canada Air Passenger Protection Regulations. General information only, not legal advice. The airline decides your claim.</p>
      </div>
    </main>
  );
}
