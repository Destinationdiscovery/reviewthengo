import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { RULES_LAST_CHECKED } from "@/lib/rule-dates";
import { trackClaimCta } from "@/lib/site";

export type AirlinePageConfig = {
  name: string; slug: string; eyebrow: string; h1: string; lede: string;
  primaryRegion: "eu" | "uk" | "us"; claimUrl: string; claimLabel: string;
  claimNote: string; scopeNote: string; deadlineNote: string;
  faq: { q: string; a: string }[];
};

export default function AirlineCompensationPage({ c }: { c: AirlinePageConfig }) {
  const primary = c.primaryRegion;
  const secondary = primary === "uk" ? "eu" : primary === "us" ? "eu" : "uk";
  const regionName = (r: string) => (r === "uk" ? "UK" : r === "us" ? "USA" : "Europe");
  const isUs = primary === "us";
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">{c.eyebrow}</p>
        <h1>{c.h1}</h1>
        <p className="lede">{c.lede}</p>
        <div className="btns">
          <a className="btn solid" href={c.claimUrl} target="_blank" rel="noreferrer">Official {c.name} claim page</a>
          <a className="btn" href={`/free-guide#${primary}`}>Free guide steps</a>
        </div>
        <p>Checking flight status today? See <a href="/flight-status">delayed and cancelled flights today</a>, then check if money may be owed for your flight.</p>
      </div>
      <div className="wrap">
        <h2 className="s">What {c.name} may have to pay.</h2>
        {isUs ? (<>
        <div style={{ overflowX: "auto" }}><table>
          <thead><tr><th scope="col">What happened</th><th scope="col">USA departure</th><th scope="col">Europe or UK departure</th></tr></thead>
          <tbody>
            <tr><td>Delayed 3+ hours</td><td>No fixed cash payment</td><td>€250 to €600 or £220 to £520 may apply</td></tr>
            <tr><td>Cancelled, you do not travel</td><td>Automatic refund to original payment</td><td>Refund or rerouting, plus fixed compensation may apply</td></tr>
            <tr><td>Denied boarding, bumped</td><td>200% of one-way fare up to US$1,075, or 400% up to US$2,150</td><td>€250 to €600 or £220 to £520 may apply</td></tr>
          </tbody></table></div>
        <p>Where your flight started decides the rule, not the airline logo. A {c.name} flight departing Europe or the UK can carry fixed compensation even though a USA departure generally cannot for delay alone. Canada departures can carry CAD 400, 700 or 1,000 on a large airline when conditions are met.</p>
        <p className="hint">USA refund and denied boarding rules checked {RULES_LAST_CHECKED} against the <a href="https://www.transportation.gov/airconsumer">US Department of Transportation</a>. No payout is promised.</p>
        </>) : (<>
        <div style={{ overflowX: "auto" }}><table>
          <thead><tr><th scope="col">Flight distance</th><th scope="col">Europe departure</th><th scope="col">UK departure</th></tr></thead>
          <tbody>
            <tr><td>Up to 1,500 km</td><td>€250</td><td>£220</td></tr>
            <tr><td>1,500 to 3,500 km</td><td>€400</td><td>£350</td></tr>
            <tr><td>Over 3,500 km</td><td>€600</td><td>£520</td></tr>
          </tbody></table></div>
        <p>These are per passenger amounts for a qualifying cancellation, denied boarding, or arrival at your final destination 3 hours or more late. On a flight over 3,500 km, rerouting that gets you there 3 to under 4 hours late can reduce the amount by half, to €300 in Europe or £260 in the UK. A shorter intra-Europe flight over 3,500 km is €400, not €600. The checker works through distance, notice and rerouting for your flight.</p>
        <p className="hint">Amounts checked {RULES_LAST_CHECKED} against the <a href="https://transport.ec.europa.eu/background/questions-and-answers-revised-eu-air-passenger-rights_en">European Commission</a> and the <a href="https://www.caa.co.uk/air-passengers/travel-problems-and-rights/travel-complaints/consumer-protection-law">UK Civil Aviation Authority</a>.</p>
        </>)}

        <h2 className="s">When the amounts apply.</h2>
        <p>{c.scopeNote}</p>
        <p>{isUs ? `For a USA departure, a cancellation or significant change you choose not to replace means a refund, including taxes and fees for unused services. Accepting a rebooking, voucher or travel credit can change that choice, so decide first. Denied boarding compensation depends on how late the alternate flight gets you there. For Europe, UK or Canada departures, arrival delay, notice and cause decide fixed compensation.` : `For a cancellation, compensation generally does not apply if ${c.name} told you 14 days or more before departure, or offered rerouting inside the protected time windows. For a delay, arrival time at your final destination is what counts, including a missed connection on the same booking. Weather, air traffic control and other extraordinary circumstances can remove compensation, but they do not remove your choice of rerouting or a refund after a cancellation, and care during a long wait still applies.`}</p>
        <p>{isUs ? `Care is separate. USA rules do not set a fixed meal or hotel amount for every delay; what ${c.name} provides depends on the cause and its customer service commitments. A meal voucher or hotel does not replace a refund or denied boarding compensation. Keep itemized receipts.` : `Care is separate from compensation. During a qualifying long wait, ${c.name} should provide meals and refreshments in reasonable relation to the wait, a way to communicate, and a hotel plus airport transfers if an overnight stay is necessary. A meal voucher or hotel does not replace compensation the rule sets. Keep itemized receipts if you had to pay yourself.`}</p>

        <h2 className="s">How to file a {c.name} claim, step by step.</h2>
        <ol>
          <li>Gather your booking reference, flight number, date and route, disruption messages, the reason {c.name} gave, and your actual arrival time. Keep expense receipts separately.</li>
          <li>Run the flight through the checker first, so you know the amount the rule may allow before you file.</li>
          <li>Submit through {c.name}&apos;s official <a href={c.claimUrl}>{c.claimLabel}</a>. {c.claimNote}</li>
          <li>Claim for every passenger on the booking and attach boarding passes or the booking confirmation where the form asks. Screenshot the completed claim and save the reference number.</li>
          <li>If {c.name} refuses, ask for the specific extraordinary circumstance and the evidence for your flight, in writing. A general weather or technical label is not the whole answer.</li>
          <li>{isUs ? "If there is no useful reply, complain to the US Department of Transportation for a USA departure, or the enforcement body for the Europe, UK or Canada departure country. The free guide names each route." : "If there is no useful reply, escalate to the national enforcement body or approved dispute scheme for the departure country. The free guide names the route for Europe and the UK."}</li>
        </ol>

        <h2 className="s">Deadlines to write down.</h2>
        <p>{c.deadlineNote}</p>
        <ul>
          {isUs ? <li><strong>Refund timing:</strong> credit card refunds are due within 7 business days, other payment within 20 calendar days, once the refund is owed.</li> : <li><strong>14 days:</strong> cancellation notice at or beyond this point generally removes fixed compensation.</li>}
          <li><strong>3 hours:</strong> arrival delay at your final destination where delay compensation can begin.</li>
          <li><strong>As soon as possible:</strong> file while messages, boarding passes and receipts are still easy to find.</li>
        </ul>

        <div className="btns">
          <a className="btn solid" href={`/claim-checker?country=${primary}`}>Check a {c.name} flight, {regionName(primary)}</a>
          <a className="btn" href={`/claim-checker?country=${secondary}`}>Check a {regionName(secondary)} departure</a>
          <a className="btn" href={`/free-guide#${primary}`} onClick={() => trackClaimCta("AirlineCompensationPage", "free-guide")}>Read the free guide, {regionName(primary)}</a>
        </div>
        <p>Cancelled outright? Start with <a href="/my-flight-was-cancelled">my flight was cancelled, what happens now</a>. Choosing between money back and fixed compensation? Read <a href="/refund-vs-compensation">refund vs compensation</a>.</p>

        <ClaimPackCTA variant="compact" source={c.slug} guideHref={`/free-guide#${primary}`} />
        <h2 className="s">Common questions.</h2>
        <div className="faq">{c.faq.map((f) => (<div className="faq-item" key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>))}</div>
        <p className="hint">Official claim link checked Dec 21, 2026. The airline decides your claim. General information only, not legal advice. No payout is promised.</p>
      </div>
    </main>
  );
}
