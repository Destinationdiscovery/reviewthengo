import type { DisruptionEvent } from "@/lib/disruptions";
export default function DisruptionPage({ event }: { event: DisruptionEvent }) {
  return <main><div className="wrap toolhead">
    <p className="eyebrow">{event.ended ? "Past disruption" : "Disruption watch"}</p>
    <h1>{event.name} flight delays and cancellations: what to do</h1>
    <p className="lede">{event.directAnswer}</p>
    <p><strong>Dates:</strong> {event.dates}. <strong>Airports affected:</strong> {event.airports.join(", ")}.</p>
    <h2 className="s">Verified flights</h2>
    <p>{event.verifiedRows} verified delayed or cancelled rows from saved daily files, checked {event.verifiedDate}. Verified floor, not every flight. A missing flight does not mean it did not happen.</p>
    <h2 className="s">What rule may apply</h2><p>{event.ruleNote}</p>
    <p><a className="btn solid" href="/claim-checker">Check my flight free</a> <a className="btn" href="/claim-deadline-calculator">Check deadline dates</a></p>
    <h2 className="s">Updates</h2>
    <ul>{event.updates.map((u) => <li key={u.date + u.note}><strong>{u.date}:</strong> {u.note}</li>)}</ul>
    <p className="hint">General information only, not legal advice. No payout promised. The airline decides your claim.</p>
  </div></main>;
}
