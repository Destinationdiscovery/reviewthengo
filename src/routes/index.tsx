import { createFileRoute } from "@tanstack/react-router";
import { PAGE_DATES } from "@/lib/page-dates";
import { RULES_LAST_CHECKED, NEXT_FULL_REVIEW } from "@/lib/rule-dates";
import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import Checker from "@/components/site/Checker";
import FlightBoard from "@/components/site/FlightBoard";
import MoneyTicker from "@/components/site/MoneyTicker";
import NewsTicker from "@/components/site/NewsTicker";
import FlightSearch from "@/components/site/FlightSearch";
import AirlineGuidePicker from "@/components/site/AirlineGuidePicker";
import { LATEST_DAY, formatBoardDate } from "@/lib/board";
import { pageHead, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/seo";
import toolsCss from "../tools.css?url";
import { isClaimPackCheckoutVisible } from "@/lib/stripe";
import { trackClaimCta, trackHomepageCta } from "@/lib/site";

const TITLE = SITE_TITLE;
const DESCRIPTION = SITE_DESCRIPTION;

const FAQ = [
  {
    q: "Am I owed money if my flight was delayed 3 hours?",
    a: "Maybe. Europe, UK and Canada departures can set fixed compensation per passenger when you arrive 3 hours or more late and conditions are met: up to EUR 600, GBP 520 or CAD 1,000 on a large airline. A USA departure has no fixed delay payment. Was your flight delayed or cancelled? Check if you are owed money for free with the checker. No payout is promised, the airline decides.",
  },
  {
    q: "How much money can a family of 4 claim for a delayed flight?",
    a: "Compensation is per passenger, children included. Top amounts can mean EUR 2,400 in Europe, GBP 2,080 in the UK, or CAD 4,000 in Canada for a family of 4 when conditions are met. A meal voucher is not compensation.",
  },
  {
    q: "How long do I have to claim flight compensation?",
    a: "Canada gives 1 year from the flight date. Europe deadlines are set by national law, often 2 to 6 years. The UK sets no fixed airline filing deadline, so file as soon as possible. USA refunds and denied boarding follow USA rules. The checker names your deadline.",
  },
  {
    q: "I only got a meal voucher. Is that all I get?",
    a: "No. A meal voucher is care while you wait, not compensation. Compensation is separate money the rule for your flight may set for the delay itself, per passenger, children included. Depending on where your flight started, the top amounts are EUR 600 in Europe, GBP 520 in the UK, CAD 1,000 in Canada, and up to USD 2,150 in the USA if you were bumped. Run the free checker to see if your flight qualifies. The airline decides your claim.",
  },
  {
    q: "I did not know this existed. Is it too late to claim?",
    a: "Maybe not. Deadlines depend on where your flight started. In Europe, the time limit is set by the national law of the country you claim in, often 2 to 6 years. In the UK, UK261 sets no fixed deadline for writing to the airline, so file as soon as possible. Canada gives 1 year from your flight date to claim in writing. In the USA, refunds follow their own rules and there is no fixed cash payment for a delay alone. The checker names your deadline.",
  },
  {
    q: "How much compensation can I claim for a delayed flight?",
    a: "It depends where your flight started and how late you arrived. Europe sets EUR 250, 400 or 600 by distance. The UK sets GBP 220, 350 or 520 by distance. Canada sets CAD 400, 700 or 1,000 on a large airline for arrival delays of 3, 6 and 9 hours. The USA sets refunds, and up to USD 2,150 if you were bumped, with no fixed payment for a delay alone. Any amount shown is only what the rule may allow. The airline decides your claim.",
  },
  {
    q: "My flight was cancelled. What happens now?",
    a: "It depends where your flight started, but the shared pattern in Europe, the UK and Canada is a choice of rebooking or a refund, care such as meals and a hotel while you wait, and possible compensation on top if you arrive 3 hours or more late and the cause qualifies. In the USA, a cancelled flight you choose not to take generally means an automatic refund. Weather usually does not pay cash compensation, but rebooking and refund rights still apply. Run the free checker to see which rule covers your flight.",
  },
  {
    q: "Do I get money back for a delayed flight?",
    a: "Maybe. In Europe and the UK, arrival delays of 3 hours or more may qualify for EUR 250 to 600 or GBP 220 to 520 by distance. In Canada, arrival delays of 3 hours or more on a large airline may qualify for CAD 400, 700 or 1,000 per passenger, depending on how late you arrived and why. In the USA there is no fixed payment for a delay alone. The reason for the delay matters as much as the length. The free checker works through both.",
  },
  {
    q: "What if the airline refuses my claim?",
    a: "Quote the airline's reason back to it in its own words and ask for the specific evidence behind that reason. If it offers less than the rule sets, or a voucher instead of money, say so in writing and restate the amount the rule sets. Then follow the escalation steps for your flight in the free guide.",
  },
  {
    q: "Where can I see current flight disruption news?",
    a: "The Flight news section at the top of this page lists current verified disruption updates with the time each fact was observed and a link to its source. Open All flight news updates to read every current item, then use the free checker if your flight was delayed or cancelled. No payout is promised.",
  },
];

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      modified: PAGE_DATES["/"],
      css: toolsCss,
      faq: FAQ,
      preloadImage: [
        { href: "/airport-window-hero-phone.webp", media: "(max-width: 640px)" },
        { href: "/airport-window-hero-desktop.webp", media: "(min-width: 641px)" },
      ],
    }),
  component: Home,
});

