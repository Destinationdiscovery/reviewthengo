import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "Christmas Flight Disruption Playbook | ReviewThenGo";
const DESCRIPTION =
  "Christmas flight delayed or cancelled? A printable playbook: what to do at the airport, rebooking or refund, care rights, receipts, and last Christmas claims expiring.";

const FAQ = [
  {
    q: "My Christmas flight was cancelled. What do I do first?",
    a: "Do not cancel anything yourself, and do not leave the airport before you know your options if you are already there. Screenshot the cancellation notice, check what the airline has rebooked you on, and ask for the reason in writing. Then decide whether to travel on a new flight or take a refund where the rule gives you that choice. Keep your boarding pass, booking confirmation and every receipt.",
  },
  {
    q: "Rebooking or refund: which should I choose at Christmas?",
    a: "Choose the rebooking if you still need to get there and the new flight works. Choose the refund where the rule allows it if the trip no longer makes sense, for example arriving after the event you were travelling for. In Canada, if the airline cannot rebook you inside the APPR window, 9 hours on a large airline for a cause within its control or 48 hours for a cause outside its control, you can choose a refund of the unused part of your ticket. Accepting a rebooking or a voucher can end the refund choice, so decide before you accept.",
  },
  {
    q: "Does the airline have to pay for my hotel and meals?",
    a: "In Canada, when the cause was within the airline's control, including safety, and you wait 2 hours or more, the airline must provide food and drink, communication, and a hotel and transport if you wait overnight. For weather and other causes outside the airline's control, the APPR does not require care. In Europe and the UK, care is owed even in extraordinary circumstances such as severe weather. Either way, keep itemized receipts for anything you pay for yourself.",
  },
  {
    q: "Can I still claim for a flight disrupted last Christmas?",
    a: "In Canada, maybe, but the clock is running out. The APPR gives you 1 year from your flight date to claim in writing with the airline, so a disruption in December 2025 expires on its anniversary in December 2026. File before that date, even if you are still gathering evidence. EU261 deadlines are set by national law, often 2 to 6 years, and UK261 sets no fixed deadline for writing to the airline, so file as soon as possible.",
  },
  {
    q: "What receipts should I keep during a Christmas disruption?",
    a: "Keep itemized receipts for meals, hotel, ground transport and communication you paid for, with the date and amount visible, plus your booking confirmation, boarding pass, the disruption notice, the airline's stated reason, your new itinerary and the time you actually arrived. Photograph paper receipts the same day. Expenses and compensation are claimed separately, and both need records.",
  },
];

export const Route = createFileRoute("/christmas-flight-disruption")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/christmas-flight-disruption",
      modified: "2026-12-12",
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        {
          name: "Christmas flight disruption",
          path: "/christmas-flight-disruption",
        },
      ],
      faq: FAQ,
    }),
  component: ChristmasFlightDisruption,
});

