import { createFileRoute } from "@tanstack/react-router";
import Checker from "@/components/site/Checker";
import FlightBoard from "@/components/site/FlightBoard";
import { pageHead } from "@/lib/seo";
import ExplainerVideo from "@/components/site/ExplainerVideo";
import toolsCss from "../tools.css?url";

const TITLE =
  "Flight Status: Delayed Flights Today, Cancelled Flights Today | ReviewThenGo";
const DESCRIPTION =
  "Daily cancelled and delayed flight tracking. Check flight times and flight status, find your flight, then check flight delayed compensation for Europe, the UK, Canada and the USA (EU261, UK261, APPR, US DOT). Free, about 2 minutes, no email, no account.";

const FAQ = [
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
];

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      modified: "2026-12-18",
      css: toolsCss,
      faq: FAQ,
    }),
  component: Home,
});

function Home() {
  return (
    <main>
      <div className="hero-photo">
        <div className="wrap hero">
          <div>
            <p className="eyebrow">
              ReviewThenGo, Europe, the UK, Canada and the USA
            </p>
            <h1>Daily cancelled and delayed flight tracking</h1>
            <p className="lede">
              Find your flight. Check flight times and flight status for
              delayed flights today and cancelled flights today, then check if
              compensation applies.
            </p>
            <p className="lede">
              Delayed 3 hours or more, cancelled, or bumped? The airline may
              owe you more than a meal voucher. Most passengers never claim it
              because nobody tells them it exists. Depending on where your
              flight started, the rule may set EUR 600, GBP 520, CAD 1,000, or
              up to USD 2,150 per passenger.
            </p>
            <p className="lede">
              <strong>We do not file claims for you</strong> and we take no
              percentage. We show you the rule, the amount and the deadline,
              so you can claim it yourself with the free guide. The airline
              decides your claim.
            </p>
            <p className="hint">Free, about 2 minutes. No email, no account.</p>
            <div className="cta">
              <a className="btn solid" href="#flight-board">
                See delayed and cancelled flights today
              </a>
              <a className="btn" href="#checker">
                Check my flight free
              </a>
            </div>
          </div>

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
        </div>
        <p className="photo-credit">
          Photo: airplane at the gate at sunset, via{" "}
          <a href="https://www.pexels.com/photo/airplane-on-airport-at-sunset-13203013/">
            Pexels
          </a>
          .
        </p>
      </div>

      <div className="trust-strip">
        <div className="wrap">
          <p>
            <span className="dot" aria-hidden="true" />
            <strong>Rules last checked 12 Dec 2026.</strong> Next full review:
            first week of Jan 2027. Sources: EU Regulation 261/2004, UK261,
            Canada APPR (SOR/2019-150), US DOT refund and denied boarding
            rules.
          </p>
        </div>
      </div>

      <section className="band" id="flight-board">
        <div className="wrap">
          <h2 className="s">Delayed and cancelled flights today.</h2>
          <p className="sub">
            Check flight times on today&apos;s board for Europe, the UK, Canada
            and the USA. Spot your flight, then check if compensation applies.
            Times can change, so confirm with your airline.
          </p>
          <FlightBoard />
          <p className="hint">
            Looking for an older flight, or the full board?{" "}
            <a href="/flight-status">
              Open flight status: delayed and cancelled flights
            </a>
            . Your flight may still qualify even if it is not on the board.{" "}
            <a href="#checker">Check it free.</a>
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
              <a className="btn" href="#checker">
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
              <a className="btn" href="/free-guide">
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
              <a className="btn" href="#checker">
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
                Tell us where your flight started, Europe, the UK, Canada or
                the USA, then answer only that rule&apos;s questions. About 2
                minutes, no email, no account, and nothing you type is sent or
                saved.
              </p>
              <a className="btn solid" href="#checker">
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
              <a className="btn solid" href="/free-guide">
                Read the free guide
              </a>
            </div>
          </div>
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
              <a className="btn" href="/my-flight-was-cancelled">
                What happens now
              </a>
            </div>
            <div className="tool">
              <h3>Do I get money back for a delayed flight?</h3>
              <p>
                Delays of 3 hours or more may qualify in Europe, the UK and
                Canada, and a bumped seat may qualify in the USA. See the
                amounts by rule, and what can disqualify a claim.
              </p>
              <a className="btn" href="/do-i-get-money-back-delayed-flight">
                See the amounts
              </a>
            </div>
            <div className="tool">
              <h3>Travel insurance not working, or claim denied?</h3>
              <p>
                Fix a policy, portal or silent insurer, or appeal a denied
                claim with a model letter and free escalation routes.
              </p>
              <a className="btn" href="/travel-insurance-help">
                Travel insurance help
              </a>
            </div>
            <div className="tool">
              <h3>Flying at Christmas?</h3>
              <p>
                What to do at the airport when a holiday flight goes wrong, and
                which last-Christmas claims are expiring this month.
              </p>
              <a className="btn" href="/christmas-flight-disruption">
                Christmas playbook
              </a>
            </div>
          </div>
          <p className="hint">
            Had a delayed or cancelled flight last Christmas? Some claims are
            expiring this month. Canada gives 1 year from the flight date.
            Europe and the UK usually give years.{" "}
            <a href="#checker">Check your deadline before it passes.</a>
          </p>
        </div>
      </section>

      <section className="band" id="watch">
        <div className="wrap">
          <ExplainerVideo
            heading="Watch: my flight was cancelled, what happens now"
            src="/videos/my-flight-was-cancelled.mp4"
            poster="/videos/my-flight-was-cancelled-poster.jpg"
            label="Video: my flight was cancelled, what happens now"
            durationText="48 seconds"
            transcript="My flight was cancelled. What happens now? First, do not just walk away, and do not rebook yourself before you ask. In Canada, the airline usually has to offer you a choice. Rebooking on the next available flight, even on another airline in some cases, or a refund if you no longer want to travel. Do not accept a voucher before you know your options, because a voucher can be worth less than cash. Ask about meals, a hotel, and transport if you are stuck overnight. Compensation may also apply, depending on why it was cancelled and how late you finally arrive. Keep your boarding pass, receipts, screenshots, and every message from the airline. Then check your flight free at ReviewThenGo.com. It takes about a minute, and it tells you your deadline."
          />
          <p className="hint" style={{ textAlign: "center" }}>
            The video uses a Canada example. The board and checker cover Europe, the UK, Canada and the USA. More short videos in the{" "}
            <a href="/videos">video section</a>:{" "}
            <a href="/do-i-get-money-back-delayed-flight">
              do I get money back for a delayed flight
            </a>{" "}
            and{" "}
            <a href="/travel-insurance-claim-denied">
              travel insurance claim denied, how to appeal
            </a>
            .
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
          <div className="tools pair">
            <div className="tool">
              <span className="chip ok">Free</span>
              <h3>The free guide: how to claim it yourself</h3>
              <p>
                The steps, the evidence to gather, what to put in your letter,
                the amounts and deadlines for Europe, the UK, Canada and the
                USA, and what to do if the airline refuses or does not reply.
                Free, on this site, no email, no account.
              </p>
              <a className="btn solid" href="/free-guide">
                Read the free guide
              </a>
            </div>
            <div className="tool">
              <span className="chip ok">Coming soon</span>
              <h3>The Claim Pack</h3>
              <p>
                A letter written for your exact flight, the escalation letters,
                the regulator pack and a deadline sheet. You send it. If the
                airline pays, the whole amount is yours. We take no percentage,
                ever.
              </p>
              <p>
                <strong>Coming soon.</strong> Not for sale yet, and this site
                takes no payment.
              </p>
              <a className="btn" href="/claim-pack">
                See what is coming
              </a>
            </div>
          </div>
          <p className="hint">
            The Claim Pack and the Money Guide are coming soon. They are not for
            sale yet, and this site takes no payment.
          </p>
        </div>
      </section>

      <section className="band" id="faq">
        <div className="wrap">
          <h2 className="s">Frequently asked questions.</h2>
          {FAQ.map((item) => (
            <div key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
