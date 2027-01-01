import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { PAGE_DATES } from "@/lib/page-dates";
import { RULES_LAST_CHECKED } from "@/lib/rule-dates";
import DenialHelp from "@/components/site/DenialHelp";
import { trackClaimCta } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "How to File an Air Canada Flight Claim Free | ReviewThenGo";
const DESCRIPTION =
  "How to file an Air Canada delayed or cancelled flight claim free: official claim tool, 72-hour wait, CAD 400, 700 or 1,000, 1-year deadline and 30-day answer.";

const FAQ = [
  {
    q: "How much compensation does Air Canada pay for a delayed flight?",
    a: "Air Canada is a large airline in Canada. For a delay or cancellation within Air Canada's control, not needed for safety, where you were told 14 days or less before departure and arrived 3 hours or more late at your final destination, Canada sets CAD 400 for 3 to under 6 hours late, CAD 700 for 6 to under 9 hours, and CAD 1,000 for 9 hours or more, per passenger. Checked Dec 22, 2026. No payout is promised, the airline decides.",
  },
  {
    q: "How do I file an Air Canada compensation claim?",
    a: "Wait 72 hours after you reach your final destination, then use Air Canada's official flight disruptions compensation tool linked on this page. Enter your booking reference, first and last name, and flight date. If the tool shows you may be eligible, submit the claim there and screenshot the confirmation. Claim in writing within 1 year of your flight date. Air Canada has 30 days to pay or give a written explanation.",
  },
  {
    q: "My Air Canada flight was cancelled, what do I do?",
    a: "Do not cancel yourself first. Keep the cancellation notice and ask for the reason in writing. Air Canada must rebook you or, where the Canada rule applies, let you choose a refund of the unused part of your ticket. If you choose a refund instead of travelling on a qualifying cancellation, Canada sets CAD 400 per passenger on top of the refund. If you travel and arrive 3 hours or more late, the CAD 400, CAD 700 or CAD 1,000 delay amounts may apply instead.",
  },
  {
    q: "Air Canada cancelled my flight because of weather. Do I get compensation?",
    a: "No cash compensation. Weather is outside the airline's control in Canada, so the CAD 400 to CAD 1,000 amounts do not apply and meals or a hotel are not required by the Canada rule. Rebooking or a refund still applies: Air Canada must rebook you within 48 hours on its own or a partner flight, or you can choose a refund of the unused part of your ticket if it cannot. Keep receipts anyway, insurance or a card benefit may cover costs the airline does not.",
  },
  {
    q: "How long do I have to claim from Air Canada?",
    a: "Claim in writing within 1 year of your flight date. Air Canada's compensation tool can take 72 hours after you reach your final destination to load the final arrival delay and reason, so check the tool after that point with your booking reference, name and flight date. Air Canada has 30 days to pay or give you a written explanation.",
  },
  {
    q: "Air Canada offered me a voucher instead of money. Do I have to accept it?",
    a: "No. In Canada, compensation must be paid in money unless the alternative is worth more, its value is given in writing, it never expires, and you confirm in writing that you choose it. A meal voucher or hotel is care while you wait, not compensation. You can ask for payment in money instead.",
  },
  {
    q: "I missed my Air Canada connection. Which arrival time counts?",
    a: "Your arrival at the final destination on your ticket counts, not the first flight's departure delay. If a missed connection on the same booking got you there 3 hours or more late and the cause was within Air Canada's control and not needed for safety, the Canada amounts may apply. Separate tickets are not automatically one trip, so check the flight in the checker.",
  },
  {
    q: "Air Canada denied my claim for safety reasons. What next?",
    a: "Ask for the specific cause, category and evidence in writing. Separate refund, care and fixed compensation. If 30 days pass after your written Canada claim with no pay or written explanation, prepare a Canadian Transportation Agency complaint. Checked Dec 31, 2026. No payout is promised.",
  },
];

