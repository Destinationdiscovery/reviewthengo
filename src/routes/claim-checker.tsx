import { createFileRoute } from "@tanstack/react-router";
import Checker from "@/components/site/Checker";
import {
  AmountTable,
  ComparisonTable,
  WorkedExamplesTable,
} from "@/components/site/CheckerTables";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "Flight Delayed Compensation Checker: Europe, UK, Canada, USA";
const DESCRIPTION =
  "Flight delayed compensation checker for flights starting in Europe, the UK, Canada and the USA. Only got a meal voucher? Check what the rule may set: EUR 600, GBP 520, CAD 1,000 or up to USD 2,150. Free, about 2 minutes, no email, no account. No payout is promised.";

export const Route = createFileRoute("/claim-checker")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/claim-checker",
      modified: "2026-12-18",
      css: toolsCss,
      application: true,
      faq: [
        { q: "I only got a meal voucher. Is that all I get?", a: "No. A meal voucher is care while you wait, not compensation. Compensation is separate money the rule for your flight may set for the delay itself, per passenger. Depending on where your flight started, the top amounts are EUR 600 in Europe, GBP 520 in the UK, CAD 1,000 in Canada, and up to USD 2,150 in the USA if you were bumped. The airline decides your claim." },
        { q: "How much compensation can I claim for a delayed flight?", a: "It depends where your flight started and how late you arrived. Europe sets EUR 250, 400 or 600 by distance. The UK sets GBP 220, 350 or 520 by distance. Canada sets CAD 400, 700 or 1,000 on a large airline for arrival delays of 3, 6 and 9 hours. The USA sets refunds, and up to USD 2,150 if you were bumped. Any amount shown is only what the rule may allow. The airline decides your claim." },
        { q: "Can I claim compensation for a cancelled flight?", a: "You may be eligible if the airline cancelled your flight and the rule that covers it sets compensation. Under EU261 and UK261, compensation is generally not payable if the airline told you 14 days or more before the cancellation. The checker names the rule, the amount and the deadline for your flight. The airline decides your claim." },
        { q: "Can I claim compensation for denied boarding?", a: "You may be eligible if you were involuntarily denied boarding. Europe and the UK set the same distance amounts for denied boarding as for long delays. Canada sets CAD 900, 1,800 or 2,400. The USA sets 200% or 400% of your one-way fare, up to USD 1,075 or 2,150. The airline decides your claim." },
        { q: "Can I claim compensation for a missed connection?", a: "It depends on the rule that covers your flight and how late you arrived at your final destination. Delay is measured at your final destination, on arrival, not at departure. Run the checker with your final arrival time." },
        { q: "What are extraordinary circumstances?", a: "Some disruptions are outside the airline's control, such as severe weather or a safety issue. Ask the airline to state the specific cause, the category it relies on, and the evidence for it. A general statement is not evidence." },
        { q: "What is the difference between a refund and compensation?", a: "A refund returns the price of the unused part of your ticket when your flight was cancelled or significantly changed and you chose not to travel. Compensation is a separate fixed amount the rule sets for a delay, cancellation or denied boarding. In the USA there is no fixed cash payment for a delay alone, though a bumped seat may set up to USD 2,150. You may be eligible for a refund only." },
      ],
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Claim checker", path: "/claim-checker" },
      ],
    }),
  component: ClaimCheckerPage,
});

export function ClaimCheckerPage() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Free checker and calculator</p>
        <h1>
          Flight delay compensation calculator: check your flight in about 2
          minutes.
        </h1>
        <p className="lede">
          Only got a meal voucher? That is care while you wait, not
          compensation. This checker covers flights starting in Europe, the
          UK, Canada and the USA. Tell us where your flight started, then
          answer only that rule&apos;s questions. We name the rule for you,
          EU261, UK261, APPR or US DOT. Six questions check your flight
          against the rule that covers it. It shows the amount the rule sets per passenger and for your
          party, and your deadline, in the form: based on the information you
          entered, you may be eligible for that amount, with a deadline to
          submit. It does not promise a payout. The airline decides your claim.
          Free, in about 2 minutes. No email, no account, and nothing you type
          into the checker is sent or saved.
        </p>
        <p className="notice">
          We do not file claims for you. This is general information, not legal
          advice. The airline decides your claim. Analytics and ads load on this
          site, as the privacy policy explains, but your checker answers are not
          sent to us or saved. An optional waitlist below your result is
          separate, and only works if you email us yourself. Read the{" "}
          <a href="/disclaimer">disclaimer</a>.
        </p>
      </div>
      <div className="wrap">
        <Checker />
      </div>
      <div className="wrap" style={{ marginTop: 40, marginBottom: 40 }}>
        <h2 className="s">The amounts each rule sets.</h2>
        <p className="sub">
          The amounts each rule sets, per passenger and for a family of 4, when
          the conditions are met. These are not promised payouts. Your checker
          result above names the rule, the amount you may be eligible for, and
          your deadline for your flight.
        </p>
        <AmountTable />
      </div>
      <section className="band">
        <div className="wrap">
          <h2 className="s">Five trips, worked out.</h2>
          <p className="sub">
            Each trip below was run through the checker. Pick one like yours and
            run it yourself.
          </p>
          <WorkedExamplesTable />
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2 className="s">Claim it yourself, or pay a company to do it.</h2>
          <p className="sub">
            A claims company takes a share of your compensation. Claim it
            yourself and you keep the full amount the airline pays.
          </p>
          <ComparisonTable />
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2 className="s">What each rule sets, in plain language.</h2>
          <p className="sub">
            These are the amounts the rules set when the conditions are met.
            Your checker result names the rule, amount, and deadline for your
            flight. The airline decides your claim.
          </p>
          <p className="sub">
