import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import ExplainerVideo from "@/components/site/ExplainerVideo";
import toolsCss from "../tools.css?url";

const TITLE = "Do I Get Money Back for a Delayed Flight? | ReviewThenGo";
const DESCRIPTION =
  "Do I get money back for a delayed or cancelled flight? How much compensation for a delayed flight in Canada, Europe, the UK and the USA, and when it applies.";

const FAQ = [
  {
    q: "Do I get money back for a delayed flight?",
    a: "You may be eligible, and it depends on the rule that covers your flight, the cause, and how late you arrived at your final destination. In Canada, Europe and the UK, arriving 3 hours or more late can mean fixed compensation when the conditions are met. In the USA there is no fixed payment for a delay alone, only a refund if the flight was cancelled or significantly changed and you chose not to travel. No amount is a promise. The airline decides your claim.",
  },
  {
    q: "Do I get money back for a cancelled flight?",
    a: "A cancellation can mean two kinds of money. A refund returns the unused part of your ticket when you do not travel, and compensation is extra money for the disruption where the rule allows it. In Canada, a qualifying cancellation within the airline's control can pay $400, $700 or $1,000 on a large airline by how late you arrive, or $400 if you choose a refund instead of travelling. In the USA, a cancelled flight you do not replace means an automatic refund. In Europe and the UK, you choose a refund or a rebooking, and compensation may be payable on top.",
  },
  {
    q: "Can I get money if my flight is delayed?",
    a: "Yes, you may be eligible if you arrived 3 hours or more late at your final destination and the cause qualifies. Under Canada's APPR the delay must have been within the airline's control and not needed for safety. Under EU261 and UK261 there must have been no extraordinary circumstance, such as severe weather. A delay under 3 hours at arrival, a weather delay, or a safety delay in Canada generally pays no compensation, though care, rebooking or a refund may still apply.",
  },
  {
    q: "My flight was delayed 3 hours. What compensation applies?",
    a: "Three hours is the threshold, measured at arrival at your final destination, not at departure. At 3 hours to under 6 hours late, Canada's APPR sets $400 on a large airline and $125 on a small airline, when the cause was within the airline's control and not needed for safety. EU261 sets 250, 400 or 600 euros by distance and UK261 sets 220, 350 or 520 pounds by distance, where no extraordinary circumstance applies. The USA sets no fixed amount for a delay alone.",
  },
  {
    q: "How much compensation for a delayed flight in Canada?",
    a: "Under the APPR, per passenger: $400 for arriving 3 to under 6 hours late, $700 for 6 to under 9 hours, and $1,000 for 9 hours or more on a large airline. On a small airline the amounts are $125, $250 and $500. The delay or cancellation must have been within the airline's control, not needed for safety, and you must have been told 14 days or less before departure. Claim in writing within 1 year of your flight date.",
  },
];

export const Route = createFileRoute("/do-i-get-money-back-delayed-flight")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/do-i-get-money-back-delayed-flight",
      modified: "2026-12-12",
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        {
          name: "Money back for a delayed flight",
          path: "/do-i-get-money-back-delayed-flight",
        },
      ],
      faq: FAQ,
      video: {
        name: "Do I get money back for a delayed flight?",
        description:
          "A 46 second explainer: compensation depends on how late you arrive, in Canada it may apply at three hours or more when the cause was within the airline control, weather and safety can change the answer, and what proof to keep.",
        uploadDate: "2026-12-12T12:00:00-05:00",
        duration: "PT46S",
        contentPath: "/videos/do-i-get-money-back-delayed-flight.mp4",
        thumbnailPath: "/videos/do-i-get-money-back-delayed-flight-poster.jpg",
      },
    }),
  component: MoneyBackDelayedFlight,
});

