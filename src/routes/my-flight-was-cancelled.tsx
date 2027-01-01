import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { PAGE_DATES } from "@/lib/page-dates";
import { RULES_LAST_CHECKED } from "@/lib/rule-dates";
import { trackClaimCta } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import ExplainerVideo from "@/components/site/ExplainerVideo";
import toolsCss from "../tools.css?url";

const TITLE = "My Flight Was Cancelled: What Happens Now? | ReviewThenGo";
const DESCRIPTION =
  "Your flight was cancelled? See cancelled flights today, then your rights in Europe, the UK, Canada and the USA: rebooking, refund, care, compensation.";

const FAQ = [
  {
    q: "I only got a meal voucher. Is that all I get?",
    a: "No. A meal voucher is care while you wait. It is not compensation for the cancellation itself. In Europe, the UK and Canada, a fixed amount per passenger may apply on top when the conditions are met. In the USA, the main right is a refund if you choose not to travel. Where your flight started decides which rule to check.",
  },
  {
    q: "My flight was cancelled. What happens now?",
    a: "Do not cancel anything yourself. The airline must tell you why, and the rule for where your flight started sets your choice of a new flight or, in the situations it sets out, a refund, plus care while you wait. Compensation on top depends on the cause, when you were told, and how late you finally arrive. Check flight status and flight times for today on the disruption board, then check your own flight in the free checker.",
  },
  {
    q: "What are my rights if my flight is cancelled in Europe?",
    a: "Under EU261, for flights departing from the EU and flights to the EU on an EU airline, a cancellation gives you the choice of a refund of the unused part of your ticket or a rebooking, plus care while you wait: meals, communication, and a hotel and transport if you wait overnight. Care is owed even in extraordinary circumstances such as severe weather. Compensation of EUR 250, EUR 400 or EUR 600 by flight distance may also apply, unless you were told 14 days or more before departure or an extraordinary circumstance applies.",
  },
  {
    q: "What are my rights if my flight is cancelled in the UK?",
    a: "Under UK261, for flights departing from the UK and flights arriving in the UK on a UK or EU airline, a cancellation gives you the choice of a refund or a rebooking, plus care while you wait even in extraordinary circumstances. Compensation of GBP 220, GBP 350 or GBP 520 by flight distance may apply where the conditions are met and no extraordinary circumstance applies.",
  },
  {
    q: "What are my rights if my flight is cancelled in Canada?",
    a: "Under Canada's Air Passenger Protection Regulations (APPR) you have the right to be told the reason, to be rebooked or refunded as the rule sets out, to food, drink, communication and, if you wait overnight, a hotel and transport when the cause was within the airline's control, and to compensation of CAD 400, CAD 700 or CAD 1,000 on a large airline (CAD 125, CAD 250 or CAD 500 on a small airline) when the cancellation was within the airline's control, not needed for safety, you were told 14 days or less before departure, and you arrived 3 hours or more late. You must claim in writing within 1 year of your flight date.",
  },
  {
    q: "What are my rights if my flight is cancelled in the USA?",
    a: "Under US Department of Transportation (DOT) rules, if your flight was cancelled and you choose not to travel on the alternative offered, you may be eligible for an automatic refund of the unused part of your ticket, plus fees for extras you did not receive, to your original payment method. The USA has no fixed cash payment for a cancellation or delay alone. Meals and hotels depend on the airline's own commitments, not a fixed federal amount.",
  },
  {
    q: "The airline cancelled my flight. Refund or rebooking?",
    a: "It depends on where your flight started and the cause. In Europe and the UK, a cancellation gives you the choice of a refund or a rebooking. In Canada, if the airline cannot rebook you inside the window the APPR sets, you can choose a refund of the unused part of your ticket instead, and on a qualifying cancellation within the airline's control that refund choice can also carry CAD 400 on a large airline or CAD 125 on a small airline. In the USA, a cancelled flight you choose not to replace means an automatic refund to your original payment method. Accepting a rebooking or a voucher can end the refund choice, so decide before you accept.",
  },
  {
    q: "Do I get compensation as well as a refund or a new flight?",
    a: "You may be eligible for both. A refund returns your ticket money and a rebooking gets you there. Compensation is separate money for the disruption itself, and it is only paid when the conditions are met, mainly the cause and how late you arrived at your final destination. A meal, a hotel or a voucher does not replace compensation the rule sets.",
  },
  {
    q: "What should I keep after a cancellation?",
    a: "Keep your booking confirmation, boarding pass, the cancellation notice with its date and time, the airline's stated reason in its own words, your new itinerary, the time you actually arrived, and receipts for meals, hotels and transport you paid for yourself. Screenshot app messages before they disappear. That record is what your claim is built on.",
  },
];