function Home() {
  return (
    <main>
      <NewsTicker variant="bar" />
      <section className="airport-hero" id="flight-board">
        <div className="wrap airport-hero-inner">
          <h1>Ever feel the airline got away with it?</h1>
          <p className="board-first-sub">Free flight claim guide. Check if you are owed money, find your airline, file it yourself and keep every dollar.</p>
          <div className="airport-hero-card">
            <FlightSearch label="✈  Flight search" compact />
            <div className="btns">
              <a className="btn solid" href="#checker" onClick={() => trackHomepageCta("checker", "hero")}>
                Check my flight free
              </a>
              <a className="btn" href="/free-guide" onClick={() => trackHomepageCta("free-guide", "hero")}>
                Read the free guide
              </a>
            </div>
            <AirlineGuidePicker source="home-hero" />
          </div>
          <div className="hero-stats-pill" aria-label={`${formatBoardDate(LATEST_DAY.date)} verified board`}>
            <span><i className="dot dot-ok" aria-hidden="true" />{LATEST_DAY.flights.length} verified</span>
            <span><i className="dot dot-cancelled" aria-hidden="true" />{LATEST_DAY.flights.filter((f) => f.status === "cancelled").length} cancelled</span>
            <span><i className="dot dot-delayed" aria-hidden="true" />{LATEST_DAY.flights.filter((f) => f.status === "delayed").length} delayed</span>
          </div>
        </div>
      </section>
      <section className="wrap hero-features">
        <MoneyTicker variant="plain" />
      </section>
      <section className="wrap board-first">
        <FlightBoard variant="home" />
        <p className="hint">
          Older flight? Use the compensation checker to see if you may be
          eligible for compensation.
        </p>
      </section>

      <div className="wrap">
        <Checker />
      </div>

      <section className="band" id="airline-guides">
        <div className="wrap">
          <h2 className="s">Free airline claim guides.</h2>
          <p className="sub">
            Find your airline, read the free steps, then file on the official
            airline claim page linked in each guide. Filing the first claim is
            free. Keep every dollar the airline pays.
          </p>
          <div className="tools">
            <div className="tool">
              <h3>North America</h3>
              <p><a href="/air-canada-compensation">Air Canada claim guide</a> · <a href="/westjet-flight-compensation">WestJet claim guide</a> · <a href="/porter-flight-compensation">Porter claim guide</a> · <a href="/american-airlines-flight-compensation">American Airlines claim guide</a> · <a href="/delta-flight-compensation">Delta claim guide</a> · <a href="/united-flight-compensation">United claim guide</a></p>
            </div>
            <div className="tool">
              <h3>Europe</h3>
              <p><a href="/air-france-flight-compensation">Air France claim guide</a> · <a href="/klm-flight-compensation">KLM claim guide</a> · <a href="/lufthansa-flight-compensation">Lufthansa claim guide</a> · <a href="/easyjet-flight-compensation">easyJet claim guide</a> · <a href="/ryanair-flight-compensation">Ryanair claim guide</a></p>
            </div>
            <div className="tool">
              <h3>UK</h3>
              <p><a href="/british-airways-flight-compensation">British Airways claim guide</a> · <a href="/easyjet-flight-compensation">easyJet claim guide</a> · <a href="/ryanair-flight-compensation">Ryanair claim guide</a></p>
              <p>Start with the <a href="/free-guide">free flight claim guide</a> for amounts, deadlines and the model letter.</p>
            </div>
          </div>
          <p className="sub">
            Airline denied your claim, ignored you for 30 days, or offered less
            than the full entitlement? That is the separate denial step:{" "}
            <a href="/claim-pack#denial">Denial and Escalation Pack, $29 per booking</a>.
          </p>
        </div>
      </section>

      <section className="band" id="faq">
        <div className="wrap">
          <h2 className="s">Frequently asked questions.</h2>
          {FAQ.map((item) => (
            <div className="faq-item" key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
