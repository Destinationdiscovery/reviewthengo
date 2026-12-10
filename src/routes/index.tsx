import { createFileRoute } from "@tanstack/react-router";
import Checker, { CountryCards } from "@/components/site/Checker";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE =
  "Flight Delayed or Cancelled? Check Your Compensation by Country | ReviewThenGo";
const DESCRIPTION =
  "Flight delayed or cancelled? Check what you may be eligible for by country, Canada APPR, Europe EU261, UK UK261 and USA US DOT. Free check in about 2 minutes, no email, no account.";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      modified: "2026-12-09",
      css: toolsCss,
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
            <h1>
              Find out how you can get{" "}
              <span className="amount-highlight">up to $1,000</span> for your
              delayed or cancelled flights.
            </h1>
            <p className="lede">
              Pick your country&apos;s checker below, or start here. Six
              questions check your flight against the rule that covers it,
              Canada APPR, EU261, UK261 or US DOT, free, in about 2 minutes. No
              email, no account.
            </p>
            <p className="lede">
              <strong>We do not file claims for you.</strong> We show you the
              rule, the amount and the deadline, so you can claim it yourself or
              use a Claim Pack.
            </p>
            <p className="hint">Free no obligation check below.</p>
            <div className="cta">
              <a className="btn solid" href="#checker">
                Check my flight
              </a>
              <a className="btn" href="/claim-pack">
                See the Claim Pack, $29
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
            <strong>Rules last checked 9 Dec 2026.</strong> Next full review:
            first week of Jan 2027. Sources: APPR (SOR/2019-150), EU Regulation
            261/2004, UK261, US DOT refund and denied boarding rules.
          </p>
        </div>
      </div>

      <div className="wrap">
        <Checker />
      </div>

      <CountryCards />

      <section className="band" id="how-it-works">
        <div className="wrap">
          <h2 className="s">How it works.</h2>
          <div className="tools">
            <div className="tool">
              <h3>1. Check free</h3>
              <p>
                Answer six questions about your flight, route, date, what
                happened, how late you arrived. About 2 minutes, no email, no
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
                calendar date, with the official source and the day it was last
                checked.
              </p>
            </div>
            <div className="tool">
              <h3>3. Claim it yourself</h3>
              <p>
                File with the airline using the free steps in your result, or
                use a Claim Pack for a letter written for your exact flight.
                Either way the compensation is yours, we take no percentage,
                ever.
              </p>
              <a className="btn solid" href="/claim-pack">
                See the Claim Pack
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="band" id="claim-it">
        <div className="wrap">
          <h2 className="s">
            Checked your flight? Here&apos;s how you claim it.
          </h2>
          <p className="sub">
            Done-for-you claims services typically keep around 35% of your
            payout because they do the chasing for you. We charge a flat price
            because you do it yourself. If you will do 20 minutes of work, you
            keep the rest.
          </p>
          <p className="sub">
            No percentage, no success fee, ever. You pay the flat price once and
            keep everything the airline pays you.
          </p>
          <div className="tools pair">
            <div className="tool">
              <span className="chip ok">The guide</span>
              <h3>Was Your Flight Delayed? The Money Guide, $9</h3>
              <p>
                One PDF plus a web version. How to check any past flight, which
                rule applies, the amounts and deadlines with worked calendar
                dates, the filing steps, and what the airline will say. It tells
                you what to file, the Claim Pack writes it for your flight.
              </p>
              <p>
                <strong>$9 CAD, one time.</strong> Credited in full toward the
                Claim Pack for 30 days, so the pack is $20, not $29.
              </p>
              <a className="btn" href="/claim-pack">
                Get the guide, $9
              </a>
            </div>
            <div className="tool">
              <span className="chip ok">The pack</span>
              <h3>The Claim Pack, $29</h3>
              <p>
                You answer 8 to 10 questions about your flight. You get a
                personalised letter, the escalation letters, the regulator pack
                and a deadline sheet. You send it. If the airline pays, the
                whole amount is yours. We take no percentage, ever.
              </p>
              <p>
                <strong>$29 CAD, one time.</strong> Launch price $19 for the
                first 100 buyers. One flight, up to 4 passengers on the same
                booking.
              </p>
              <a className="btn solid" href="/claim-pack">
                See the Claim Pack, $29
              </a>
            </div>
          </div>
          <p className="hint">
            The Claim Pack and the Money Guide are not for sale yet. The
            checkout on this site is a preview only, it takes no payment.
          </p>
        </div>
      </section>
    </main>
  );
}
