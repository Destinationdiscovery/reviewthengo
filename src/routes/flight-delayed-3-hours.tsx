import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { PAGE_DATES } from "@/lib/page-dates";
import { RULES_LAST_CHECKED } from "@/lib/rule-dates";
import { trackClaimCta } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "Flight Delayed 3 Hours: Compensation | ReviewThenGo";
const DESCRIPTION =
  "Flight delayed 3 hours? Arrival time counts. Europe, UK and Canada compensation amounts, USA refund rules, care and next steps. Check free.";

const FAQ = [
  {
    q: "My flight was delayed 3 hours. Do I get compensation?",
    a: "Maybe. In Europe, the UK and Canada, compensation can start when you arrive at your final destination 3 hours or more late, not when you depart 3 hours late. Europe sets EUR 250, EUR 400 or EUR 600 by distance, with EUR 300 on a flight over 3,500 km if you arrive 3 to under 4 hours late. The UK sets GBP 220, GBP 350 or GBP 520, with GBP 260 over 3,500 km at 3 to under 4 hours late. Canada sets CAD 400, CAD 700 or CAD 1,000 on a large airline by arrival delay. The USA sets no fixed delay payment. Checked Dec 22, 2026. No payout is promised, the airline decides.",
  },
  {
    q: "Does departure delay or arrival delay count?",
    a: "Arrival delay at your final destination counts in Europe, the UK and Canada. A flight can leave 3 hours late and make up time, or leave on time and arrive 3 hours late after a missed connection. Use the time the doors opened at your final destination against the scheduled arrival time on your ticket.",
  },
  {
    q: "What if my flight was delayed 3 hours because of weather?",
    a: "Weather usually removes cash compensation in Europe, the UK and Canada, but it does not remove everything. In Europe and the UK, care while you wait and rebooking or a refund after a cancellation still apply. In Canada, rebooking or a refund still applies, while meals and a hotel are not required for weather. Ask the airline to state the specific cause for your flight in writing.",
  },
  {
    q: "I only got a meal voucher for a 3 hour delay. Is that all I get?",
    a: "A meal voucher is care while you wait, not compensation for arriving late. Compensation is separate money the rule for your flight may set per passenger, children included. A family of 4 in Europe at EUR 600 each is EUR 2,400. Check the flight before you treat the voucher as the end of it.",
  },
  {
    q: "How long do I have to claim for a flight delayed 3 hours?",
    a: "Canada gives 1 year from the flight date to claim in writing. Europe deadlines are set by national law, often 2 to 6 years. The UK sets no fixed airline filing deadline in the rule, so file as soon as possible. The checker names the deadline for your flight.",
  },
];

export const Route = createFileRoute("/flight-delayed-3-hours")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/flight-delayed-3-hours",
      modified: PAGE_DATES["/flight-delayed-3-hours"],
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Flight delayed 3 hours", path: "/flight-delayed-3-hours" },
      ],
      faq: FAQ,
    }),
  component: FlightDelayed3Hours,
});

