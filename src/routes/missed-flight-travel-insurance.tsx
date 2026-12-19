import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE =
  "Missed Flight: Airline First or Travel Insurance? | ReviewThenGo";
const DESCRIPTION =
  "Missed your flight or connection? When to claim from the airline first, when travel insurance may help, trip interruption versus cancellation, documents to keep, and traps to avoid.";

const FAQ = [
  {
    q: "I missed my flight. Will travel insurance pay for a new ticket?",
    a: "It may, under a missed departure section, if the reason is one your policy lists, it was outside your control, and you left plenty of time. Common listed reasons include public transport breakdown, heavy traffic or road closures, and your vehicle breaking down or being in an accident. Fixed limits apply, and costs above the limit are usually yours. Do not assume any replacement ticket you choose will be reimbursed in full.",
  },
  {
    q: "What is the difference between trip cancellation and trip interruption?",
    a: "Cancellation usually applies before the trip starts, when you cannot go. Interruption usually applies after departure, when you cut part of the trip short or return early, and reimburses the unused portion for a covered unforeseen incident. Claim under the right section, with documents for that section.",
  },
  {
    q: "Does travel insurance cover a missed connection?",
    a: "It depends on the section and the booking. Some policies cover missed departure only on the first outbound or return leg, which can exclude later connecting flight problems. Separate tickets are a major risk area. On a single reservation in Europe, airline compensation may apply if you arrive at your final destination 3 hours or more late and it was not an extraordinary circumstance. That is an airline right, not an insurance promise.",
  },
  {
    q: "Should I claim from the airline or my travel insurance first?",
    a: "Contact the airline first for rebooking, refund, care, and written delay confirmation, because only the airline can put you on another flight. At the same time, notify the insurer or assistance line promptly if your policy requires it, and before incurring major replacement costs. Keep both files, and do not claim the same expense twice.",
  },
  {
    q: "Can I abandon my trip after a long flight delay?",
    a: "Only if your policy says so and you have passed its threshold. The UK Financial Ombudsman Service says most policies allow abandonment after a specified delay, usually 24 hours on the outward journey, and some cover abandonment of part of a trip after a specified connecting flight delay. Usually is not a guarantee. Check your wording before you abandon or refuse a reasonable rebooking.",
  },
  {
    q: "Will travel insurance pay for a hotel if my flight is delayed overnight?",
    a: "Maybe, but not under every section. Travel delay cover is usually a fixed benefit for each hour over a threshold, and extra food costs and airport hotels are not usually covered by that section. The airline may owe care, such as meals and a hotel, depending on the rule and the cause. Check the airline claim first, keep receipts, and then check the insurance section that actually applies.",
  },
];

const HOWTO = {
  name: "What to do after a missed flight or missed connection",
  description:
    "Airline first for rebooking and written confirmation, insurer notified promptly, documents kept for both claims.",
  steps: [
    {
      name: "Go to the airline first",
      text: "Ask for rebooking, refund options, care, and written confirmation of the cause and length of delay.",
    },
    {
      name: "Notify the insurer promptly",
      text: "Call the assistance line if the policy requires it, and before major replacement costs where possible.",
    },
    {
      name: "Work out which section applies",
      text: "Missed departure, missed connection, travel delay, abandonment, cancellation, and interruption are different benefits with different triggers.",
    },
    {
      name: "Keep both files",
      text: "Original and new itinerary, boarding passes, airline offer or refusal, receipts, and proof of unused prepaid costs.",
    },
  ],
};

export const Route = createFileRoute("/missed-flight-travel-insurance")({
  // DORMANT Dec 19 2026: travel insurance removed from site flow until
  // board/checker/Claim Pack proven. Content below kept for re-adding:
  // delete this beforeLoad, restore nav/footer/sitemap links.
  beforeLoad: () => { throw redirect({ href: "/claim-checker", statusCode: 302 }); },
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/missed-flight-travel-insurance",
      modified: "2026-12-12",
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Travel insurance help", path: "/travel-insurance-help" },
        {
          name: "Missed flight and trip interruption",
          path: "/missed-flight-travel-insurance",
        },
      ],
      faq: FAQ,
      howto: HOWTO,
    }),
  component: Page,
});

