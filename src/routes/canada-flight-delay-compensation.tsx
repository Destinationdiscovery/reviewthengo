import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { PAGE_DATES } from "@/lib/page-dates";
import { RULES_LAST_CHECKED } from "@/lib/rule-dates";
import { trackClaimCta } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "Canada Flight Delay Compensation | ReviewThenGo";
const DESCRIPTION =
  "Canada flight delay compensation amounts CAD 400, 700 or 1,000 on large airlines, cancelled refund choice, care and deadlines. Check free.";

const FAQ = [
  {
    q: "How much flight delay compensation does Canada set?",
    a: "On a large airline in Canada, CAD 400 if you arrived 3 to under 6 hours late, CAD 700 at 6 to under 9 hours, and CAD 1,000 at 9 hours or more, per passenger, when the cause was within the airline's control, not needed for safety, and you were told 14 days or less before departure. On a small airline the amounts are CAD 125, CAD 250 and CAD 500. Checked Dec 22, 2026. No payout is promised, the airline decides.",
  },
  {
    q: "My flight in Canada was cancelled. Do I get compensation or a refund?",
    a: "Both can apply, but not in the same way. If you choose a refund instead of travelling on a qualifying cancellation within the airline's control and not needed for safety, Canada sets CAD 400 per passenger on a large airline on top of the refund. If you take the rebooked flight and arrive 3 hours or more late, the CAD 400, CAD 700 or CAD 1,000 delay amounts may apply instead. Weather and labour disruptions pay no cash compensation, but rebooking or a refund still applies.",
  },
  {
    q: "Which airlines are large airlines in Canada?",
    a: "Air Canada including Jazz and Rouge, WestJet, Sunwing, Air Transat, Porter and Flair are listed as large Canadian airlines. Other Canadian airlines are small for the compensation amounts. Denied boarding amounts are CAD 900, CAD 1,800 or CAD 2,400 regardless of airline size.",
  },
  {
    q: "How long do I have to claim flight compensation in Canada?",
    a: "Claim in writing within 1 year of your flight date. The airline has 30 days to pay or give you a written explanation. If it refuses or does not answer in 30 days, you can complain to the Canadian Transportation Agency.",
  },
  {
    q: "Does weather pay compensation in Canada?",
    a: "No. Weather is outside the airline's control, so no cash compensation and no required meals or hotel under the Canada rule. Rebooking or a refund still applies. Keep receipts anyway, insurance or a card benefit may cover costs the airline does not.",
  },
];

export const Route = createFileRoute("/canada-flight-delay-compensation")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/canada-flight-delay-compensation",
      modified: PAGE_DATES["/canada-flight-delay-compensation"],
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        {
          name: "Canada flight delay compensation",
          path: "/canada-flight-delay-compensation",
        },
      ],
      faq: FAQ,
    }),
  component: CanadaFlightDelayCompensation,
});

