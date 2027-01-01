import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { PAGE_DATES } from "@/lib/page-dates";
import { RULES_LAST_CHECKED } from "@/lib/rule-dates";
import { trackClaimCta } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "Cancelled Flight Next Steps | ReviewThenGo";
const DESCRIPTION =
  "Flight cancelled? Do not cancel yourself first. Rebooking, refund, care and compensation next steps for Europe, UK, Canada and USA.";

const FAQ = [
  {
    q: "My flight was cancelled. What happens now?",
    a: "Do not cancel yourself first. If the airline cancelled, you keep rebooking or refund rights. Screenshot the cancellation notice, ask for the reason in writing, and check the automatic rebooking before you accept it. Compensation is separate: in Europe and the UK it may apply if you were told less than 14 days before departure and no extraordinary circumstance applies. In Canada it may apply when the cause was within the airline's control and not needed for safety. In the USA, a cancelled flight you do not replace means a refund. Checked Dec 22, 2026. No payout is promised, the airline decides.",
  },
  {
    q: "Should I accept a voucher for a cancelled flight?",
    a: "Not before you know what it replaces. A meal voucher or hotel is care while you wait, not compensation and not a refund. A travel credit can replace your refund choice. In Canada, compensation must be paid in money unless you agree in writing to an alternative worth more that never expires. Decide rebooking or refund first, then ask what any voucher is for.",
  },
  {
    q: "How much compensation for a cancelled flight?",
    a: "Europe sets EUR 250, EUR 400 or EUR 600 by distance when conditions are met, with reductions for some rerouting. The UK sets GBP 220, GBP 350 or GBP 520, also with reductions. Canada sets CAD 400 per passenger on a large airline if you choose a refund instead of travelling on a qualifying cancellation, or CAD 400, CAD 700 or CAD 1,000 if you travel and arrive 3 hours or more late. The USA sets no fixed cancellation compensation, refund is the right.",
  },
  {
    q: "My flight was cancelled because of weather or a strike. What do I get?",
    a: "Weather usually removes cash compensation in Europe, the UK and Canada, but rebooking or a refund still applies, and care still applies in Europe and the UK. A strike by the airline's own staff in Europe and the UK usually still allows compensation. In Canada, a labour disruption is outside the airline's control, so rebooking within 48 hours or a refund, no cash compensation. In the USA, a cancelled flight you do not replace means a refund.",
  },
  {
    q: "What evidence do I need for a cancelled flight claim?",
    a: "Booking confirmation, cancellation notice with date and time, the airline's stated reason, your rebooked itinerary, your actual arrival time at your final destination, boarding passes, and itemized receipts for meals, hotel and transport you paid for yourself. Keep screenshots, airline apps change after the disruption.",
  },
];

export const Route = createFileRoute("/cancelled-flight-next-steps")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/cancelled-flight-next-steps",
      modified: PAGE_DATES["/cancelled-flight-next-steps"],
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        {
          name: "Cancelled flight next steps",
          path: "/cancelled-flight-next-steps",
        },
      ],
      faq: FAQ,
    }),
  component: CancelledFlightNextSteps,
});