function ChristmasFlightDisruption() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Christmas travel playbook</p>
        <h1>Christmas flight disruption: the playbook.</h1>
        <p className="lede">
          Full flights, winter weather and tight connections make Christmas the
          hardest week of the year to get rebooked. This page is the short
          version: what to do at the airport, how to choose between a new flight
          and a refund, and what to keep. Print it or save it before you travel.
        </p>
        <p className="notice">
          Last Christmas claims are expiring now. In Canada you have 1 year from
          your flight date to claim in writing under the APPR, so a flight
          disrupted in December 2025 must be claimed by its anniversary date in
          December 2026. If that is your flight, file first and gather the rest
          after.
        </p>
      </div>
      <div className="wrap">
        <h2 className="s">Before you leave home.</h2>
        <ul>
          <li>
            Put your mobile number and email on the booking, and turn on airline
            app notifications. At Christmas, the first passengers to hear about
            a cancellation get the last seats on the next flight.
          </li>
          <li>
            Screenshot your booking confirmation and boarding pass. Airport
            Wi-Fi and airline apps fail exactly when everyone needs them.
          </li>
          <li>
            Know your alternative: the next flight on your airline, other
            airlines on the route, and the nearest airport you could fly from.
            When you reach an agent, asking for a specific flight works better
            than asking what is available.
          </li>
          <li>
            Pack medication, chargers, a change of clothes and anything you
            cannot replace in your carry-on. A disrupted Christmas flight and a
            delayed bag often arrive together.
          </li>
        </ul>

        <h2 className="s">At the airport, in order.</h2>
        <ol>
          <li>
            <strong>Get in line and get on the phone at the same time.</strong>{" "}
            Join the service desk queue, then call the airline and open its app
            chat while you wait. Take whichever answers first.
          </li>
          <li>
            <strong>Do not cancel anything yourself.</strong> A cancellation by
            the airline carries rebooking and refund rights. A cancellation by
            you can mean fees, or no refund at all on a lower fare.
          </li>
          <li>
            <strong>Screenshot the disruption notice</strong> with its date and
            time, and ask for the reason. The cause category decides
            compensation and care: within the airline&apos;s control, within its
            control but needed for safety, or outside its control.
          </li>
          <li>
            <strong>Check the automatic rebooking before you accept it.</strong>{" "}
            Airlines rebook passengers without asking, sometimes days later or
            through a city that makes no sense. You can ask for a better option,
            including another airline where the rule requires it.
          </li>
          <li>
            <strong>Ask about care before you buy anything.</strong> Meal
            vouchers, a hotel and transport may be the airline&apos;s to
            provide. If the line is hours long and you pay yourself, keep
            itemized receipts and claim the expenses after.
          </li>
          <li>
            <strong>Note the time you finally arrive.</strong> Compensation
            bands are set by arrival delay at your final destination: 3, 6 and 9
            hours in Canada.
          </li>
        </ol>

        <h2 className="s">Rebooking or refund: the choice.</h2>
        <p>
          In Canada, the APPR sets the rebooking window. For a cause within the
          airline&apos;s control, a large airline must rebook you on a flight
          leaving within 9 hours of your original departure time, on any airline
          if its own flights cannot do it. For a cause outside its control, such
          as weather or a labour disruption, the window is 48 hours on its own
          or a partner airline&apos;s flights. If the airline cannot rebook you
          inside the window, you choose: a refund of the unused part of your
          ticket, or alternate travel at no extra cost. If you are already
          partway through the trip and choose the refund because Christmas at
          the destination no longer works, the airline must also fly you back to
          where you started.
        </p>
        <p>
          Think about what the trip is for. A flight that arrives on Boxing Day
          does not replace Christmas Eve with family, and a refund plus
          compensation, where the rule allows both, may serve you better than a
          seat days later. On a qualifying cancellation within the
          airline&apos;s control, choosing the refund in Canada can also carry
          $400 per passenger on a large airline and $125 on a small airline.
          Whatever you decide, decide before you accept a rebooking or a
          voucher, because accepting one can end the refund choice.
        </p>
        <p>
          In the USA, a cancelled or significantly changed flight you choose not
          to replace means an automatic refund to your original payment method.
          In Europe and the UK, a cancellation gives you the choice of a refund
          or a rebooking, and care while you wait is owed even when severe
          weather caused the disruption.
        </p>

        <h2 className="s">Care rights, plainly.</h2>
        <ul>
          <li>
            <strong>Canada, cause within the airline&apos;s control</strong>{" "}
            (including safety): after a wait of 2 hours or more, food and drink
            in reasonable quantities, a way to communicate, and a hotel plus
            transport if you wait overnight.
          </li>
          <li>
            <strong>Canada, cause outside the airline&apos;s control</strong>{" "}
            (weather, air traffic control, labour disruption): the APPR does not
            require meals or a hotel. Rebooking or a refund still applies.
            Travel insurance and credit card benefits are where hotel money may
            come from, so keep receipts.
          </li>
          <li>
            <strong>Europe and the UK:</strong> meals, communication, hotel and
            transport while you wait, even in extraordinary circumstances.
            Compensation is the part severe weather removes, not care.
          </li>
          <li>
            <strong>USA:</strong> no fixed federal care amount for a delay or
            cancellation. What you get depends on the airline&apos;s own
            commitments. The refund right is the firm one.
          </li>
        </ul>

        <h2 className="s">Keep the receipts. All of them.</h2>
        <ul>
          <li>Booking confirmation and ticket number for each passenger</li>
          <li>Boarding passes, including for any rebooked flight</li>
          <li>The disruption notice, with the date and time it was sent</li>
          <li>The airline&apos;s stated reason, in its own words</li>
          <li>Your new itinerary and the time you actually arrived</li>
          <li>
            Itemized receipts for meals, hotel, ground transport and
            communication, photographed the same day
          </li>
          <li>
            Any voucher offered, what it was for, and whether you accepted it
          </li>
        </ul>
        <p>
          Expenses and compensation are two separate claims. Receipts support
          the expenses. The cause, the notice time and your arrival delay
          support the compensation. You may be eligible for both, and a meal
          voucher or a hotel does not replace compensation the rule sets.
        </p>

        <h2 className="s">After Christmas: file while it is fresh.</h2>
        <p>
          In Canada, claim in writing within 1 year of your flight date. The
          airline has 30 days to pay or explain in writing why it will not. That
          deadline is why last Christmas matters now: a December 2025 disruption
          expires on its anniversary this month, December 2026, and a late claim
          can be refused for lateness alone. If your deadline is close, send the
          claim first and add evidence after.
        </p>
        <p>
          Run your flight through the checker to see the rule, the amount it may
          allow and your deadline as a date, then follow the free guide for your
          country. Flying Porter this Christmas? Read the{" "}
          <a href="/porter-flight-compensation">
            Porter compensation and strike watch
          </a>{" "}
          page. Cancelled outright? Start with{" "}
          <a href="/my-flight-was-cancelled">
            my flight was cancelled, what happens now
          </a>
          .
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
          Rules checked Dec 12, 2026 at the{" "}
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
          . The airline decides your claim. General information only, not legal
          advice.
        </p>
      </div>
    </main>
  );
}
