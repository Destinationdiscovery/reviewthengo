import { createFileRoute } from "@tanstack/react-router";
import Checker from "@/components/site/Checker";
import {
  AmountTable,
  ComparisonTable,
  WorkedExamplesTable,
} from "@/components/site/CheckerTables";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "Flight Compensation Checker: Canada, EU, UK, US";
const DESCRIPTION =
  "Check your delayed or cancelled flight against Canada APPR, EU261, UK261 or US DOT. Free, about 2 minutes, no email, no account. No signup needed.";

export const Route = createFileRoute("/claim-checker")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/claim-checker",
      modified: "2026-12-09",
      css: toolsCss,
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
        <p className="eyebrow">Free checker</p>
        <h1>Check your flight in about 2 minutes.</h1>
        <p className="lede">
          Six questions check your flight against the rule that covers it,
          Canada APPR, EU261, UK261 or US DOT. Free, in about 2 minutes. No
          email, no account, and nothing you type is sent or saved.
        </p>
        <p className="notice">
          We do not file claims for you. This is general information, not legal
          advice. The airline decides your claim. Read the{" "}
          <a href="/disclaimer">disclaimer</a>.
        </p>
      </div>
      <div className="wrap" style={{ marginBottom: 40 }}>
        <h2 className="s">How much the rules pay.</h2>
        <p className="sub">
          The amounts each rule sets, per passenger and for a family of 4.
          These are the amounts the rules set when the conditions are met.
          Your checker result names the rule, amount, and deadline for your
          flight.
        </p>
        <AmountTable />
      </div>
      <div className="wrap">
        <Checker />
      </div>
      <section className="band">
        <div className="wrap">
          <h2 className="s">Five trips, worked out.</h2>
          <p className="sub">
            Each trip below was run through the checker. Pick one like yours
            and run it yourself.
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
          <h2 className="s">What the rules pay.</h2>
          <p className="sub">
            These are the amounts the rules set when the conditions are met.
            Your checker result names the rule, amount, and deadline for your
            flight. The airline decides your claim.
          </p>
          <p className="sub">
            Canada APPR: $400, $700 or $1,000 on a large airline, $125, $250 or
            $500 on a small airline, for arrival delays of 3, 6 and 9 hours.
            Denied boarding pays $900, $1,800 or $2,400. Europe EU261: 250, 400
            or 600 euros by distance. UK UK261: 220, 350 or 520 pounds by
            distance. USA: no fixed delay payment, refunds only, and denied
            boarding compensation of 200% or 400% of your one-way fare, up to
            $1,075 or $2,150. Checked 9 Dec 2026.
          </p>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2 className="s">Frequently asked questions.</h2>
          <h3>How much compensation can I claim for a delayed flight?</h3>
          <p>
            It depends on the rule that covers your flight and how late you
            arrived. Canada APPR sets $400, $700 or $1,000 on a large airline
            for arrival delays of 3, 6 and 9 hours. EU261 sets 250, 400 or 600
            euros by distance. UK261 sets 220, 350 or 520 pounds by distance.
            Any amount shown is only what the rule may allow. The airline
            decides your claim.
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
            Canada APPR sets $900, $1,800 or $2,400 for denied boarding. US DOT
            sets 200% or 400% of your one-way fare, up to $1,075 or $2,150. The
            airline decides your claim.
          </p>
          <h3>Can I claim compensation for a missed connection?</h3>
          <p>
            It depends on the rule that covers your flight and how late you
            arrived at your final destination. Delay is measured at your final
            destination, on arrival, not at departure. Run the checker with
            your final arrival time.
          </p>
          <h3>What are extraordinary circumstances?</h3>
          <p>
            Some disruptions are outside the airline&apos;s control, such as
            severe weather or a safety issue. Ask the airline to state the
            specific cause, the category it relies on, and the evidence for it.
            A general statement is not evidence.
          </p>
          <h3>
            What is the difference between a refund and compensation?
          </h3>
          <p>
            A refund returns the price of the unused part of your ticket when
            your flight was cancelled or significantly changed and you chose not
            to travel. Compensation is a separate fixed amount the rule sets
            for a delay, cancellation or denied boarding. In the USA there is
            no fixed cash payment for a delay alone. You may be eligible for a
            refund only. Read the <a href="/refund-vs-compensation">refund
            versus compensation explainer</a>.
          </p>
        </div>
      </section>
    </main>
  );
}
