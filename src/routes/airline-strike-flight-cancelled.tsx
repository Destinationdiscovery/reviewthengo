import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { trackClaimCta } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import { PAGE_DATES } from "@/lib/page-dates";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "Airline Strike: What Happens To Your Flight | ReviewThenGo";
const DESCRIPTION =
  "What happens to your flight if the airline goes on strike? Do not cancel yourself. Rebooking, refund and compensation in Europe, UK, Canada and USA.";

const FAQ = [
  {
    q: "What happens to my flight if the airline goes on strike?",
    a: "Do not cancel yourself first. If the airline cancels your flight because of a strike, you keep rebooking or refund rights, and whether fixed compensation also applies depends on the country and on whose staff are striking. In Europe and the UK, a strike by the airline's own pilots or cabin crew usually still allows compensation of EUR 250 to EUR 600, or GBP 220 to GBP 520. In Canada, a labour disruption is outside the airline's control, so no cash compensation, but rebooking within 48 hours on a large airline or a refund. In the USA, a cancelled flight you do not replace means a refund. Checked Dec 22, 2026. No payout is promised, the airline decides.",
  },
  {
    q: "Should I cancel my flight myself if a strike is announced?",
    a: "Usually no. Cancelling yourself can mean fees or no refund on a lower fare. A cancellation by the airline carries rebooking and refund rights at no extra cost. If your flight is still scheduled, keep your contact details current on the booking, watch for messages from the airline, and let the airline make the first move. Check your fare rules before you cancel anything.",
  },
  {
    q: "Does whose staff are striking matter?",
    a: "Yes, in Europe and the UK it can decide the compensation. A strike by the airline's own pilots or cabin crew is generally not an extraordinary circumstance, so compensation may still apply. A strike by air traffic controllers or airport staff is usually treated as extraordinary, so compensation usually does not apply, while rebooking or a refund and care while you wait still do. In Canada, a labour disruption is outside the airline's control either way, so the right is rebooking or a refund, not cash compensation.",
  },
  {
    q: "What happens to my flight if Porter goes on strike?",
    a: "Right now, nothing changes. Porter and its pilots reached a tentative agreement on Dec 16, 2026, Porter said no flights were cancelled and all flights will operate as scheduled, and a ratification vote is pending in the coming weeks. If a strike ever did cancel a Porter flight, Canada rules apply: no cash compensation for a labour disruption, rebooking within 48 hours on Porter or a partner airline, or a refund of the unused part of your ticket if Porter cannot rebook you in that window. Checked Dec 22, 2026.",
  },
  {
    q: "The airline gave me a meal voucher during a strike. Is that all I get?",
    a: "A meal voucher or hotel is care while you wait, not compensation for the disruption, and it is not a refund. In Europe and the UK, care is owed while you wait even when compensation is not. In Canada, care is required when the cause was within the airline's control, and a labour disruption is outside its control, so keep receipts for anything you pay for yourself. Rebooking or refund rights sit separate from the voucher either way.",
  },
  {
    q: "How much could a family of 4 get for a strike cancellation?",
    a: "Where compensation applies, it is per passenger, children included. In Europe, EUR 600 per passenger on a long flight is EUR 2,400 for a family of 4. In the UK, GBP 520 per passenger is GBP 2,080. In Canada, a strike cancellation pays no cash compensation, so the family right is rebooking or a refund of the unused tickets. Was your flight delayed or cancelled? Check if you are owed money for free in the checker. No payout is promised, the airline decides.",
  },
];

export const Route = createFileRoute("/airline-strike-flight-cancelled")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/airline-strike-flight-cancelled",
      modified: PAGE_DATES["/airline-strike-flight-cancelled"],
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Airline strike", path: "/airline-strike-flight-cancelled" },
      ],
      faq: FAQ,
    }),
  component: AirlineStrikeFlightCancelled,
});