function FlightDelayed3Hours() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Flight delayed 3 hours</p>
        <h1>Flight Delayed 3 Hours? Arrival Time Counts</h1>
        <p className="lede">
          In Europe, the UK and Canada, compensation can start when you arrive
          at your final destination 3 hours or more late. Departure delay is not
          the test. The USA sets no fixed payment for a delay alone.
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
            href="/claim-checker?issue=delay&delay=3to6#checker-step-2"
          >
            Check a 3 hour delay
          </a>
          <a className="btn" href="/flight-status">
            Delayed and cancelled flights today
          </a>
        </div>
        <p className="hint">Amounts checked {RULES_LAST_CHECKED}.</p>
      </div>
      <div className="wrap">
        <h2 className="s">How much a 3 hour arrival delay may set.</h2>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th scope="col">Where your flight started</th>
                <th scope="col">Amount per passenger</th>
                <th scope="col">What decides it</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Europe</td>
                <td>EUR 250, EUR 400 or EUR 600</td>
                <td>
                  Distance. Over 3,500 km pays EUR 300 at 3 to under 4 hours
                  late, EUR 600 at 4 hours or more
                </td>
              </tr>
              <tr>
                <td>UK</td>
                <td>GBP 220, GBP 350 or GBP 520</td>
                <td>
                  Distance. Over 3,500 km pays GBP 260 at 3 to under 4 hours
                  late, GBP 520 at 4 hours or more
                </td>
              </tr>
              <tr>
                <td>Canada, large airline</td>
                <td>CAD 400, CAD 700 or CAD 1,000</td>
                <td>
                  Arrival delay: 3 to under 6 hours, 6 to under 9 hours, 9 hours
                  or more
                </td>
              </tr>
              <tr>
                <td>Canada, small airline</td>
                <td>CAD 125, CAD 250 or CAD 500</td>
                <td>Same arrival delay bands, smaller amounts</td>
              </tr>
              <tr>
                <td>USA</td>
                <td>No fixed delay payment</td>
                <td>
                  Refund rules for cancelled or significantly changed flights,
                  denied boarding is separate
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          A family of 4 in Europe at EUR 600 each is EUR 2,400. In the UK at GBP
          520 each it is GBP 2,080. In Canada at CAD 400 each it is CAD 1,600.
          Children count as passengers too.
        </p>

        <h2 className="s">
          Three separate pots: refund, compensation and care.
        </h2>
        <ul>
          <li>
            <strong>Refund</strong> returns the unused ticket price when your
            flight was cancelled or significantly changed and you choose not to
            travel.
          </li>
          <li>
            <strong>Compensation</strong> is the fixed amount above for arriving
            3 hours or more late, when the cause qualifies.
          </li>
          <li>
            <strong>Care</strong> is meals, communication, hotel and airport
            transport while you wait. A meal voucher is care, not compensation.
          </li>
        </ul>
        <p>
          Weather and air traffic control usually remove compensation in Europe,
          the UK and Canada. They do not remove rebooking or refund rights after
          a cancellation. In Europe and the UK, care while you wait still
          applies. Read{" "}
          <a href="/refund-vs-compensation">refund vs compensation</a> if the
          airline offered a voucher and called it settled.
        </p>

        <h2 className="s">What to do next.</h2>
        <ol>
          <li>
            Write down your scheduled arrival time and the time you actually
            arrived at your final destination.
          </li>
          <li>
            Keep your booking confirmation, boarding passes, delay messages and
            the airline&apos;s stated reason.
          </li>
          <li>
            Run the checker with your arrival delay. It names the rule, amount
            and deadline for your flight.
          </li>
          <li>
            Claim in writing to the airline. Canada gives 1 year. Europe and UK
            deadlines are on the checker result.
          </li>
          <li>
            If the airline refuses, ask for the specific cause and evidence for
            your flight, not a general label.
          </li>
        </ol>
        <p>
          Canada flight? Start with the{" "}
          <a href="/canada-flight-delay-compensation">
            Canada flight delay compensation hub
          </a>
          , <a href="/air-canada-compensation">Air Canada</a>,{" "}
          <a href="/westjet-flight-compensation">WestJet</a> or{" "}
          <a href="/porter-flight-compensation">Porter</a>. Flight cancelled
          instead? Read{" "}
          <a href="/cancelled-flight-next-steps">cancelled flight next steps</a>
          .
        </p>

        <div className="btns">
          <a
            className="btn solid"
            href="/claim-checker?issue=delay#checker-step-2"
          >
            Check my delayed flight
          </a>
          <a className="btn" href="/free-guide" onClick={() => trackClaimCta("flight-delayed-3-hours", "free-guide")}>
            Read the free guide
          </a>
        </div>

        <ClaimPackCTA variant="pair" source="flight-delayed-3-hours" />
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
