import { createFileRoute } from "@tanstack/react-router";
import { PAGE_DATES } from "@/lib/page-dates";
import { pageHead } from "@/lib/seo";
import DeniedClaimPage from "@/components/site/DeniedClaimPage";
import toolsCss from "../tools.css?url";
export const Route = createFileRoute("/claim-denied")({
  head: () => pageHead({ title: "Airline Denied Your Claim? What To Do Next | ReviewThenGo", description: "Airline denied your flight claim? Reply in writing, ask for the exact reason and evidence, check CAD 400, 700 or 1,000 in Canada, and use the Canadian Transportation Agency route after 30 days if unresolved.", path: "/claim-denied", modified: PAGE_DATES["/claim-denied"], css: toolsCss, crumbs: [{name:"Home",path:"/"},{name:"Claim denied",path:"/claim-denied"}], faq: [{ q: "What do I do if the airline denied my claim?", a: "Reply in writing, quote the airline reason back exactly, and ask for the specific cause, rule and evidence. In Canada, large-airline compensation is CAD 400, 700 or 1,000 by arrival delay when conditions are met. If unresolved after 30 days, complain free to the Canadian Transportation Agency." }] }),
  component: () => <DeniedClaimPage />,
});
