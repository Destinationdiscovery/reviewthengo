import { createFileRoute } from "@tanstack/react-router";
import { PAGE_DATES } from "@/lib/page-dates";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";
export const Route = createFileRoute("/bill-c-31-air-passenger-complaints")({
  head: () => pageHead({ title: "Bill C-31 And Air Passenger Complaints Explained | ReviewThenGo", description: "Bill C-31 became law Dec 16 2026. What changed now, what waits for a cabinet order, and where to file a Canada air passenger complaint today.", path: "/bill-c-31-air-passenger-complaints", modified: PAGE_DATES["/bill-c-31-air-passenger-complaints"], css: toolsCss, crumbs: [{name:"Home",path:"/"},{name:"Bill C-31 complaints",path:"/bill-c-31-air-passenger-complaints"}] }),
  component: Page,
});
function Page() {
  return <main><div className="wrap toolhead">
    <p className="eyebrow">Canada complaints</p>
    <h1>Bill C-31 and air passenger complaints explained</h1>
    <p className="lede">Bill C-31, Budget 2025 Implementation Act No. 2, received Royal Assent Dec 16, 2026. For a passenger filing today, the route is still: write to the airline first, wait 30 days, then complain to the Canadian Transportation Agency if unresolved. Compensation amounts did not rise.</p>
    <h2 className="s">In force now</h2>
    <ul><li>Stronger penalties up to CAD 1,000,000 for a company breaking passenger rules.</li><li>No Agency complaint if a court is dealing with the same failure or has given a final decision.</li><li>Mandatory confidentiality removed.</li></ul>
    <h2 className="s">Waiting for cabinet order</h2>
    <p>No date was set in sources checked Jan 1, 2027 for moving new complaints from the Agency to the Minister of Transport, private adjudicators airlines sign up, or contractor handling of waiting complaints.</p>
    <h2 className="s">What to do today</h2>
    <ol><li>Claim in writing with the airline within 1 year.</li><li>Give the airline 30 days to pay or explain.</li><li>If unresolved, complain free to the Canadian Transportation Agency.</li><li>Pick one route. Starting court over the same claim can close the Agency route.</li></ol>
    <p>Denied? <a href="/westjet-claim-denied">WestJet claim denied</a> · <a href="/air-canada-claim-denied">Air Canada claim denied</a>. Read <a href="/canada-flight-delay-compensation">Canada compensation</a> and the <a href="/free-guide#ca">free guide</a>, or <a href="/claim-checker">check your flight free</a>.</p>
    <p className="hint">Sources checked Jan 1, 2027: <a href="https://www.canada.ca/en/department-finance/news/2026/12/second-piece-of-legislation-passes-to-implement-budget-2025-canada-strong.html">Department of Finance Canada, Dec 16, 2026 Royal Assent notice</a>; <a href="https://protection-passager-passenger.otc-cta.gc.ca/en/when-an-issue-happens/flight-delays-and-cancellations">Canadian Transportation Agency</a>. General information only, not legal advice. No payout promised.</p>
  </div></main>;
}