function MoneyBackDelayedFlight() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Delayed flight money</p>
        <h1>Do I get money back for a delayed flight?</h1>
        <p className="lede">
          Sometimes, and the honest answer is conditional. Money back comes in
          two kinds: a refund of your ticket when you do not travel, and
          compensation for the disruption itself. Which one you may be eligible
          for depends on the rule that covers your flight, the cause, and how
          late you arrived.
        </p>
      </div>
      <div className="wrap">
        <ExplainerVideo
          heading="Watch: do I get money back for a delayed flight?"
          src="/videos/do-i-get-money-back-delayed-flight.mp4"
          poster="/videos/do-i-get-money-back-delayed-flight-poster.jpg"
          label="Video: do I get money back for a delayed flight"
          durationText="46 seconds"
          transcript="Do I get money back for a delayed flight? Sometimes, yes, and the amount can be more than your ticket. It depends on how late you arrive at your final destination, not just when you took off. In Canada, compensation may apply when you arrive three hours late or more, and the reason was within the airline's control. The longer the delay, the higher it can go. Weather and safety issues can change the answer, so the details matter. You may also be owed meals, a hotel, or a refund if you choose not to travel after a long delay. Keep proof of your actual arrival time, your boarding pass, and every receipt. Then check your delay free at ReviewThenGo.com, before the deadline passes."
        />
        <h2 className="s">Three things decide it.</h2>
        <ol>
          <li>
            <strong>How late you arrived.</strong> Compensation bands start at 3
            hours late at your final destination. A flight that left 4 hours
            late but made up time and arrived 2 hours late generally pays
            nothing.
          </li>
          <li>
            <strong>The cause.</strong> Weather, air traffic control and other
            causes outside the airline&apos;s control generally pay no
            compensation. In Canada, a delay within the airline&apos;s control
            but needed for safety also pays none. Crew, scheduling and most
            operational problems are the kind of cause that can pay.
          </li>
          <li>
            <strong>When you were told.</strong> For a cancellation, being told
            more than 14 days before departure generally removes compensation in
            Canada, Europe and the UK, though rebooking or a refund may still
            apply.
          </li>
        </ol>

        <h2 className="s">Canada: APPR amounts.</h2>
        <p>
          Canada&apos;s Air Passenger Protection Regulations (APPR) cover
          flights to, from and within Canada. For a delay or cancellation within
          the airline&apos;s control, not needed for safety, where you were told
          14 days or less before departure:
        </p>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th scope="col">How late you arrived</th>
                <th scope="col">Large airline</th>
                <th scope="col">Small airline</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>3 to under 6 hours late</td>
                <td>$400</td>
                <td>$125</td>
              </tr>
              <tr>
                <td>6 to under 9 hours late</td>
                <td>$700</td>
                <td>$250</td>
              </tr>
              <tr>
                <td>9 hours or more late</td>
                <td>$1,000</td>
                <td>$500</td>
              </tr>
              <tr>
                <td>
                  Cancelled, and you choose a refund instead of travelling
                </td>
                <td>$400</td>
                <td>$125</td>
              </tr>
              <tr>
                <td>Denied boarding, under 6 hours late</td>
                <td>$900</td>
                <td>$900</td>
              </tr>
              <tr>
                <td>Denied boarding, 6 to under 9 hours late</td>
                <td>$1,800</td>
                <td>$1,800</td>
              </tr>
              <tr>
                <td>Denied boarding, 9 hours or more late</td>
                <td>$2,400</td>
                <td>$2,400</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Amounts are per passenger, in Canadian dollars, and are paid in money
          unless you agree in writing to an alternative worth more that never
          expires. Claim in writing within 1 year of your flight date. The
          airline has 30 days to pay or explain in writing why it will not. A
          refund of the unused part of your ticket is separate, and can apply on
          top when you do not travel.
        </p>

        <h2 className="s">Europe and the UK: amounts by distance.</h2>
        <p>
          EU261 covers flights departing from the EU, and flights to the EU on
          an EU airline. UK261 covers flights departing from the UK, and flights
          arriving in the UK on a UK or EU airline. For arriving 3 hours or more
          late, or a qualifying cancellation, where no extraordinary
          circumstance applies:
        </p>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th scope="col">Flight distance</th>
                <th scope="col">EU261</th>
                <th scope="col">UK261</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Up to 1,500 km</td>
                <td>250 euros</td>
                <td>220 pounds</td>
              </tr>
              <tr>
                <td>1,500 to 3,500 km</td>
                <td>400 euros</td>
                <td>350 pounds</td>
              </tr>
              <tr>
                <td>Over 3,500 km</td>
                <td>600 euros</td>
                <td>520 pounds</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          On a flight over 3,500 km where you arrived 3 to 4 hours late, the
          amount may be reduced to 300 euros under EU261 or 260 pounds under
          UK261. Severe weather and other extraordinary circumstances remove
          compensation, but not care: meals, a hotel and transport while you
          wait are still owed. A cancellation also gives you the choice of a
          refund or a rebooking.
        </p>

        <h2 className="s">USA: refunds, not delay payments.</h2>
        <p>
          The USA has no fixed cash payment for a delay alone, however long it
          was. Money back under US Department of Transportation (DOT) rules
          means a refund: if your flight was cancelled or significantly changed
          and you chose not to travel, the airline must refund the unused part
          of your ticket to your original payment method, within 7 business days
          if you paid by card and within 20 calendar days if you paid another
          way. The one fixed payment is denied boarding on an oversold flight:
          200 percent of your one-way fare, up to $1,075, or 400 percent, up to
          $2,150, depending on how late the substitute flight gets you there.
        </p>
        <p>
          Meals, hotels and vouchers an airline hands out are care or goodwill.
          They do not replace compensation the rule sets, and a voucher is not
          the same as money. If you are offered one, check what it is for before
          you accept it. Read more on{" "}
          <a href="/refund-vs-compensation">refund versus compensation</a>, or
          what to do first if{" "}
          <a href="/my-flight-was-cancelled">your flight was cancelled</a>.
        </p>

        <div className="btns">
          <a className="btn solid" href="/claim-checker">
            Check my flight
          </a>
          <a className="btn" href="/free-guide">
            Read the free guide
          </a>
        </div>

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
          Amounts checked Dec 12, 2026 at the{" "}
          <a href="https://protection-passager-passenger.otc-cta.gc.ca/en/refunds-and-compensation/flight-delays-cancellations-rebooking-refunds-compensation">
            Canadian Transportation Agency
          </a>
          ,{" "}
          <a href="https://transport.ec.europa.eu/transport-themes/passenger-rights/air_en">
            the European Commission
          </a>
          , the UK Civil Aviation Authority, and the{" "}
          <a href="https://airconsumer.dot.gov/consumer/s/">
            US Department of Transportation
          </a>
          . Any amount shown is only what the rule may allow. The airline
          decides your claim. General information only, not legal advice.
        </p>
      </div>
    </main>
  );
}
