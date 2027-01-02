import { PAGE_DATES } from "@/lib/page-dates";
import { RULES_LAST_CHECKED } from "@/lib/rule-dates";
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
      </div>
      <div className="wrap">
        <h2 className="s">Compensation chart.</h2>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead><tr><th scope="col">What happened</th><th scope="col">How late you arrived</th><th scope="col">Per passenger</th></tr></thead>
            <tbody>
              <tr><td>Delay or cancellation, you travel</td><td>3 to under 6 hours late</td><td>CAD 400</td></tr>
              <tr><td>Delay or cancellation, you travel</td><td>6 to under 9 hours late</td><td>CAD 700</td></tr>
              <tr><td>Delay or cancellation, you travel</td><td>9 hours or more late</td><td>CAD 1,000</td></tr>
              <tr><td>Cancelled, you choose a refund instead</td><td>Does not travel</td><td>CAD 400, plus refund</td></tr>
              <tr><td>Denied boarding</td><td>Under 6 hours late</td><td>CAD 900</td></tr>
              <tr><td>Denied boarding</td><td>6 to under 9 hours late</td><td>CAD 1,800</td></tr>
              <tr><td>Denied boarding</td><td>9 hours or more late</td><td>CAD 2,400</td></tr>
            </tbody>
          </table>
        </div>
        <div className="btns">
          <a className="btn solid" href={AIR_CANADA_URL} target="_blank" rel="noreferrer">File free on the official Air Canada claim page</a>
        </div>
        <p>
          If Air Canada denies your claim, ignores you for 30 days, or pays less than the full entitlement, our Denial and Escalation Pack is $29 per booking with escalation letters, evidence checklist, regulator pack and deadline sheet. No percentage, no payout promised. 
          <a href="/air-canada-claim-denied">What to do if Air Canada denied your claim</a> or <a href="/claim-pack#denial" onClick={() => trackClaimCta("air-canada-compensation", "claim-pack")}>get help with a denied claim</a>.
        </p>
      </div>
    </main>
  );
}
