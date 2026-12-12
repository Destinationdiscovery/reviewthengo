import { createFileRoute } from "@tanstack/react-router";
import Checker from "@/components/site/Checker";
import { pageHead } from "@/lib/seo";
import ExplainerVideo from "@/components/site/ExplainerVideo";
import toolsCss from "../tools.css?url";

const TITLE = "Flight Delay Compensation Checker | Canada, EU, UK, US";
const DESCRIPTION =
  "Flight delayed or cancelled? Check what you may be eligible for under Canada APPR, EU261, UK261 or US DOT. Free, 2 minutes, no email, no account.";

const FAQ = [
  {
    q: "How much compensation can I claim for a delayed flight?",
    a: "It depends on the rule that covers your flight and how late you arrived. Canada APPR sets $400, $700 or $1,000 on a large airline for arrival delays of 3, 6 and 9 hours. EU261 sets 250, 400 or 600 euros by distance. UK261 sets 220, 350 or 520 pounds by distance. Any amount shown is only what the rule may allow. The airline decides your claim.",
  },
  {
    q: "How long do I have to claim flight compensation?",
    a: "It depends on the rule. Canada APPR gives 1 year from your flight date to claim in writing. EU261 has no single EU-wide deadline. The time limit is set by the national law of the country you claim in, often 2 to 6 years. UK261 sets no fixed deadline for writing to the airline, so file as soon as possible.",
  },
  {
    q: "My flight was cancelled. What happens now?",
    a: "In Canada, the airline must rebook you on the next available flight, or refund you if it cannot get you there within the time the rules set. Cash compensation on top depends on why the flight was cancelled. Cancellations within the airline control, like crew or maintenance, may qualify under Canada APPR. Weather and labour disruption usually do not pay cash, but rebooking and refund rights still apply. Run the free checker to see which rule covers your flight.",
  },
  {
    q: "Do I get money back for a delayed flight?",
    a: "Maybe. In Canada, arrival delays of 3 hours or more on a large airline may qualify for $400, $700 or $1,000 per passenger under APPR, depending on how late you arrived and why. In Europe, EU261 sets 250, 400 or 600 euros for arrival delays of 3 hours or more, by distance. The reason for the delay matters as much as the length. The free checker works through both.",
  },
  {
    q: "What if the airline refuses my claim?",
    a: "Quote the airline's reason back to it in its own words and ask for the specific evidence behind that reason. If it offers less than the rule sets, or a voucher instead of money, say so in writing and restate the amount the rule sets. Then follow the escalation steps for your country in the free guide.",
  },
];

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      modified: "2026-12-12",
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
              ReviewThenGo, flight compensation checker, Canada, USA, Europe and
              the UK
            </p>
            <h1>Flight delayed or cancelled? Check your compensation.</h1>
            <p className="lede">
              One checker for every country. Pick your country first below,
              then answer only that rule&apos;s questions. Six questions check
              your flight against the rule that covers it,
              Canada APPR, EU261, UK261 or US DOT, free, in about 2 minutes. No
              email, no account. You may be eligible for up to $1,000.
            </p>
            <p className="lede">
              <strong>We do not file claims for you.</strong> We show you the
              rule, the amount and the deadline, so you can claim it yourself
              with the free guide.
            </p>
            <p className="hint">Free no obligation check below.</p>
            <div className="cta">
              <a className="btn solid" href="#checker">
                Check my flight
              </a>
              <a className="btn" href="/free-guide">
                Read the free guide
              </a>
            </div>
          </div>

          <div className="card boarding-pass" aria-label="Example claim">
            <p className="bp-head">
              <span>BOARDING PASS</span>
              <span>EXAMPLE CLAIM</span>
            </p>
            <p className="bp-route">
              <span>
                <strong>YYZ</strong>
                <br />
                Toronto Pearson
              </span>
              <span aria-hidden="true">---</span>
              <span>
                <strong>LHR</strong>
                <br />
                London Heathrow
              </span>
            </p>
            <p className="hint">
              Airline: Air Canada. Arrived 7 hours 10 minutes late. Rule: Canada
              APPR.
            </p>
            <div className="bp-compare">
              <div>
                <p className="hint">What the airline gave you</p>
                <p>
                  <strong>$25 meal voucher</strong>
                </p>
              </div>
              <div>
                <p className="hint">
                  What the law says you may be eligible for
                </p>
                <p className="bp-amount">$700 per passenger</p>
                <p>Two passengers on one booking: $1,400.</p>
              </div>
            </div>
            <p className="hint">
              General information only, not legal advice. The airline decides
              your claim.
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
            first week of Jan 2027. Sources: APPR (SOR/2019-150), EU Regulation
            261/2004, UK261, US DOT refund and denied boarding rules.
          </p>
        </div>
      </div>

      <div className="wrap">
        <Checker />
      </div>

      <section className="band" id="how-it-works">
        <div className="wrap">
          <h2 className="s">How it works.</h2>
          <div className="tools">
            <div className="tool">
              <h3>1. Check free</h3>
              <p>
                Pick your country first, then answer that rule&apos;s questions
                about your flight, date, what happened, and how late you
                arrived. About 2 minutes, no email, no
                account, and nothing you type is sent or saved.
              </p>
              <a className="btn solid" href="#checker">
                Start the check
              </a>
            </div>
            <div className="tool">
              <h3>2. See the rule, the amount, the deadline</h3>
              <p>
                The checker names the rule that covers your flight, the exact
                amount it sets per passenger, and your claim deadline as a
                calendar date where the rule sets one; for EU261 we show the
                national time limit for the country you claim in, with the
                official source and the day it was last checked.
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
                are owed depends on why the airline cancelled.
              </p>
              <a className="btn" href="/my-flight-was-cancelled">
                What happens now
              </a>
            </div>
            <div className="tool">
              <h3>Do I get money back for a delayed flight?</h3>
              <p>
                Delays of 3 hours or more may qualify in Canada and Europe. See
                the amounts by rule, and what can disqualify a claim.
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
                why December 2025 claims expire this month.
              </p>
              <a className="btn" href="/christmas-flight-disruption">
                Christmas playbook
              </a>
            </div>
          </div>
          <p className="hint">
            Had a delayed or cancelled flight last Christmas? Canada APPR gives
            you 1 year from the flight date to claim in writing, so December
            2025 flights hit their deadline this month.{" "}
            <a href="#checker">Check yours before it expires.</a>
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
            More short videos in the{" "}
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
                the amounts and deadlines by country, and what to do if the
                airline refuses or does not reply. Free, on this site, no email,
                no account.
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
    </main>
  );
}