function AirlineStrikeFlightCancelled() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Airline strike playbook</p>
        <h1>What Happens To Your Flight If The Airline Goes On Strike?</h1>
        <p className="lede">
          Do not cancel yourself first. If the airline cancels your flight
          because of a strike, you keep rebooking or refund rights. Whether
          fixed compensation also applies depends on the country your flight
          started in, and on whose staff are striking. This page is the short
          version for Europe, the UK, Canada and the USA.
        </p>
        <p>
          <strong>
            Was your flight delayed or cancelled? Check if you are owed money
            for free.
          </strong>{" "}
          Spot your flight on the{" "}
          <a href="/flight-status">delayed and cancelled flights board</a>,
          then run it through the checker. No payout is promised, the airline
          decides.
        </p>
        <p className="hint">
          Porter, checked Dec 22, 2026: Porter and its pilots reached a
          tentative agreement on Dec 16, 2026. Porter said no flights were
          cancelled and all flights will operate as scheduled. A ratification
          vote is pending in the coming weeks. Details on the{" "}
          <a href="/porter-flight-compensation">Porter compensation page</a>.
        </p>
      </div>
      <div className="wrap">
        <h2 className="s">Whose strike decides the money.</h2>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th scope="col">Where your flight started</th>
                <th scope="col">Airline&apos;s own staff strike</th>
                <th scope="col">Air traffic control or airport staff strike</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Europe</td>
                <td>
                  Compensation may apply: EUR 250, EUR 400 or EUR 600 per
                  passenger by distance, plus rebooking or refund and care
                </td>
                <td>
                  Usually no compensation, rebooking or refund and care still
                  apply
                </td>
              </tr>
              <tr>
                <td>UK</td>
                <td>
                  Compensation may apply: GBP 220, GBP 350 or GBP 520 per
                  passenger by distance, plus rebooking or refund and care
                </td>
                <td>
                  Usually no compensation, rebooking or refund and care still
                  apply
                </td>
              </tr>
              <tr>
                <td>Canada</td>
                <td>
                  No cash compensation. Large airline rebooks you within 48
                  hours, or you choose a refund of the unused ticket
                </td>
                <td>
                  No cash compensation. Same rebooking or refund right
                </td>
              </tr>
              <tr>
                <td>USA</td>
                <td>
                  No fixed cash payment for a cancellation. Refund if you do
                  not travel on a replacement flight
                </td>
                <td>Same refund right</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Europe and the UK treat a strike by the airline&apos;s own pilots or
          cabin crew as part of running an airline, not an extraordinary
          circumstance, so compensation can still apply when the flight is
          cancelled or arrives 3 hours or more late and notice conditions are
          met. A family of 4 on a long flight can mean EUR 2,400 in Europe or
          GBP 2,080 in the UK. Canada treats a labour disruption as outside
          the airline&apos;s control, so there is no cash compensation and no
          required meals or hotel, but rebooking or a refund still applies.
          Keep receipts anyway, insurance or a card benefit may cover what the
          airline does not.
        </p>

        <h2 className="s">Before the strike date.</h2>
        <ul>
          <li>
            <strong>Do not cancel a lower fare yourself.</strong> Your
            cancellation can cost fees. The airline&apos;s cancellation
            carries rebooking and refund rights.
          </li>
          <li>
            Put your mobile number and email on the booking and turn on
            airline notifications. Strike schedules change fast, and the first
            passengers to hear get the last seats.
          </li>
          <li>
            Screenshot your booking confirmation. Know your alternative: the
            next flight on your airline, other airlines on the route, and the
            nearest airport you could fly from.
          </li>
          <li>
            A strike vote is not a walkout, and a tentative agreement is not a
            ratified contract. Read the dated status for your airline before
            you change plans.
          </li>
        </ul>

        <h2 className="s">If your flight is cancelled.</h2>
        <ol>
          <li>
            Screenshot the cancellation notice with its date and time, and ask
            for the reason in writing, including whose staff are striking.
          </li>
          <li>
            Check the automatic rebooking before you accept it. You can ask
            for a better option, including another airline where the rule
            requires it.
          </li>
          <li>
            Decide rebooking or refund before you accept a voucher, because
            accepting one can end the refund choice. A meal voucher or hotel
            is care, not compensation.
          </li>
          <li>
            Note the time you finally arrive. Arriving 3 hours or more late is
            the threshold in Europe, the UK and Canada for compensation where
            it applies.
          </li>
          <li>
            Keep your booking confirmation, boarding passes, the cancellation
            notice, the airline&apos;s stated reason, your new itinerary and
            itemized receipts.
          </li>
        </ol>

        <div className="btns">
          <a className="btn solid" href="/claim-checker?issue=cancel">
            Check a cancelled flight
          </a>
          <a className="btn" href="/flight-status">
            See delayed and cancelled flights today
          </a>
          <a className="btn" href="/free-guide" onClick={() => trackClaimCta("airline-strike-flight-cancelled", "free-guide")}>
            Read the free guide
          </a>
        </div>

        <h2 className="s">Check your airline.</h2>
        <p>
          Canada: <a href="/porter-flight-compensation">Porter</a>,{" "}
          <a href="/westjet-flight-compensation">WestJet</a>,{" "}
          <a href="/air-canada-compensation">Air Canada</a>. Europe and the UK:{" "}
          <a href="/ryanair-flight-compensation">Ryanair</a>,{" "}
          <a href="/easyjet-flight-compensation">easyJet</a>,{" "}
          <a href="/british-airways-flight-compensation">British Airways</a>,{" "}
          <a href="/lufthansa-flight-compensation">Lufthansa</a>,{" "}
          <a href="/air-france-flight-compensation">Air France</a>,{" "}
          <a href="/klm-flight-compensation">KLM</a>. USA:{" "}
          <a href="/american-airlines-flight-compensation">
            American Airlines
          </a>
          , <a href="/delta-flight-compensation">Delta</a>,{" "}
          <a href="/united-flight-compensation">United</a>. Travelling at
          Christmas? See the{" "}
          <a href="/christmas-flight-disruption">
            Christmas flight disruption playbook
          </a>
          .
        </p>
        <ClaimPackCTA variant="pair" source="airline-strike-flight-cancelled" />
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
          Rules and Porter status checked Dec 22, 2026 at{" "}
          <a href="https://www.alpa.org/press-room/2026/12/porter-pilots-reach-tentative-agreement-on-first-collective-agreement">
            ALPA
          </a>
          ,{" "}
          <a href="https://transport.ec.europa.eu/transport-themes/passenger-rights/air_en">
            the European Commission
          </a>
          , the UK Civil Aviation Authority, the{" "}
          <a href="https://protection-passager-passenger.otc-cta.gc.ca/en/refunds-and-compensation/flight-delays-cancellations-rebooking-refunds-compensation">
            Canadian Transportation Agency
          </a>{" "}
          and the{" "}
          <a href="https://airconsumer.dot.gov/consumer/s/">
            US Department of Transportation
          </a>
          . The airline decides your claim. General information only, not
          legal advice.
        </p>
      </div>
    </main>
  );
}
