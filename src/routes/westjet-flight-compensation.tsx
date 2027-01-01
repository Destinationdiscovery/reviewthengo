import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { PAGE_DATES } from "@/lib/page-dates";
import { RULES_LAST_CHECKED } from "@/lib/rule-dates";
import DenialHelp from "@/components/site/DenialHelp";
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
            Check a WestJet delay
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
        <h2 className="s">WestJet flight delay compensation.</h2>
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
                <td>Delay or cancellation</td>
                <td>3 to under 6 hours late</td>
                <td>CAD 400</td>
              </tr>
              <tr>
                <td>Delay or cancellation</td>
                <td>6 to under 9 hours late</td>
                <td>CAD 700</td>
              </tr>
              <tr>
                <td>Delay or cancellation</td>
                <td>9 hours or more late</td>
                <td>CAD 1,000</td>
              </tr>
              <tr>
                <td>Cancelled, you choose a refund instead</td>
                <td>Does not travel</td>
                <td>CAD 400</td>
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
        <p className="hint">
          Amounts checked {RULES_LAST_CHECKED} at the{" "}
          <a href="https://protection-passager-passenger.otc-cta.gc.ca/en/refunds-and-compensation/flight-delays-cancellations-rebooking-refunds-compensation">
            Canadian Transportation Agency
          </a>
          .
        </p>

        <p>
          A family of 4 at CAD 400 each is CAD 1,600. Children count as
          passengers too. The amounts are per passenger, not per booking.
        </p>

        <h2 className="s">WestJet cancelled flight compensation.</h2>
        <p>
          Do not cancel yourself first. If WestJet cancels, keep the
          cancellation notice and ask for the reason in writing. On a qualifying
          cancellation within WestJet&apos;s control and not needed for safety,
          choosing a refund instead of travelling sets CAD 400 per passenger on
          top of the refund of the unused ticket. If you take the rebooked
          flight and arrive 3 hours or more late, the CAD 400, CAD 700 or CAD
          1,000 delay amounts may apply instead. Weather and a labour disruption
          pay no cash compensation in Canada, but rebooking or a refund still
          applies. Read the{" "}
          <a href="/cancelled-flight-next-steps">cancelled flight next steps</a>{" "}
          before you accept a voucher.
        </p>

        <h2 className="s">When the amounts apply.</h2>
        <p>
          You may be eligible when all of these are true: the flight was
          operated by WestJet to, from or within Canada; the delay or
          cancellation was within WestJet&apos;s control and not needed for
          safety; you were told 14 days or less before the departure time on
          your original ticket; and you arrived at your final destination 3
          hours or more late. Crew shortages and scheduling problems are
          generally within the airline&apos;s control. Weather, air traffic
          control and a labour disruption are outside its control, and pay no
          compensation, though rebooking or a refund still applies. A delay
          within WestJet&apos;s control but needed for safety also pays no
          compensation, but rebooking and care still apply.
        </p>
        <p>
          Care is separate from compensation. When the cause was within
          WestJet&apos;s control, including safety, and you wait 2 hours or more
          past your scheduled departure, WestJet must provide food and drink, a
          way to communicate, and, if you wait overnight, a hotel and transport
          to and from it. A meal voucher or a hotel does not replace
          compensation the rule sets.
        </p>
        <p>
          Flights from Canada to Europe may also fall under EU261, and flights
          from the UK to Canada may fall under UK261. You claim under one rule
          for the same disruption, not two. The checker covers all four rules.
        </p>

        <h2 className="s">How to file a WestJet claim, step by step.</h2>
        <ol>
          <li>
            Gather your booking confirmation, six-letter WestJet reservation
            code, flight number, date and route, the disruption notice,
            WestJet&apos;s stated reason, and the time you actually arrived.
            Keep expense receipts separately.
          </li>
          <li>
            Run the flight through the checker first, so you know the amount the
            rule may allow and your deadline before you file.
          </li>
          <li>
            Wait for the claim window to open. WestJet accepts claims starting
            72 hours after you arrive at your destination, or 72 hours after the
            interruption if you did not travel.
          </li>
          <li>
            Complete WestJet&apos;s{" "}
            <a href={WESTJET_CLAIMS_URL}>
              flight delay and cancellation claims form
            </a>
            . Your reservation code, first and last name, and date of birth must
            match the booking exactly. File for each passenger, for each
            direction of travel that was disrupted.
          </li>
          <li>
            Screenshot the completed form before you submit. WestJet says a
            submitted claim cannot be retrieved later, so the screenshot is your
            copy. Keep the confirmation and any reference number too.
          </li>
          <li>
            Expect a response within 30 days. WestJet says payment for an
            approved claim is sent to the email address you provided, with
            options for receiving the funds electronically.
          </li>
          <li>
            If WestJet refuses, quote its reason back in its own words and ask
            for the specific evidence behind the category it relied on. If 30
            days pass with no payment and no explanation, complain to the
            Canadian Transportation Agency.
          </li>
        </ol>
        <p>
          Expenses are a separate claim. Meals, a hotel and ground transport you
          paid for yourself go through WestJet&apos;s expense reimbursement
          process with itemized receipts, not the compensation form.
          Compensation must be paid in money unless you agree in writing to an
          alternative worth more that never expires. You do not have to accept a
          voucher.
        </p>

        <h2 className="s">Deadlines to write down.</h2>
        <ul>
          <li>
            <strong>72 hours</strong> after arrival or the interruption: the
            WestJet claim form opens.
          </li>
          <li>
            <strong>1 year</strong> from your flight date: your Canada deadline
            to claim in writing. A late claim can be refused for lateness alone.
          </li>
          <li>
            <strong>30 days</strong> from your claim: WestJet must pay or
            explain in writing. After that, the Canadian Transportation Agency
            is your next step.
          </li>
        </ul>

        <div className="btns">
          <a
            className="btn solid"
            href="/claim-checker?country=ca&size=large#checker-step-2"
          >
            Check a WestJet flight
          </a>
          <a className="btn" href="/free-guide#ca" onClick={() => trackClaimCta("westjet-flight-compensation", "free-guide")}>
            Read the free guide, Canada
          </a>
        </div>
        <p>
          Other Canada airlines:{" "}
          <a href="/air-canada-compensation">
            Air Canada flight delay compensation
          </a>
          ,{" "}
          <a href="/porter-flight-compensation">
            Porter flight delay compensation
          </a>
          . Start with the{" "}
          <a href="/canada-flight-delay-compensation">
            Canada flight delay compensation hub
          </a>
          . Travelling at Christmas? Keep the{" "}
          <a href="/christmas-flight-disruption">
            Christmas disruption playbook
          </a>{" "}
          handy.
        </p>

        <p><a href="/westjet-claim-denied">WestJet denied your claim? Free reply letter</a></p>
        <DenialHelp airline="WestJet" source="westjet-denial" pattern="Screenshot the WestJet form and response. Ask whether the label came from weather, crew, maintenance, or a safety finding, and for the evidence behind it." />
        <ClaimPackCTA
          variant="pair"
          source="westjet-flight-compensation"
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
          Filing steps checked Dec 22, 2026 against WestJet&apos;s claims page.
          Canada&apos;s rule is the Air Passenger Protection Regulations, often
          shortened to APPR. The airline decides your claim. General information
          only, not legal advice.
        </p>
      </div>
    </main>
  );
}