export const Route = createFileRoute("/my-flight-was-cancelled")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/my-flight-was-cancelled",
      modified: PAGE_DATES["/my-flight-was-cancelled"],
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "My flight was cancelled", path: "/my-flight-was-cancelled" },
      ],
      faq: FAQ,
      video: {
        name: "My flight was cancelled, what happens now?",
        description:
          "A 48 second explainer using a Canada example: rebooking or a refund, why a voucher can be worth less than cash, meals and hotel while you wait, compensation may also apply, and what proof to keep. The page covers Europe, the UK, Canada and the USA.",
        uploadDate: "2026-12-12T12:00:00-05:00",
        duration: "PT48S",
        contentPath: "/videos/my-flight-was-cancelled.mp4",
        thumbnailPath: "/videos/my-flight-was-cancelled-poster.jpg",
      },
    }),
  component: MyFlightWasCancelled,
});

function MyFlightWasCancelled() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Cancelled flights today</p>
        <h1>My Flight Was Cancelled. What Happens Now?</h1>
        <p className="lede">
          A meal voucher is not the whole story. First, do not cancel anything
          yourself: a cancellation by the airline carries rights that a
          cancellation by you may not. What happens next depends on where your
          flight started and why it was cancelled. Europe, the UK, Canada and
          the USA are covered below, in that order.
        </p>
        <p>
          Checking flight status or flight times right now? See{" "}
          <a href="/flight-status">delayed and cancelled flights today</a> on
          the disruption board, spot your flight, then come back here for what
          to do next.
        </p>
      </div>
      <div className="wrap">
        <ExplainerVideo
          heading="Watch: my flight was cancelled, what happens now"
          src="/videos/my-flight-was-cancelled.mp4"
          poster="/videos/my-flight-was-cancelled-poster.jpg"
          label="Video: my flight was cancelled, what happens now"
          durationText="48 seconds"
          transcript="My flight was cancelled. What happens now? First, do not just walk away, and do not rebook yourself before you ask. In Canada, the airline usually has to offer you a choice. Rebooking on the next available flight, even on another airline in some cases, or a refund if you no longer want to travel. Do not accept a voucher before you know your options, because a voucher can be worth less than cash. Ask about meals, a hotel, and transport if you are stuck overnight. Compensation may also apply, depending on why it was cancelled and how late you finally arrive. Keep your boarding pass, receipts, screenshots, and every message from the airline. Then check your flight free at ReviewThenGo.com. It takes about a minute, and it tells you your deadline."
        />
        <p className="hint">
          The video uses a Canada example. The first steps below are the same
          wherever your flight started, and the country sections after them
          name the rule for Europe, the UK, Canada and the USA.
        </p>
        <h2 className="s">The first hour.</h2>
        <ol>
          <li>
            Read the cancellation notice and screenshot it, with the date and
            time it arrived. When you were told matters: compensation rules turn
            on whether you were told more than 14 days before departure.
          </li>
          <li>
            Check what the airline has already rebooked you on. Airlines often
            rebook automatically. You do not have to accept a flight that does
            not work for you, but tell the airline before you simply do not show
            up.
          </li>
          <li>
            Ask for the reason, in writing where you can. The category of the
            cause decides compensation: within the airline&apos;s control,
            within its control but needed for safety, or outside its control.
          </li>
          <li>
            Decide: travel on a new flight, or take a refund where the rule
            gives you that choice. Accepting a rebooking or a voucher can end
            the refund choice.
          </li>
          <li>
            Keep every receipt if you pay for food, a hotel or transport
            yourself, and note the time you finally arrive. Arrival delay, not
            departure delay, sets the compensation band.
          </li>
        </ol>

        <h2 className="s">Europe: your rights under EU261.</h2>
        <p>
          EU261 covers flights departing from the EU, and flights to the EU on
          an EU airline. A cancellation gives you the choice of a refund of the
          unused part of your ticket or a rebooking, plus care while you wait:
          meals, communication, and a hotel and transport if you wait overnight.
          Care is owed even when the cause was extraordinary, such as severe
          weather. Compensation of EUR 250, EUR 400 or EUR 600 by flight distance may
          also be payable, unless you were told 14 days or more before
          departure, or the cause was an extraordinary circumstance the airline
          could not have avoided.
        </p>

        <h2 className="s">UK: your rights under UK261.</h2>
        <p>
          UK261 covers flights departing from the UK, and flights arriving in
          the UK on a UK or EU airline. It works like EU261: your choice of a
          refund or a rebooking on a cancellation, care while you wait even in
          extraordinary circumstances, and compensation of GBP 220, GBP 350 or GBP 520 by flight distance where the conditions are met and no
          extraordinary circumstance applies.
        </p>
        <h2 className="s">Canada: your rights under the APPR.</h2>
        <p>
          Canada&apos;s Air Passenger Protection Regulations (APPR) cover
          flights to, from and within Canada. The airline must tell you the
          reason for the cancellation and what you may be eligible for. Then the
          cause decides the rest.
        </p>
        <p>
          <strong>Within the airline&apos;s control</strong> (for example crew
          or scheduling problems), or within its control but needed for safety:
          the airline must rebook you on its next available flight, or a partner
          airline&apos;s. On a large airline, if that flight does not leave
          within 9 hours of your original departure time, it must book you on
          any airline. If it cannot do that, or the new flight no longer serves
          your purpose, you can choose a refund of the unused part of your
          ticket instead.
        </p>
        <p>
          <strong>Outside the airline&apos;s control</strong> (for example
          weather, air traffic control, or a labour disruption at the airline):
          the airline must rebook you on its next available flight, or a partner
          airline&apos;s, leaving within 48 hours of your original departure
          time. If it cannot, you choose: a refund of the unused part of your
          ticket, or alternate travel on any airline at no extra cost, from a
          nearby airport if needed. If you are already partway through your trip
          and choose the refund because the trip no longer makes sense, the
          airline must also fly you back to where you started.
        </p>
        <p>
          <strong>Care while you wait.</strong> When the cause was within the
          airline&apos;s control, including safety, and you wait 2 hours or more
          past your scheduled departure, the airline must provide food and drink
          in reasonable quantities, a way to communicate, and, if you wait
          overnight, hotel accommodation and transport to and from it. Care is
          not owed when the cause was outside the airline&apos;s control, which
          is why receipts and any travel insurance matter on a weather
          cancellation.
        </p>
        <p>
          <strong>Compensation on top.</strong> You may be eligible for
          compensation when the cancellation was within the airline&apos;s
          control, not needed for safety, you were told 14 days or less before
          departure, and you arrived at your final destination 3 hours or more
          late: CAD 400, CAD 700 or CAD 1,000 per passenger on a large airline, and CAD 125,
          CAD 250 or CAD 500 on a small airline, for arrival delays of 3, 6 and 9
          hours. If you choose a refund instead of travelling on a qualifying
          cancellation, the APPR sets CAD 400 on a large airline and CAD 125 on a
          small airline. Claim in writing within 1 year of your flight date. The
          airline has 30 days to pay or explain in writing why it will not.
        </p>

        <h2 className="s">USA: refund first, no fixed delay payment.</h2>
        <p>
          Under US Department of Transportation (DOT) rules, if your flight was
          cancelled and you choose not to travel on the alternative the airline
          offers, you may be eligible for an automatic refund of the unused part
          of your ticket, plus fees for extras you did not receive, to your
          original payment method: within 7 business days if you paid by card,
          within 20 calendar days if you paid another way. A voucher or credit
          is not a refund unless you accept it. The USA has no fixed cash
          payment for a cancellation or delay alone, so the refund choice is the
          main right. Meals and hotels on a US cancellation depend on the
          airline&apos;s own commitments, not a fixed federal amount.
        </p>

        <p>
          One disruption, one rule. A flight from Canada to Europe may fall
          under both the APPR and EU261 on paper, but you claim under one rule
          for the same cancellation, not two. The checker names the rule that
          fits your flight, the amount it may allow, and your deadline.
        </p>

        <div className="btns">
          <a className="btn solid" href="/claim-checker">
            Check my cancelled flight
          </a>
          <a className="btn" href="/flight-status">
            See cancelled flights today
          </a>
          <a className="btn" href="/free-guide" onClick={() => trackClaimCta("my-flight-was-cancelled", "free-guide")}>
            Read the free guide
          </a>
        </div>
        <p>
          Not sure whether money comes back at all? Read{" "}
          <a href="/do-i-get-money-back-delayed-flight">
            do I get money back for a delayed or cancelled flight
          </a>
          , and the difference between a{" "}
          <a href="/refund-vs-compensation">refund and compensation</a>.
        </p>

        <ClaimPackCTA variant="pair" source="my-flight-was-cancelled" />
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
          Rules checked {RULES_LAST_CHECKED} at{" "}
          <a href="https://transport.ec.europa.eu/transport-themes/passenger-rights/air_en">
            the European Commission
          </a>
          , the UK Civil Aviation Authority, the{" "}
          <a href="https://protection-passager-passenger.otc-cta.gc.ca/en/refunds-and-compensation/flight-delays-cancellations-rebooking-refunds-compensation">
            Canadian Transportation Agency
          </a>
          , and the{" "}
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