Europe sets EUR 250, 400 or 600 by distance, with a
            possible half amount on a flight over 3,500 km when you arrived 3
            to 4 hours late. The UK sets GBP 220, 350 or 520 by distance, with
            the same possible half amount at 3 to 4 hours late over 3,500 km.
            Canada sets CAD 400, 700 or 1,000 on a large airline, and CAD 125,
            250 or 500 on a small airline, for arrival delays of 3, 6 and 9
            hours, when the conditions are met. Canadian denied boarding
            amounts are CAD 900, 1,800 or 2,400. USA: no fixed delay payment,
            refunds only, and denied boarding compensation of 200% or 400% of
            your one-way fare, up to USD 1,075 or 2,150. Amounts checked Dec
            10, 2026. This page updated Dec 18, 2026.
          </p>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2 className="s">Frequently asked questions.</h2>
          <h3>I only got a meal voucher. Is that all I get?</h3>
          <p>
            No. A meal voucher is care while you wait, not compensation.
            Compensation is separate money the rule for your flight may set for
            the delay itself, per passenger. Depending on where your flight
            started, the top amounts are EUR 600 in Europe, GBP 520 in the UK,
            CAD 1,000 in Canada, and up to USD 2,150 in the USA if you were
            bumped. The airline decides your claim.
          </p>
          <h3>How much compensation can I claim for a delayed flight?</h3>
          <p>
            It depends where your flight started and how late you arrived.
            Europe sets EUR 250, 400 or 600 by distance. The UK sets GBP 220,
            350 or 520 by distance. Canada sets CAD 400, 700 or 1,000 on a
            large airline for arrival delays of 3, 6 and 9 hours. The USA sets
            refunds, and up to USD 2,150 if you were bumped. Any amount shown
            is only what the rule may allow. The airline decides your claim.
          </p>
          <h3>Can I claim compensation for a cancelled flight?</h3>
          <p>
            You may be eligible if the airline cancelled your flight and the
            rule that covers it sets compensation. Under EU261 and UK261,
            compensation is generally not payable if the airline told you 14
            days or more before the cancellation. The checker names the rule,
            the amount and the deadline for your flight. The airline decides
            your claim.
          </p>
          <h3>Can I claim compensation for denied boarding?</h3>
          <p>
            You may be eligible if you were involuntarily denied boarding.
            Europe and the UK set the same distance amounts as for long delays.
            Canada sets CAD 900, 1,800 or 2,400. The USA sets 200% or 400% of
            your one-way fare, up to USD 1,075 or 2,150. The airline decides
            your claim.
          </p>
          <h3>Can I claim compensation for a missed connection?</h3>
          <p>
            It depends on the rule that covers your flight and how late you
            arrived at your final destination. Delay is measured at your final
            destination, on arrival, not at departure. Run the checker with your
            final arrival time.
          </p>
          <h3>What are extraordinary circumstances?</h3>
          <p>
            Some disruptions are outside the airline&apos;s control, such as
            severe weather or a safety issue. Ask the airline to state the
            specific cause, the category it relies on, and the evidence for it.
            A general statement is not evidence.
          </p>
          <h3>What is the difference between a refund and compensation?</h3>
          <p>
            A refund returns the price of the unused part of your ticket when
            your flight was cancelled or significantly changed and you chose not
            to travel. Compensation is a separate fixed amount the rule sets for
            a delay, cancellation or denied boarding. In the USA there is no
            fixed cash payment for a delay alone, though a bumped seat may set
            up to USD 2,150. You may be eligible for a refund only. Read the{" "}
            <a href="/refund-vs-compensation">
              refund versus compensation explainer
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
