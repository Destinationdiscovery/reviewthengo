import { trackClaimCta } from "@/lib/site";

export default function DeniedPackCTA({ airline, source }: { airline?: string; source: string }) {
  const name = airline ?? "the airline";
  return (
    <section className="card" aria-label="Denied claim help" style={{ margin: "28px 0" }}>
      <p className="eyebrow">Denied, ignored, or paid less?</p>
      <h2 className="s">Get help with a denied claim.</h2>
      <p>
        If {name} denies your claim, ignores you for 30 days, or pays less
        than the full entitlement, our Denial and Escalation Pack is $29 per
        booking. Escalation letters, evidence checklist, regulator pack and
        deadline sheet. No percentage, no payout promised.
      </p>
      <div className="btns">
        <a className="btn solid" href="/claim-pack#denial" onClick={() => trackClaimCta(source, "claim-pack")}>
          Buy the Claim Pack, $29
        </a>
      </div>
    </section>
  );
}
