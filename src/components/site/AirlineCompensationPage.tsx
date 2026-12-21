import ClaimPackCTA from "@/components/site/ClaimPackCTA";

export type AirlinePageConfig = {
  name: string; slug: string; eyebrow: string; h1: string; lede: string;
  primaryRegion: "eu" | "uk"; claimUrl: string; claimLabel: string;
  claimNote: string; scopeNote: string; deadlineNote: string;
  faq: { q: string; a: string }[];
};

export default function AirlineCompensationPage({ c }: { c: AirlinePageConfig }) {
  const primary = c.primaryRegion === "uk" ? "uk" : "eu";
  const secondary = primary === "uk" ? "eu" : "uk";
  const regionName = (r: string) => (r === "uk" ? "UK" : "Europe");
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">{c.eyebrow}</p>
        <h1>{c.h1}</h1>
        <p className="lede">{c.lede}</p>
        <p>Checking flight status today? See <a href="/flight-status">delayed and cancelled flights today</a>, then check if money may be owed for your flight.</p>
      </div>
      <div className="wrap">
        <h2 className="s">What {c.name} may have to pay.</h2>
        <div style={{ overflowX: "auto" }}><table>
          <thead><tr><th scope="col">Flight distance</th><th scope="col">Europe departure</th><th scope="col">UK departure</th></tr></thead>
          <tbody>
            <tr><td>Up to 1,500 km</td><td>€250</td><td>£220</td></tr>
            <tr><td>1,500 to 3,500 km</td><td>€400</td><td>£350</td></tr>
            <tr><td>Over 3,500 km</td><td>€600</td><td>£520</td></tr>
          </tbody></table></div>
        <p>These are per passenger amounts for a qualifying cancellation, denied boarding, or arrival at your final destination 3 hours or more late. On a flight over 3,500 km, rerouting that gets you there 3 to under 4 hours late can reduce the amount by half, to €300 in Europe or £260 in the UK. A shorter intra-Europe flight over 3,500 km is €400, not €600. The checker works through distance, notice and rerouting for your flight.</p>
        <p className="hint">Amounts checked Dec 21, 2026 against the <a href="https://transport.ec.europa.eu/background/questions-and-answers-revised-eu-air-passenger-rights_en">European Commission</a> and the <a href="https://www.caa.co.uk/air-passengers/travel-problems-and-rights/travel-complaints/consumer-protection-law">UK Civil Aviation Authority</a>.</p>

        <h2 className="s">When the amounts apply.</h2>
        <p>{c.scopeNote}</p>
        <p>For a cancellation, compensation generally does not apply if {c.name} told you 14 days or more before departure, or offered rerouting inside the protected time windows. For a delay, arrival time at your final destination is what counts, including a missed connection on the same booking. Weather, air traffic control and other extraordinary circumstances can remove compensation, but they do not remove your choice of rerouting or a refund after a cancellation, and care during a long wait still applies.</p>
        <p>Care is separate from compensation. During a qualifying long wait, {c.name} should provide meals and refreshments in reasonable relation to the wait, a way to communicate, and a hotel plus airport transfers if an overnight stay is necessary. A meal voucher or hotel does not replace compensation the rule sets. Keep itemized receipts if you had to pay yourself.</p>

        <h2 className="s">How to file a {c.name} claim, step by step.</h2>
        <ol>
          <li>Gather your booking reference, flight number, date and route, disruption messages, the reason {c.name} gave, and your actual arrival time. Keep expense receipts separately.</li>
          <li>Run the flight through the checker first, so you know the amount the rule may allow before you file.</li>
          <li>Submit through {c.name}&apos;s official <a href={c.claimUrl}>{c.claimLabel}</a>. {c.claimNote}</li>
          <li>Claim for every passenger on the booking and attach boarding passes or the booking confirmation where the form asks. Screenshot the completed claim and save the reference number.</li>
          <li>If {c.name} refuses, ask for the specific extraordinary circumstance and the evidence for your flight, in writing. A general weather or technical label is not the whole answer.</li>
          <li>If there is no useful reply, escalate to the national enforcement body or approved dispute scheme for the departure country. The free guide names the route for Europe and the UK.</li>
        </ol>

        <h2 className="s">Deadlines to write down.</h2>
        <p>{c.deadlineNote}</p>
        <ul>
          <li><strong>14 days:</strong> cancellation notice at or beyond this point generally removes fixed compensation.</li>
          <li><strong>3 hours:</strong> arrival delay at your final destination where delay compensation can begin.</li>
          <li><strong>As soon as possible:</strong> file while messages, boarding passes and receipts are still easy to find.</li>
        </ul>

        <div className="btns">
          <a className="btn solid" href={`/claim-checker?country=${primary}`}>Check a {c.name} flight, {regionName(primary)}</a>
          <a className="btn" href={`/claim-checker?country=${secondary}`}>Check a {regionName(secondary)} departure</a>
          <a className="btn" href={`/free-guide#${primary}`}>Read the free guide, {regionName(primary)}</a>
        </div>
        <p>Cancelled outright? Start with <a href="/my-flight-was-cancelled">my flight was cancelled, what happens now</a>. Choosing between money back and fixed compensation? Read <a href="/refund-vs-compensation">refund vs compensation</a>.</p>

        <ClaimPackCTA variant="pair" source={c.slug} guideHref={`/free-guide#${primary}`} />
        <h2 className="s">Common questions.</h2>
        <div className="faq">{c.faq.map((f) => (<div className="faq-item" key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>))}</div>
        <p className="hint">Official claim link checked Dec 21, 2026. The airline decides your claim. General information only, not legal advice. No payout is promised.</p>
      </div>
    </main>
  );
}
