import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "Porter Flight Compensation | ReviewThenGo";
const DESCRIPTION =
  "Porter Airlines compensation in Canada: tentative pilot agreement reached Dec 16, 2026, no disruption expected, and how to file a claim.";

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
    a: "No cash compensation. Under Canada's APPR, a labour disruption at the airline is outside the airline's control, so the CAD 400 to CAD 1,000 compensation amounts do not apply to a strike cancellation. What does apply is rebooking or a refund: Porter must rebook you on its next available flight, or a partner airline's, leaving within 48 hours of your original departure time. If it cannot, you choose a refund of the unused part of your ticket or alternate travel on any airline at no extra cost. Meals and a hotel are not required by the APPR for a disruption outside the airline's control.",
  },
  {
    q: "How much compensation does Porter pay for a delayed or cancelled flight?",
    a: "Porter is a large airline under the APPR, so for a delay or cancellation within Porter's control, not needed for safety, where you were told 14 days or less before departure, you may be eligible for CAD 400 if you arrived 3 to under 6 hours late, CAD 700 at 6 to under 9 hours, and CAD 1,000 at 9 hours or more, per passenger. If you choose a refund instead of travelling on a qualifying cancellation, the APPR sets CAD 400. Denied boarding sets CAD 900, CAD 1,800 or CAD 2,400 by how late you arrive.",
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
      modified: "2026-12-22",
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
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
        <p className="eyebrow">Porter Airlines compensation</p>
        <h1>Porter Flight Compensation.</h1>
        <p className="lede">
          Porter is a large airline under Canada&apos;s passenger protection
          rules, so the large-airline amounts apply on flights to,
          from and within Canada. Porter and ALPA reached a tentative
          agreement on Dec 16, 2026, so no strike disruption is expected;
          ratification is pending.
        </p>
        <p>
          Checking flight status today? See{" "}
          <a href="/flight-status">delayed and cancelled flights today</a> for
          Europe, the UK, Canada and the USA, then check compensation. This
          page covers Canada flights.
        </p>
        <p className="hint">
          Tentative agreement, checked Dec 22, 2026: Porter and ALPA reached a tentative collective agreement on Dec 16, 2026, with no disruption to flights expected. Ratification is pending.
        </p>
      </div>
      <div className="wrap">
        <h2 className="s">What is confirmed, and what is not.</h2>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">What it means</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Dec 4, 2026</td>
                <td>
                  Porter pilots voted 93 percent, of those who voted, to
                  authorize a strike if talks fail. An authorization is a
                  mandate, not a walkout.
                </td>
              </tr>
              <tr>
                <td>Dec 10, 2026</td>
                <td>
                  Reports as of this date said no strike notice had been given,
                  and flights were operating normally.
                </td>
              </tr>
              <tr>
                <td>Dec 13, 2026</td>
                <td>The cooling-off period ends.</td>
              </tr>
              <tr>
                <td>Dec 14, 2026</td>
                <td>
                  Pilots served 72-hour strike notice in the evening. A strike
                  cannot legally start overnight with no notice, that notice
                  is your warning.
                </td>
              </tr>
              <tr>
                <td>Dec 16, 2026</td>
                <td>
                  Tentative agreement reached, checked Dec 22, 2026. Porter
                  said no flights were cancelled and all flights will operate
                  as scheduled. Ratification vote pending in the coming weeks.
                </td>
              </tr>
              <tr>
                <td>Dec 17, 2026</td>
                <td>
                  Earliest the strike could have begun. It did not, because
                  the tentative agreement came first.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          If you are booked on Porter over the holidays, keep your contact
          details current on the booking, watch for messages from Porter, and
          check your flight status before you leave for the airport. Do not
          cancel a lower fare yourself without checking the fare rules:
          cancelling yourself can cost fees, while a cancellation by Porter
          carries rebooking and refund rights at no extra cost. Our{" "}
          <a href="/disruption-watch">disruption watch</a> tracks confirmed
          disruptions as they happen.
        </p>

        <h2 className="s">What happens to your flight if Porter goes on strike.</h2>
        <p>
          Under the APPR, a labour disruption at the airline is a situation
          outside the airline&apos;s control. That one category decides the
          money: no cash compensation is owed for a strike cancellation, and the
          APPR does not require Porter to provide meals or a hotel.
        </p>
        <p>
          What Porter must do is get you there or give your money back. It must
          rebook you free on its next available flight, or a partner
          airline&apos;s, leaving within 48 hours of your original departure
          time. If it cannot do that, the choice is yours: a refund of the
          unused part of your ticket, or alternate travel on any airline at no
          extra cost, from a nearby airport if needed. If you are already
          partway through your trip and choose the refund because the trip no
          longer makes sense, Porter must also fly you back to where you
          started.
        </p>
        <p>
          Keep receipts anyway. Travel insurance or a credit card benefit may
          cover meals and hotels the APPR does not, and coverage can depend on
          when you bought the policy or paid for the trip. Keep the cancellation
          notice and Porter&apos;s stated reason with them.
        </p>

        <h2 className="s">When Porter compensation may apply.</h2>
        <p>
          A strike is only one cause. Crew shortages, scheduling problems and
          routine maintenance cancellations are generally within Porter&apos;s
          control, and those can still qualify. You may be eligible when the
          delay or cancellation was within Porter&apos;s control, not needed for
          safety, you were told 14 days or less before departure, and you
          arrived at your final destination 3 hours or more late.
        </p>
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
              <tr>
                <td>Strike or other cause outside Porter&apos;s control</td>
                <td>Any</td>
                <td>No compensation, rebooking or refund</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Care is separate. When the cause was within Porter&apos;s control,
          including safety, and you wait 2 hours or more past your scheduled
          departure, Porter must provide food and drink, a way to communicate,
          and, if you wait overnight, a hotel and transport to and from it. A
          meal or a hotel does not replace compensation the rule sets.
        </p>

        <h2 className="s">How to file a Porter claim.</h2>
        <ol>
          <li>
            Gather your booking confirmation, flight number, date and route, the
            disruption notice, Porter&apos;s stated reason, and the time you
            actually arrived. Keep receipts for any expenses separately.
          </li>
          <li>
            Run the flight through the checker first, so you know the rule, the
            amount it may allow, and your deadline before you write.
          </li>
          <li>
            Submit the claim in writing through Porter&apos;s{" "}
            <a href={PORTER_CLAIMS_URL}>compensation and reimbursement page</a>,
            which covers flight delay compensation, expense reimbursement and
            refund requests. Claim within 1 year of your flight date.
          </li>
          <li>
            Keep proof you sent it: the date, the confirmation screen, and any
            reference number Porter gives you.
          </li>
          <li>
            Porter has 30 days to pay or give you a written explanation. If it
            refuses, quote its reason back in its own words and ask for the
            specific evidence behind the category it relied on. If 30 days pass
            with no answer, complain to the Canadian Transportation Agency.
          </li>
        </ol>
        <p>
          Compensation must be paid in money unless you agree in writing to an
          alternative worth more that never expires. You do not have to accept a
          voucher.
        </p>

        <div className="btns">
          <a className="btn solid" href="/claim-checker?country=ca">
            Check a Porter flight
          </a>
          <a className="btn" href="/free-guide#ca">
            Read the free guide, Canada
          </a>
        </div>

        <p>
          Any airline, any country:{" "}
          <a href="/airline-strike-flight-cancelled">
            what happens to your flight if the airline goes on strike
          </a>
          .
        </p>
        <ClaimPackCTA variant="pair" source="porter-flight-compensation" />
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
          Amounts checked Dec 22, 2026. Amounts at the{" "}
          <a href="https://protection-passager-passenger.otc-cta.gc.ca/en/refunds-and-compensation/flight-delays-cancellations-rebooking-refunds-compensation">
            Canadian Transportation Agency
          </a>
          . The airline decides your claim. General information only, not legal
          advice.
        </p>
      </div>
    </main>
  );
}
