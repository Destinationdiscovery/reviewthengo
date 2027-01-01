import { createFileRoute } from "@tanstack/react-router";
import { formatRuleDate, NEXT_FULL_REVIEW, RULE_DATES } from "@/lib/rule-dates";
import { PAGE_DATES } from "@/lib/page-dates";
import { pageHead } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/site";
import toolsCss from "../tools.css?url";
export const Route = createFileRoute("/method-and-not-eligible")({
  head: () =>
    pageHead({
      title: "Method, Sources and Not Eligible Examples | ReviewThenGo",
      description:
        "How ReviewThenGo checks flight compensation rules, sources and dates, corrections, and when compensation does not apply.",
      path: "/method-and-not-eligible",
      modified: PAGE_DATES["/method-and-not-eligible"],
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Method and not eligible", path: "/method-and-not-eligible" },
      ],
    }),
  component: Page,
});
function Page() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Trust and method</p>
        <h1>How we check, and when the answer is no</h1>
        <p className="lede">
          Human edited, source dated, no fake reviews, no payout promises.
          General information only, not legal advice. We do not file claims for
          you.
        </p>
        <h2 className="s">Method</h2>
        <ol>
          <li>Official regulator or government text first.</li>
          <li>Airline filing page second, for where to send it.</li>
          <li>
            Board rows are a verified sample, not every flight. Archive Dec 18
            to Dec 31, 2026, 3,199 rows at Dec 31, 2026 check. A missing flight
            does not mean it did not happen.
          </li>
          <li>
            Rules checked {formatRuleDate(RULE_DATES.method)} for this page. Next
            full review {NEXT_FULL_REVIEW}.
          </li>
          <li>
            Corrections go to{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Tell us the
            source and date.
          </li>
        </ol>
        <h2 className="s">Three buckets</h2>
        <p>
          <strong>Refund or rebooking</strong> is getting your ticket money or
          another flight. <strong>Care</strong> is meals, hotel and transport
          while you wait. <strong>Fixed compensation</strong> is separate money
          the rule may set per passenger. A meal voucher is care, not
          compensation.
        </p>
        <h2 className="s">Not eligible examples</h2>
        <ul>
          <li>
            Canada weather cancellation: rebooking or refund may apply, fixed
            compensation usually does not.
          </li>
          <li>
            Canada safety-needed disruption: care and rebooking may apply, fixed
            compensation does not.
          </li>
          <li>
            USA delay alone: no fixed delay payment. Refund rules are separate.
          </li>
          <li>
            Arrived under 3 hours late in Canada, Europe or UK: fixed
            compensation usually does not apply.
          </li>
          <li>
            Told more than 14 days before departure and rerouted within the rule
            times: fixed compensation may not apply.
          </li>
        </ul>
        <p>
          Denied for safety or outside control? Ask for the specific evidence,
          then use the{" "}
          <a href="/claim-deadline-calculator">deadline calculator</a> and{" "}
          <a href="/claim-pack#denial">Denial and Escalation Pack</a> if you
          want the paperwork filled in. The airline decides every claim.
        </p>
      </div>
    </main>
  );
}