function CancelledFlightNextSteps() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Cancelled flight</p>
        <h1>Flight Cancelled? Do Not Cancel Yourself First</h1>
        <p className="lede">
          If the airline cancels your flight, you keep rebooking or refund
          rights. Compensation is separate money that may apply in Europe, the
          UK and Canada. A meal voucher is care, not compensation.
        </p>
        <p>
          <strong>
            Was your flight delayed or cancelled? Check if you are owed money
            for free.
          </strong>{" "}
          No payout is promised, the airline decides.
        </p>
        <div className="btns">
          <a
            className="btn solid"
            href="/claim-checker?issue=cancel#checker-step-2"
          >
            Check a cancelled flight
          </a>
          <a className="btn" href="/flight-status">
            Delayed and cancelled flights today
          </a>
        </div>
        <p className="hint">Rules checked {RULES_LAST_CHECKED}.</p>
      </div>
      <div className="wrap">
        <h2 className="s">First hour after a cancellation.</h2>
        <ol>
          <li>
            Screenshot the cancellation notice with its date and time. Ask the
            airline for the reason in writing.
          </li>
          <li>
            Check the automatic rebooking before you accept it. You can ask for
            a better option, including another airline where the rule requires
            it.
          </li>
          <li>
            Decide rebooking or refund before you accept a voucher or travel
            credit. Accepting one can end the refund choice.
          </li>
          <li>
            Ask for meals, communication, hotel and airport transport where care
            applies. Keep itemized receipts if you pay yourself.
          </li>
          <li>
            Note the time you finally arrive. Arriving 3 hours or more late is
            the compensation threshold in Europe, the UK and Canada where it
            applies.
          </li>
        </ol>

        <h2 className="s">
          Rebooking, refund, compensation and care are separate.
        </h2>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th scope="col">Where your flight started</th>
                <th scope="col">Rebooking or refund</th>
                <th scope="col">Compensation may apply</th>
                <th scope="col">Care while you wait</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Europe</td>
                <td>
                  Choice of refund, earliest rerouting, or later rerouting
                </td>
                <td>
                  EUR 250, EUR 400 or EUR 600 by distance, conditions and
                  reductions apply
                </td>
                <td>
                  Meals, communication, hotel and transport where the wait
                  requires it
                </td>
              </tr>
              <tr>
                <td>UK</td>
                <td>Choice of refund or alternative flight</td>
                <td>
                  GBP 220, GBP 350 or GBP 520 by distance, conditions and
                  reductions apply
                </td>
                <td>
                  Food, drink, communication, accommodation and transport where
                  required
                </td>
              </tr>
              <tr>
                <td>Canada</td>
                <td>Rebooking, or refund where the rule gives the choice</td>
                <td>
                  CAD 400 refund-instead on a large airline, or CAD 400, CAD 700
                  or CAD 1,000 if you travel and arrive 3 hours or more late
                </td>
                <td>
                  Only when the cause was within the airline&apos;s control,
                  including safety
                </td>
              </tr>
              <tr>
                <td>USA</td>
                <td>Automatic refund if you do not accept a replacement</td>
                <td>No fixed cancellation compensation</td>
                <td>
                  Airline commitments, not a fixed federal meal or hotel amount
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          A family of 4 in Europe at EUR 600 each is EUR 2,400. In Canada at CAD
          400 each it is CAD 1,600. Children count as passengers too. Read{" "}
          <a href="/refund-vs-compensation">refund vs compensation</a> before
          you treat a voucher as settlement.
        </p>

        <h2 className="s">Weather, strike and other causes.</h2>
        <p>
          Weather usually removes cash compensation in Europe, the UK and
          Canada. It does not remove rebooking or refund rights. A strike by the
          airline&apos;s own staff in Europe and the UK usually still allows
          compensation. In Canada, a labour disruption is outside the
          airline&apos;s control, so rebooking within 48 hours or a refund, no
          cash compensation. Full detail is in the{" "}
          <a href="/airline-strike-flight-cancelled">airline strike playbook</a>
          .
        </p>
        <p>
          Canada flight? Start with the{" "}
          <a href="/canada-flight-delay-compensation">
            Canada flight delay compensation hub
          </a>
          , <a href="/air-canada-compensation">Air Canada</a>,{" "}
          <a href="/westjet-flight-compensation">WestJet</a> or{" "}
          <a href="/porter-flight-compensation">Porter</a>. Delayed instead of
          cancelled? Read{" "}
          <a href="/flight-delayed-3-hours">flight delayed 3 hours</a>.
          Travelling at Christmas? See{" "}
          <a href="/christmas-flight-disruption">Christmas flight disruption</a>
          .
        </p>

        <div className="btns">
          <a
            className="btn solid"
            href="/claim-checker?issue=cancel#checker-step-2"
          >
            Check my cancelled flight
          </a>
          <a className="btn" href="/free-guide" onClick={() => trackClaimCta("cancelled-flight-next-steps", "free-guide")}>
            Read the free guide
          </a>
        </div>

        <ClaimPackCTA variant="pair" source="cancelled-flight-next-steps" />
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
          Rules checked {RULES_LAST_CHECKED} at the European Commission, the UK Civil
          Aviation Authority, the Canadian Transportation Agency and the US
          Department of Transportation. The airline decides your claim. General
          information only, not legal advice.
        </p>
      </div>
    </main>
  );
}