function CanadaFlightDelayCompensation() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Canada flight compensation</p>
        <h1>Canada Flight Delay And Cancelled Flight Compensation</h1>
        <p className="lede">
          On a large airline in Canada, arriving 3 hours or more late can set
          CAD 400, CAD 700 or CAD 1,000 per passenger when the cause was within
          the airline&apos;s control and not needed for safety. Arrival time at
          your final destination counts, not departure delay.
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
            href="/claim-checker?country=ca&issue=delay#checker-step-2"
          >
            Check a Canada delay
          </a>
          <a
            className="btn"
            href="/claim-checker?country=ca&issue=cancel#checker-step-2"
          >
            Check a cancelled flight
          </a>
          <a className="btn" href="/flight-status">
            Delayed and cancelled flights today
          </a>
        </div>
        <p className="hint">Amounts checked {RULES_LAST_CHECKED}.</p>
      </div>
      <div className="wrap">
        <h2 className="s">Canada compensation amounts.</h2>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th scope="col">Airline size</th>
                <th scope="col">3 to under 6 hours late</th>
                <th scope="col">6 to under 9 hours late</th>
                <th scope="col">9 hours or more late</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Large airline</td>
                <td>CAD 400</td>
                <td>CAD 700</td>
                <td>CAD 1,000</td>
              </tr>
              <tr>
                <td>Small airline</td>
                <td>CAD 125</td>
                <td>CAD 250</td>
                <td>CAD 500</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Large Canadian airlines are Air Canada including Jazz and Rouge,
          WestJet, Sunwing, Air Transat, Porter and Flair. A family of 4 at CAD
          400 each is CAD 1,600. Children count as passengers too.
        </p>
        <p>
          The amounts apply when you were told 14 days or less before departure
          and arrived 3 hours or more late at your final destination. Crew
          shortages and scheduling problems are generally within the
          airline&apos;s control. Weather, air traffic control and a labour
          disruption are outside its control and pay no cash compensation.
        </p>

        <h2 className="s">
          Cancelled flight in Canada: rebooking, refund or compensation.
        </h2>
        <p>
          Do not cancel yourself first. If the airline cancels, you keep
          rebooking or refund rights. On a qualifying cancellation, choosing a
          refund instead of travelling sets CAD 400 per passenger on a large
          airline, or CAD 125 on a small airline, on top of the refund. If you
          travel on the rebooked flight and arrive 3 hours or more late, the
          delay amounts above may apply instead.
        </p>
        <p>
          For a cause outside the airline&apos;s control, a large airline must
          rebook you on its own or a partner flight leaving within 48 hours, or
          you can choose a refund of the unused part of your ticket if it
          cannot. Read the{" "}
          <a href="/cancelled-flight-next-steps">cancelled flight next steps</a>{" "}
          before you accept a voucher. A meal voucher is care, not compensation.
        </p>

        <h2 className="s">Meals, hotel and care in Canada.</h2>
        <p>
          When the cause was within the airline&apos;s control, including
          safety, you were told less than 12 hours before departure, and you
          wait 2 hours or more, the airline must provide reasonable food and
          drink, a way to communicate, and a hotel plus transport if you wait
          overnight. For weather and other causes outside its control, care is
          not required by the Canada rule. Keep itemized receipts either way.
        </p>

        <h2 className="s">Claim by airline in Canada.</h2>
        <ul>
          <li>
            <a href="/air-canada-compensation">
              Air Canada flight delay compensation
            </a>
            : amounts, cancelled refund choice, 72-hour tool, filing steps.
          </li>
          <li>
            <a href="/westjet-flight-compensation">
              WestJet flight delay compensation
            </a>
            : amounts, cancelled refund choice, 72-hour claim window, filing
            steps.
          </li>
          <li>
            <a href="/porter-flight-compensation">
              Porter flight delay compensation
            </a>
            : amounts, strike rebooking or refund, filing steps.
          </li>
        </ul>
        <p>
          Claim in writing within 1 year of your flight date. The airline has 30
          days to pay or explain in writing. Canada&apos;s rule is the Air
          Passenger Protection Regulations, often shortened to APPR. Amounts
          checked Dec 22, 2026 at the{" "}
          <a href="https://protection-passager-passenger.otc-cta.gc.ca/en/refunds-and-compensation/flight-delays-cancellations-rebooking-refunds-compensation">
            Canadian Transportation Agency
          </a>
          .
        </p>

        <div className="btns">
          <a
            className="btn solid"
            href="/claim-checker?country=ca#checker-step-2"
          >
            Check a Canada flight
          </a>
          <a className="btn" href="/free-guide#ca" onClick={() => trackClaimCta("canada-flight-delay-compensation", "free-guide")}>
            Read the free guide, Canada
          </a>
          <a className="btn" href="/airline-strike-flight-cancelled">
            Airline strike: what happens
          </a>
        </div>

        <ClaimPackCTA
          variant="pair"
          source="canada-flight-delay-compensation"
          guideHref="/free-guide#ca"
        />
        <h2 className="s">Common questions.</h2>
        <p>Denied? <a href="/westjet-claim-denied">WestJet claim denied</a> · <a href="/air-canada-claim-denied">Air Canada claim denied</a>. · <a href="/bill-c-31-air-passenger-complaints">Bill C-31 complaints</a> · <a href="/flair-claim-denied">Flair claim denied</a> · <a href="/air-transat-claim-denied">Air Transat claim denied</a>.</p>
        <div className="faq">
          {FAQ.map((f) => (
            <div className="faq-item" key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
        <p className="hint">
          The airline decides your claim. General information only, not legal
          advice.
        </p>
      </div>
    </main>
  );
}
