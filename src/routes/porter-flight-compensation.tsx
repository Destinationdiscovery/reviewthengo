import { PAGE_DATES } from "@/lib/page-dates";
import { RULES_LAST_CHECKED } from "@/lib/rule-dates";
import { trackClaimCta } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "Porter Flight Delay Compensation | ReviewThenGo";
const DESCRIPTION =
  "Porter delayed or cancelled? Canada amounts CAD 400, 700 or 1,000, strike rebooking or refund, filing steps and deadline. Check free.";

const PORTER_CLAIMS_URL =
  "https://www.flyporter.com/en-ca/customer-service/help-contact/claims";

const FAQ = [
  {
    q: "What happens to my flight if Porter goes on strike?",
    a: "Right now, nothing changes. Porter and its pilots reached a tentative agreement on Dec 16, 2026, Porter said no disruption to flights is expected, and ratification is pending. If a strike ever did cancel your flight, Porter would have to rebook you free on its next available flight, or a partner airline's, leaving within 48 hours, or refund the unused part of your ticket if it cannot. No cash compensation is owed for a strike cancellation.",
  },
  {
    q: "Is Porter on strike?",
    a: "No. Porter and its pilots, represented by ALPA, reached a tentative collective agreement on Dec 16, 2026, and Porter said there will be no disruption to flights. Ratification is pending.",
  },
  {
    q: "If Porter cancels my flight because of a strike, do I get compensation?",
    a: "No cash compensation. In Canada, a labour disruption at the airline is outside the airline's control, so the CAD 400 to CAD 1,000 compensation amounts do not apply to a strike cancellation. What does apply is rebooking or a refund: Porter must rebook you on its next available flight, or a partner airline's, leaving within 48 hours of your original departure time. If it cannot, you choose a refund of the unused part of your ticket or alternate travel on any airline at no extra cost. Meals and a hotel are not required by the Canada rule for a disruption outside the airline's control.",
  },
  {
    q: "How much compensation does Porter pay for a delayed or cancelled flight?",
    a: "Porter is a large airline under the APPR, so for a delay or cancellation within Porter's control, not needed for safety, where you were told 14 days or less before departure, you may be eligible for CAD 400 if you arrived 3 to under 6 hours late, CAD 700 at 6 to under 9 hours, and CAD 1,000 at 9 hours or more, per passenger. If you choose a refund instead of travelling on a qualifying cancellation, Canada sets CAD 400. Denied boarding sets CAD 900, CAD 1,800 or CAD 2,400 by how late you arrive.",
  },
  {
    q: "My Porter flight was cancelled for crew or maintenance reasons. Can I claim?",
    a: "You may be eligible. Crew shortages and scheduling problems are generally within the airline's control. Maintenance can fall either way: routine maintenance and staffing are within control, while a safety problem found before departure may be within control but needed for safety, which pays no compensation but still carries rebooking and care. Ask Porter to state the specific cause and category in writing, then check your flight in the checker.",
  },
  {
    q: "How long do I have to file a Porter claim?",
    a: "Claim in writing within 1 year of your flight date. Porter then has 30 days to pay or give you a written explanation. If it refuses, or 30 days pass with no answer, you can complain to the Canadian Transportation Agency.",
  },
  {
    q: "Should I cancel my Porter flight myself because of the strike vote?",
    a: "Check your fare rules first. Cancelling a flight yourself can mean fees or no refund on lower fares, while a cancellation by Porter carries rebooking and refund rights at no extra cost. If your flight is still scheduled, the safer course is usually to wait, watch for messages from Porter about your booking, and let Porter make the first move.",
  },
];

export const Route = createFileRoute("/porter-flight-compensation")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/porter-flight-compensation",
      modified: PAGE_DATES["/porter-flight-compensation"],
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        {
          name: "Canada flight delay compensation",
          path: "/canada-flight-delay-compensation",
        },
        { name: "Porter compensation", path: "/porter-flight-compensation" },
      ],
      faq: FAQ,
    }),
  component: PorterFlightCompensation,
});

function PorterFlightCompensation() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Porter compensation, Canada</p>
        <h1>Porter Flight Delay And Cancelled Flight Compensation</h1>
        <p className="lede">
          Porter is a large airline in Canada. If you arrived 3 hours or more
          late and the cause was within Porter&apos;s control and not needed for
          safety, Canada sets CAD 400, CAD 700 or CAD 1,000 per passenger.
          Porter and ALPA reached a tentative agreement on Dec 16, 2026, so no
          strike disruption is expected; ratification is pending.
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
          <a className="btn solid" href={PORTER_CLAIMS_URL} target="_blank" rel="noreferrer">File free on the official Porter claim page</a>
        </div>
        <p>
          If Porter denies your claim, ignores you for 30 days, or pays less than the full entitlement, our Denial and Escalation Pack is $29 per booking with escalation letters, evidence checklist, regulator pack and deadline sheet. No percentage, no payout promised. 
          <a href="/claim-denied">What to do if Porter denied your claim</a> or <a href="/claim-pack#denial" onClick={() => trackClaimCta("porter-compensation", "claim-pack")}>get help with a denied claim</a>.
        </p>
      </div>
    </main>
  );
}
