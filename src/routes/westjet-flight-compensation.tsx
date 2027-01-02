import { PAGE_DATES } from "@/lib/page-dates";
import { RULES_LAST_CHECKED } from "@/lib/rule-dates";
import { trackClaimCta } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "How to File a WestJet Flight Claim Free | ReviewThenGo";
const DESCRIPTION =
  "How to file a WestJet delayed or cancelled flight claim free: official claim form, 72-hour wait, CAD 400, 700 or 1,000, 1-year deadline and 30-day answer.";

const WESTJET_CLAIMS_URL =
  "https://www.westjet.com/en-ca/interruptions/compensation-claims";

const FAQ = [
  {
    q: "How much compensation does WestJet pay for a delayed flight?",
    a: "WestJet is a large airline under Canada's APPR. For a delay or cancellation within WestJet's control, not needed for safety, where you were told 14 days or less before departure, you may be eligible for CAD 400 if you arrived 3 to under 6 hours late, CAD 700 at 6 to under 9 hours, and CAD 1,000 at 9 hours or more, per passenger. If you choose a refund instead of travelling on a qualifying cancellation, Canada sets CAD 400. Denied boarding sets CAD 900, CAD 1,800 or CAD 2,400 by how late you arrive.",
  },
  {
    q: "How do I file a WestJet compensation claim?",
    a: "Use WestJet's flight delay and cancellation claims form online. Claims open 72 hours after you arrive at your destination, or 72 hours after the interruption if you did not travel. Enter your six-letter WestJet reservation code, your first and last name exactly as they appear on the itinerary or boarding pass, and your date of birth. Screenshot the completed form before you submit, because WestJet says a submitted claim cannot be retrieved later. WestJet says to expect a response within 30 days.",
  },
  {
    q: "How long do I have to claim from WestJet?",
    a: "In Canada, claim in writing within 1 year of your flight date. Do not leave it to the last week: the form opens 72 hours after the disruption, so there is no reason to wait months. WestJet has 30 days to pay or give you a written explanation. If it refuses, or 30 days pass with no answer, you can complain to the Canadian Transportation Agency.",
  },
  {
    q: "WestJet cancelled my flight because of weather. Do I get compensation?",
    a: "No cash compensation. Weather is outside the airline's control under the APPR, so the CAD 400 to CAD 1,000 amounts do not apply, and WestJet is not required to provide meals or a hotel. What does apply is rebooking or a refund: WestJet must rebook you on its next available flight, or a partner airline's, leaving within 48 hours of your original departure time, or let you choose a refund of the unused part of your ticket or alternate travel if it cannot. A labour disruption is treated the same way, outside the airline's control.",
  },
  {
    q: "Can I claim expenses as well as compensation from WestJet?",
    a: "Yes, they are separate. Compensation is the fixed Canada amount for the disruption. Expenses are the meals, hotel and ground transport you paid for yourself, claimed with itemized receipts through WestJet's separate expense process. When the cause was within WestJet's control and you waited 2 hours or more, care was WestJet's to provide in the first place, so keep receipts for anything it did not provide.",
  },
  {
    q: "WestJet offered me a voucher instead of money. Do I have to accept?",
    a: "No. Compensation in Canada must be paid in money unless the alternative is worth more, its value is given in writing, it never expires, and you confirm in writing that you choose it. A voucher for the ticket price is a refund substitute, not compensation. Check what any voucher is for before you accept it.",
  },
];

export const Route = createFileRoute("/westjet-flight-compensation")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/westjet-flight-compensation",
      modified: PAGE_DATES["/westjet-flight-compensation"],
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        {
          name: "Canada flight delay compensation",
          path: "/canada-flight-delay-compensation",
        },
        { name: "WestJet compensation", path: "/westjet-flight-compensation" },
      ],
      faq: FAQ,
    }),
  component: WestJetFlightCompensation,
});

function WestJetFlightCompensation() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Free WestJet claim guide, Canada</p>
        <h1>How to File a WestJet Flight Claim Free</h1>
        <p className="lede">
          WestJet is a large airline in Canada. If you arrived 3 hours or more
          late and the cause was within WestJet&apos;s control and not needed
          for safety, Canada sets CAD 400, CAD 700 or CAD 1,000 per passenger by
          how late you arrived.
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
          <a className="btn solid" href={WESTJET_CLAIMS_URL} target="_blank" rel="noreferrer">File free on the official WestJet claim page</a>
        </div>
        <p>
          If WestJet denies your claim, ignores you for 30 days, or pays less than the full entitlement, our Denial and Escalation Pack is $29 per booking with escalation letters, evidence checklist, regulator pack and deadline sheet. No percentage, no payout promised. 
          <a href="/westjet-claim-denied">What to do if WestJet denied your claim</a> or <a href="/claim-pack#denial" onClick={() => trackClaimCta("westjet-compensation", "claim-pack")}>get help with a denied claim</a>.
        </p>
      </div>
    </main>
  );
}
