import { createFileRoute } from "@tanstack/react-router";
import Checker from "@/components/site/Checker";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE =
  "Flight Delay Compensation Checker: Canada, EU, UK, US | ReviewThenGo";
const DESCRIPTION =
  "Flight delayed or cancelled? Check what you may be eligible for under Canada APPR, Europe EU261, UK UK261 or US DOT rules. Free, about 2 minutes, no email, no account.";

export const Route = createFileRoute("/flight-claims")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/flight-claims",
      modified: "2026-12-09",
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Flight claim checker", path: "/flight-claims" },
      ],
    }),
  component: ClaimCheckerPage,
});

export function ClaimCheckerPage() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Free checker</p>
        <h1>
          Flight delayed or cancelled? Check your compensation by country.
        </h1>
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
      <div className="wrap">
        <Checker />
      </div>
      <section className="band">
        <div className="wrap">
          <h2 className="s">What the rules pay.</h2>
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
    </main>
  );
}
