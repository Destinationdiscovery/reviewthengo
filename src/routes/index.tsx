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
        <p className="hint christmas-hint">
          Archive Dec 18 to Dec 31, 2026: 3,199 verified rows checked Dec 31, 2026. {formatBoardDate(LATEST_DAY.date)}: {LATEST_DAY.flights.length} verified disrupted, {LATEST_DAY.flights.filter((f) => f.status === "cancelled").length} cancelled.{" "}
          <a href="/christmas-flight-disruption" onClick={() => trackHomepageCta("christmas", "hero")}>
            What to do if yours was one
          </a>
        </p>
        <p className="hint"><strong>How to trust this:</strong> board rows are verified, not a census. The denial help and deadline pages were checked Dec 31, 2026. No percentage taken. <a href="/about">About</a> · <a href="/terms-of-sale">Refund terms</a> · <a href="mailto:reviewthengo@gmail.com">Contact</a></p>
        <p className="hint">Share today&apos;s check: <a onClick={() => trackHomepageCta("share-facebook", "share")} href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fwww.reviewthengo.com%2Fflight-status%3Futm_source%3Dfacebook%26utm_medium%3Dsocial%26utm_campaign%3Ddaily-board" target="_blank" rel="noreferrer">Facebook</a> · <a onClick={() => trackHomepageCta("share-whatsapp", "share")} href="https://wa.me/?text=Was%20your%20flight%20delayed%20or%20cancelled%3F%20Check%20if%20you%20are%20owed%20money%20for%20free%20https%3A%2F%2Fwww.reviewthengo.com%2Fclaim-checker%3Futm_source%3Dwhatsapp%26utm_medium%3Dsocial%26utm_campaign%3Ddaily-check" target="_blank" rel="noreferrer">WhatsApp</a></p>
      </section>
      <section className="wrap board-first">
        <FlightBoard variant="home" />
        <p className="hint">
          Older flight? Use the compensation checker to see if you may be
          eligible for compensation.
        </p>
      </section>

      <section className="band" id="meal-voucher">
        <div className="wrap">
          <h2 className="s">More than a meal voucher.</h2>
          <p className="sub">
            Delayed 3 hours or more, cancelled, or bumped? Most passengers never
            claim compensation because nobody tells them it exists. Depending on
            where your flight started, the rule may set EUR 600, GBP 520, CAD
            1,000, or up to USD 2,150 per passenger.
          </p>
          <p className="sub">
            <strong>We do not file claims for you</strong> and we take no
            percentage. We show you the rule, the amount and the deadline, so
            you can claim it yourself with the free guide. The airline decides
            your claim.
          </p>
          <div className="card boarding-pass" aria-label="Example claims">
            <p className="bp-head">
              <span>MEAL VOUCHER</span>
              <span>VS WHAT THE LAW MAY SET</span>
            </p>
            <ul className="hero-examples">
              <li>
                <strong>Europe:</strong> Paris to New York, 5 hours late.
                Airline gave a meal voucher. The rule may set{" "}
                <strong>EUR 600 per passenger</strong>. Family of four: EUR
                2,400.
              </li>
              <li>
                <strong>UK:</strong> London to Boston, missed connection, 7
                hours late. The rule may set{" "}
                <strong>GBP 520 per passenger</strong>.
              </li>
              <li>
                <strong>Canada:</strong> Toronto to London, 7 hours late. The
                rule may set <strong>CAD 700 per passenger</strong>.
              </li>
              <li>
                <strong>USA:</strong> New York to Chicago, bumped from an
                oversold flight. The rule may set{" "}
                <strong>up to USD 2,150 per passenger</strong>.
              </li>
            </ul>
            <p className="hint">
              Examples only. Your amount depends on your flight, the cause, and
              how late you arrived. General information only, not legal advice.
              The airline decides your claim.
            </p>
          </div>
          <p className="hint" style={{ marginTop: 16 }}>
            <strong>Rules last checked {RULES_LAST_CHECKED}.</strong> Next full review: {NEXT_FULL_REVIEW}. Sources: EU Regulation 261/2004, UK261,
            Canada APPR (SOR/2019-150), US DOT refund and denied boarding rules.
          </p>
        </div>
      </section>

      <section className="band" id="nobody-tells-you">
        <div className="wrap">
          <h2 className="s">Nobody at the airport tells you this part.</h2>
          <div className="tools">
            <div className="tool">
              <h3>A voucher is not compensation</h3>
              <p>
                A meal voucher is care while you wait. It is not compensation
                for the delay itself, and accepting one does not have to be the
                end of it.
              </p>
              <a className="btn" href="#checker" onClick={() => trackHomepageCta("checker", "nobody-tells-you")}>
                Check my flight free
              </a>
            </div>
            <div className="tool">
              <h3>Per passenger, children included</h3>
              <p>
                Compensation is per passenger, on top of rebooking or a refund
                where the rule allows both. Claims companies keep about 35
                percent. This check is free and you keep everything the airline
                pays.
              </p>
              <a className="btn" href="/free-guide" onClick={() => { trackHomepageCta("free-guide", "nobody-tells-you"); trackClaimCta("home-nobody-tells-you", "free-guide"); }}>
                Read the free guide
              </a>
            </div>
            <div className="tool">
              <h3>Deadlines are real</h3>
              <p>
                Europe and the UK usually give years. Canada gives 1 year, so
                some last-Christmas flights expire this month. Check your
                deadline before it passes.
              </p>
              <a className="btn" href="#checker" onClick={() => trackHomepageCta("checker", "deadline")}>
                Check your deadline
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap">
        <Checker />
      </div>

      <section className="band" id="how-it-works">
        <div className="wrap">
          <h2 className="s">How it works.</h2>
          <div className="tools">
            <div className="tool">
              <h3>1. Find your flight, then check free</h3>
              <p>
                Spot your flight on the board, or go straight to the checker.
                Tell us where your flight started, Europe, the UK, Canada or the
                USA, then answer only that rule&apos;s questions. About 2
                minutes, no email, no account, and nothing you type is sent or
                saved.
              </p>
              <a className="btn solid" href="#checker" onClick={() => trackHomepageCta("checker", "how-it-works")}>
                Start the check
              </a>
            </div>
            <div className="tool">
              <h3>2. See the rule, the amount, the deadline</h3>
              <p>
                The checker names the rule that covers your flight, EU261,
                UK261, APPR or US DOT, the amount it sets per passenger, and
                your claim deadline as a calendar date where the rule sets one.
              </p>
            </div>
            <div className="tool">
              <h3>3. Claim it yourself</h3>
              <p>
                File with the airline using the free steps in your result and
                the free guide. Either way the compensation is yours, we take no
                percentage, ever.
              </p>
              <a className="btn solid" href="/free-guide" onClick={() => { trackHomepageCta("free-guide", "how-it-works"); trackClaimCta("home-how-it-works", "free-guide"); }}>
                Read the free guide
              </a>
            </div>
          </div>
        </div>
      </section>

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

      <section className="band" id="your-questions">
        <div className="wrap">
          <h2 className="s">
            Your flight was cancelled or delayed. Start here.
          </h2>
          <p className="sub">
            Plain answers to the questions people actually ask, with the rule
            behind each one.
          </p>
          <div className="tools">
            <div className="tool">
              <h3>My flight was cancelled. What do I do?</h3>
              <p>
                Rebooking or a refund first, cash compensation second. What you
                are owed depends on where your flight started and why the
                airline cancelled.
              </p>
              <a className="btn" href="/cancelled-flight-next-steps" onClick={() => trackHomepageCta("cancelled", "questions")}>
                Cancelled flight next steps
              </a>
            </div>
            <div className="tool">
              <h3>Flight delayed 3 hours?</h3>
              <p>
                Delays of 3 hours or more may qualify in Europe, the UK and
                Canada, and a bumped seat may qualify in the USA. See the
                amounts by rule, and what can disqualify a claim.
              </p>
              <a className="btn" href="/flight-delayed-3-hours" onClick={() => trackHomepageCta("delayed", "questions")}>
                See the amounts
              </a>
            </div>
            <div className="tool">
              <h3>Flying at Christmas?</h3>
              <p>
                What to do at the airport when a holiday flight goes wrong, and
                which last-Christmas claims are expiring this month.
              </p>
              <a className="btn" href="/christmas-flight-disruption" onClick={() => trackHomepageCta("christmas", "questions")}>
                Christmas playbook
              </a>
            </div>
          </div>
          <p className="hint">
            Had a delayed or cancelled flight last Christmas? Some claims are
            expiring this month. Canada gives 1 year from the flight date.
            Europe and the UK usually give years.{" "}
            <a href="#checker" onClick={() => trackHomepageCta("checker", "deadline")}>Check your deadline before it passes.</a>
          </p>
        </div>
      </section>

      <section className="band" id="claim-it">
        <div className="wrap">
          <h2 className="s">
            Checked your flight? Here&apos;s how you claim it.
          </h2>
          <p className="sub">
            Done-for-you claims services typically keep around 35% of your
            payout because they do the chasing for you. We show you how to do it
            yourself, so you keep the rest.
          </p>
          <p className="sub">
            No percentage, no success fee, ever. You keep everything the airline
            pays you.
          </p>
          <ClaimPackCTA variant="pair" source="home" />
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
