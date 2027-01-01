import { createFileRoute } from "@tanstack/react-router";
import DeadlineCalculator from "@/components/site/DeadlineCalculator";
import DenialHelp from "@/components/site/DenialHelp";
import { PAGE_DATES } from "@/lib/page-dates";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";
const FAQ = [
  {
    q: "How long do I have to claim flight compensation in Canada?",
    a: "Claim in writing within 1 year of your flight date. The airline then has 30 days to pay or explain in writing. Checked Dec 31, 2026.",
  },
  {
    q: "Airline denied my claim for safety reasons. What next?",
    a: "Ask for the specific cause, category and evidence in writing. Separate refund, care and fixed compensation. If 30 days pass after a written Canada claim, prepare a Canadian Transportation Agency complaint. No payout is promised.",
  },
];
export const Route = createFileRoute("/claim-deadline-calculator")({
  head: () =>
    pageHead({
      title: "Flight Claim Deadline Calculator Canada | ReviewThenGo",
      description:
        "Canada claim by date 1 year after your flight, airline 30 day reply clock, plus Europe UK USA warnings. Free, no account.",
      path: "/claim-deadline-calculator",
      modified: PAGE_DATES["/claim-deadline-calculator"],
      css: toolsCss,
      faq: FAQ,
      crumbs: [
        { name: "Home", path: "/" },
        {
          name: "Claim deadline calculator",
          path: "/claim-deadline-calculator",
        },
      ],
    }),
  component: Page,
});
function Page() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Canada first</p>
        <h1>Flight claim deadline calculator</h1>
        <p className="lede">
          Enter your flight date. Canada shows the actual claim by date and, if
          you already claimed, the airline 30 day reply date.
        </p>
        <DeadlineCalculator />
        <DenialHelp
          airline="The airline"
          source="deadline-calculator"
          pattern="A label alone is not evidence."
        />
        <h2 className="s">Common questions.</h2>
        {FAQ.map((f) => (
          <div className="faq-item" key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