function Page() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Travel insurance help</p>
        <h1>Missed flight: airline first or travel insurance?</h1>
        <p className="lede">
          Both, in the right order. The airline first, because only the airline
          can rebook you and confirm the delay in writing. The insurer
          promptly too, before major replacement costs. Then claim each loss
          once, under the right section.
        </p>
      </div>
      <div className="wrap">
        <h2 className="s">Step 1: airline first, at the airport.</h2>
        <p>
          Ask for rebooking on the next available flight, your refund options
          if you no longer want to travel, care such as meals or a hotel if you
          are stuck, and written confirmation of the cause and length of the
          delay. Do not buy a replacement ticket or abandon the trip before you
          know what the airline will do and what your policy allows.
        </p>
        <div className="btns">
          <a className="btn solid" href="/claim-checker">
            Check my flight, free
          </a>
          <a className="btn" href="/my-flight-was-cancelled">
            My flight was cancelled, what now?
          </a>
        </div>

        <h2 className="s">Step 2: notify the insurer promptly.</h2>
        <p>
          Many policies require prompt notification, and some require approval
          before major costs. Call the assistance line, note the reference
          number, the name you spoke to, and what was agreed. If you cannot get
          through, log the attempts with dates and times.
        </p>

        <h2 className="s">Step 3: work out which section actually applies.</h2>
        <ul>
          <li>
            <strong>Missed departure.</strong> You did not reach the departure
            point in time. Policies list covered reasons, commonly public
            transport breakdown, heavy traffic or road closures, and your
            vehicle breaking down or being in an accident, generally where it
            was outside your control and you left plenty of time. Long airport
            security queues are commonly not covered.
          </li>
          <li>
            <strong>Travel delay.</strong> You arrived on time but the flight
            was delayed. Usually a fixed benefit for each hour over a
            threshold. Extra food and airport hotels are not usually covered
            by this section.
          </li>
          <li>
            <strong>Abandonment.</strong> Giving up the trip after a specified
            delay, usually 24 hours on the outward journey in many policies.
            Check your threshold before you abandon.
          </li>
          <li>
            <strong>Trip cancellation.</strong> Before the trip starts, you
            cannot go for a covered reason. Prepaid non-refundable costs are
            the usual loss.
          </li>
          <li>
            <strong>Trip interruption.</strong> After departure, you cut part
            of the trip short or return early. The unused portion and extra
            transport home are the usual losses.
          </li>
          <li>
            <strong>Missed connection.</strong> Depends on the section and the
            booking. Some policies cover only the first outbound or return
            leg. Separate tickets are a major risk area, because the second
            airline may treat you as a no-show.
          </li>
        </ul>

        <h2 className="s">Step 4: keep both files.</h2>
        <ul>
          <li>Original and revised itinerary, boarding passes, baggage tags</li>
          <li>Airline written confirmation of cause and length of delay</li>
          <li>Airline rebooking, refund, voucher, care, or refusal records</li>
          <li>Itemized receipts for hotel, meals, and transport</li>
          <li>
            Booking confirmations and supplier statements for unused prepaid
            costs
          </li>
          <li>Insurer assistance reference and a dated contact log</li>
        </ul>
        <p>
          Full checklist:{" "}
          <a href="/travel-insurance-claim-documents">
            what documents you need for a travel insurance claim
          </a>
          . Do not double count airline compensation, refunds, vouchers, and
          insurance for the same expense. Fixed delay benefits may be treated
          differently from expense reimbursement, so the wording matters.
        </p>

        <h2 className="s">If either claim is refused or goes quiet.</h2>
        <p>
          Airline refusal: use the escalation steps in the{" "}
          <a href="/free-guide">free guide</a> for your country. Insurance
          refusal:{" "}
          <a href="/travel-insurance-claim-denied">
            what to do if your travel insurance claim is denied
          </a>
          . Insurance silence:{" "}
          <a href="/travel-insurance-claim-taking-too-long">
            claim taking too long
          </a>
          .
        </p>

        <ClaimPackCTA variant="compact" source="missed-flight-travel-insurance" body="Separate from any insurance claim: if the airline delayed or cancelled your flight, the Claim Pack is the airline claim letter, escalation letters and deadline sheet." />
        <h2 className="s">Common questions.</h2>
        <div className="faq">
          {FAQ.map((f) => (
            <div className="faq-item" key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
        <p className="hint">
          Checked Dec 12, 2026 at the Government of Canada travel insurance
          guidance, the National Association of Insurance Commissioners, the
          UK Financial Ombudsman Service, and the European Commission.
          General information only, not legal advice. Your policy wording and
          the flight rule that covers you decide each claim.
        </p>
      </div>
    </main>
  );
}
