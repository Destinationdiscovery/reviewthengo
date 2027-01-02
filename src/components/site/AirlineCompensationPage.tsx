import { trackClaimCta } from "@/lib/site";

export type AirlinePageConfig = {
  name: string; slug: string; eyebrow: string; h1: string; lede: string;
  primaryRegion: "eu" | "uk" | "us"; claimUrl: string; claimLabel: string;
  claimNote: string; scopeNote: string; deadlineNote: string;
  faq: { q: string; a: string }[];
};

export default function AirlineCompensationPage({ c }: { c: AirlinePageConfig }) {
  const isUs = c.primaryRegion === "us";
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">{c.eyebrow}</p>
        <h1>{c.h1}</h1>
        <p className="lede">{c.lede}</p>
      </div>
      <div className="wrap">
        <h2 className="s">What {c.name} may have to pay.</h2>
        <div style={{ overflowX: "auto" }}>
          {isUs ? (
            <table>
              <thead><tr><th scope="col">What happened</th><th scope="col">USA departure</th><th scope="col">Europe or UK departure</th></tr></thead>
              <tbody>
                <tr><td>Delayed 3+ hours</td><td>No fixed cash payment</td><td>€250 to €600 or £220 to £520 may apply</td></tr>
                <tr><td>Cancelled, you do not travel</td><td>Automatic refund to original payment</td><td>Refund or rerouting, plus fixed compensation may apply</td></tr>
                <tr><td>Denied boarding, bumped</td><td>200% of one-way fare up to US$1,075, or 400% up to US$2,150</td><td>€250 to €600 or £220 to £520 may apply</td></tr>
              </tbody>
            </table>
          ) : (
            <table>
              <thead><tr><th scope="col">Flight distance</th><th scope="col">Europe departure</th><th scope="col">UK departure</th></tr></thead>
              <tbody>
                <tr><td>Up to 1,500 km</td><td>€250</td><td>£220</td></tr>
                <tr><td>1,500 to 3,500 km</td><td>€400</td><td>£350</td></tr>
                <tr><td>Over 3,500 km</td><td>€600</td><td>£520</td></tr>
              </tbody>
            </table>
          )}
        </div>
        <p>{c.scopeNote}</p>
        <p>{c.deadlineNote}</p>
        <div className="btns">
          <a className="btn solid" href={c.claimUrl} target="_blank" rel="noreferrer">File free on the official {c.name} claim page</a>
        </div>
        <p>{c.claimNote}</p>
        <p>
          If {c.name} denies your claim, ignores you for 30 days, or pays less than the full entitlement, our Denial and Escalation Pack is $29 per booking with escalation letters, evidence checklist, regulator pack and deadline sheet. No percentage, no payout promised.{" "}
          <a href="/claim-pack#denial" onClick={() => trackClaimCta(c.slug, "claim-pack")}>Get help with a denied claim</a>.
        </p>
      </div>
    </main>
  );
}
