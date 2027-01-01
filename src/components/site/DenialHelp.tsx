import { trackDenialPackClick } from "@/lib/site";
export default function DenialHelp({
  airline,
  source,
  pattern,
}: {
  airline: string;
  source: string;
  pattern: string;
}) {
  return (
    <section className="card" aria-label={`${airline} denied my claim`}>
      <p className="eyebrow">Denied or ignored?</p>
      <h2>{airline} said safety or outside control. Now what?</h2>
      <p>
        Do not argue from memory. Quote {airline}&apos;s reason back in its own
        words and ask for the specific cause, category and evidence for your
        flight. {pattern}
      </p>
      <ol>
        <li>
          Save the denial, cancellation notice, boarding pass, receipts and
          every timestamp.
        </li>
        <li>
          Ask what fact puts the flight in safety or outside control, and what
          evidence supports that label.
        </li>
        <li>
          Separate the three buckets: refund or rebooking, care such as meals
          and hotel, and fixed compensation. A meal voucher is care, not
          compensation.
        </li>
        <li>
          If 30 days pass after your written Canada claim with no pay or written
          explanation, prepare the Canadian Transportation Agency complaint.
        </li>
      </ol>
      <p>
        <strong>Denial and Escalation Pack: $29 per booking.</strong> For the
        denial moment, not the first letter. Escalation letters, evidence
        checklist, regulator pack and deadline sheet for everyone on the
        booking. No percentage, no payout promised, not legal advice, and we do
        not file for you.
      </p>
      <div className="btns">
        <a
          className="btn solid"
          href="/claim-pack#denial"
          onClick={() => trackDenialPackClick(source)}
        >
          See the Denial Pack, $29 per booking
        </a>
        <a className="btn" href="/claim-deadline-calculator">
          Check my deadline dates
        </a>
      </div>
      <p><a href={airline === "WestJet" ? "/westjet-claim-denied" : airline === "Air Canada" ? "/air-canada-claim-denied" : airline === "Flair" ? "/flair-claim-denied" : airline === "Air Transat" ? "/air-transat-claim-denied" : "/claim-deadline-calculator"}>{airline} denied your claim? Read the free reply letter</a></p>
      <p className="hint">
        Prefer hands-off help? Compare any claims company fee before you click
        or sign. We do not sell your details.{" "}
        <a href="/diy-vs-claims-company">
          Compare do it yourself vs claims company
        </a>
        .
      </p>
      <p className="hint">
        Checked Dec 31, 2026 against Canadian Transportation Agency guidance.
        Corrections: reviewthengo@gmail.com. The airline decides your claim.
      </p>
    </section>
  );
}