const CTA_URL =
  "https://protection-passager-passenger.otc-cta.gc.ca/en/refunds-and-compensation/flight-delays-cancellations-rebooking-refunds-compensation";
const AIR_CANADA_URL =
  "https://www.aircanada.com/cl/en/aco/home/fly/flight-information/flight-disruptions.html";

export const Route = createFileRoute("/air-canada-compensation")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/air-canada-compensation",
      modified: PAGE_DATES["/air-canada-compensation"],
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        {
          name: "Canada flight delay compensation",
          path: "/canada-flight-delay-compensation",
        },
        { name: "Air Canada compensation", path: "/air-canada-compensation" },
      ],
      faq: FAQ,
    }),
  component: AirCanadaCompensation,
});

function AirCanadaCompensation() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Free Air Canada claim guide, Canada</p>
        <h1>How to File an Air Canada Flight Claim Free</h1>
        <p className="lede">
          Air Canada is a large airline in Canada. If you arrived 3 hours or
          more late and the cause was within Air Canada&apos;s control and not
          needed for safety, Canada sets CAD 400, CAD 700 or CAD 1,000 per
          passenger by how late you arrived.
        </p>
        <p>
          <strong>
            Was your flight delayed or cancelled? Check if you are owed money
            for free.
          </strong>{" "}
          The checker uses your arrival time at your final destination, not your
          departure delay. No payout is promised, the airline decides.
        </p>
        <div className="btns">
          <a
            className="btn solid"
            href="/claim-checker?country=ca&issue=delay&size=large#checker-step-2"
          >
            Check an Air Canada delay
          </a>
          <a
            className="btn"
            href="/claim-checker?country=ca&issue=cancel&size=large#checker-step-2"
          >
            Check a cancelled flight
          </a>
          <a className="btn" href="/flight-status">
            Delayed and cancelled flights today
          </a>
        </div>
        <p className="hint">Amounts and filing steps checked Dec 22, 2026.</p>
      </div>
      <div className="wrap">
        <h2 className="s">Air Canada flight delay compensation.</h2>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th scope="col">What happened</th>
                <th scope="col">How late you arrived</th>
                <th scope="col">Per passenger</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Delay or cancellation, you travel</td>
                <td>3 to under 6 hours late</td>
                <td>CAD 400</td>
              </tr>
              <tr>
                <td>Delay or cancellation, you travel</td>
                <td>6 to under 9 hours late</td>
                <td>CAD 700</td>
              </tr>
              <tr>
                <td>Delay or cancellation, you travel</td>
                <td>9 hours or more late</td>
                <td>CAD 1,000</td>
              </tr>
              <tr>
                <td>Cancelled, you choose a refund instead</td>
                <td>Does not travel</td>
                <td>CAD 400, plus refund</td>
              </tr>
              <tr>
                <td>Denied boarding</td>
                <td>Under 6 hours late</td>
                <td>CAD 900</td>
              </tr>
              <tr>
                <td>Denied boarding</td>
                <td>6 to under 9 hours late</td>
                <td>CAD 1,800</td>
              </tr>
              <tr>
                <td>Denied boarding</td>
                <td>9 hours or more late</td>
                <td>CAD 2,400</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The amounts apply when the disruption was within Air Canada&apos;s
          control, not needed for safety, you were told 14 days or less before
          departure, and you arrived at your final destination 3 hours or more
          late. A family of 4 at CAD 400 each is CAD 1,600. Children count as
          passengers too.
        </p>
        <p className="hint">
          Amounts checked {RULES_LAST_CHECKED} at the{" "}
          <a href={CTA_URL}>Canadian Transportation Agency</a>. These are the
          amounts the rule sets when the conditions are met, not promised
          payouts.
        </p>

        <h2 className="s">Air Canada cancelled flight compensation.</h2>
        <p>
          Do not cancel yourself first. If Air Canada cancels, keep the
          cancellation notice, screenshot the time, and ask for the reason in
          writing. You keep rebooking or refund rights. On a qualifying
          cancellation within Air Canada&apos;s control and not needed for
          safety, choosing a refund instead of travelling sets CAD 400 per
          passenger on top of the refund of the unused ticket. If you take the
          rebooked flight and arrive 3 hours or more late, use the delay amounts
          above instead.
        </p>
        <p>
          Weather, a labour disruption and other causes outside Air
          Canada&apos;s control pay no cash compensation in Canada. Rebooking or
          a refund still applies. Air Canada must rebook you on its own or a
          partner flight leaving within 48 hours, or you can choose a refund of
          the unused part of your ticket if it cannot. Read the{" "}
          <a href="/cancelled-flight-next-steps">cancelled flight next steps</a>{" "}
          before you accept a voucher.
        </p>

        <h2 className="s">Meals, hotel and care while you wait.</h2>
        <p>
          Care is separate from compensation. When the cause was within Air
          Canada&apos;s control, including safety, you were told less than 12
          hours before departure, and you wait 2 hours or more, Air Canada must
          provide reasonable food and drink, a way to communicate, and a hotel
          plus transport if you wait overnight. A meal voucher is care, not
          compensation, and it does not replace money the rule sets.
        </p>

        <h2 className="s">How to file an Air Canada claim.</h2>
        <ol>
          <li>
            Gather your booking reference, flight number, date and route,
            disruption messages, Air Canada&apos;s stated reason, and your
            actual arrival time. Keep expense receipts separately.
          </li>
          <li>
            Run the flight through the checker first, so you know the amount
            Canada may set and your deadline.
          </li>
          <li>
            Wait 72 hours after reaching your final destination for Air
            Canada&apos;s tool to load the final arrival delay and reason, then
            use Air Canada&apos;s{" "}
            <a href={AIR_CANADA_URL}>
              flight disruption and compensation pages
            </a>{" "}
            with your booking reference, name and flight date.
          </li>
          <li>
            Claim in writing within 1 year of your flight date. Keep proof you
            sent it and any reference number.
          </li>
          <li>
            Air Canada has 30 days to pay or explain in writing. If it refuses,
            ask for the specific cause, category and evidence for your flight.
            After 30 days, you can complain to the Canadian Transportation
            Agency.
          </li>
        </ol>
        <p>
          Flights from Canada to Europe or the UK can fall under a different
          rule. You claim under one rule for the same disruption, not two. The{" "}
          <a href="/canada-flight-delay-compensation">
            Canada flight delay compensation hub
          </a>{" "}
          explains the Canada amounts, and the checker covers Europe, the UK,
          Canada and the USA.
        </p>

        <div className="btns">
          <a
            className="btn solid"
            href="/claim-checker?country=ca&size=large#checker-step-2"
          >
            Check an Air Canada flight
          </a>
          <a className="btn" href="/free-guide#ca" onClick={() => trackClaimCta("air-canada-compensation", "free-guide")}>
            Read the free guide, Canada
          </a>
        </div>
        <p>
          Other Canada airlines:{" "}
          <a href="/westjet-flight-compensation">
            WestJet flight delay compensation
          </a>
          ,{" "}
          <a href="/porter-flight-compensation">
            Porter flight delay compensation
          </a>
          . Travelling at Christmas? See{" "}
          <a href="/christmas-flight-disruption">Christmas flight disruption</a>
          .
        </p>

        <p><a href="/air-canada-claim-denied">Air Canada denied your claim? Free reply letter</a></p>
        <DenialHelp airline="Air Canada" source="air-canada-denial" pattern="Air Canada tool labels can be broad. Ask which flight leg, which timestamp, and whether the cause was crew, maintenance, weather, or a safety finding." />
        <ClaimPackCTA
          variant="pair"
          source="air-canada-compensation"
          guideHref="/free-guide#ca"
        />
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
          Canada&apos;s rule is the Air Passenger Protection Regulations, often
          shortened to APPR. The airline decides your claim. General information
          only, not legal advice.
        </p>
      </div>
    </main>
  );
}
