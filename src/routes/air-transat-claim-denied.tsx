import { createFileRoute } from "@tanstack/react-router";
import { PAGE_DATES } from "@/lib/page-dates";
import { pageHead } from "@/lib/seo";
import DeniedClaimPage from "@/components/site/DeniedClaimPage";
import toolsCss from "../tools.css?url";
export const Route = createFileRoute("/air-transat-claim-denied")({
  head: () => pageHead({ title: "Air Transat Denied Your Claim? What To Do Next | ReviewThenGo", description: "Air Transat denied your flight claim? Quote their reason back, ask for evidence, check CAD 400, 700 or 1,000, and use the Canadian Transportation Agency route after 30 days if unresolved.", path: "/air-transat-claim-denied", modified: PAGE_DATES["/air-transat-claim-denied"], css: toolsCss, crumbs: [{name:"Home",path:"/"},{name:"Air Transat claim denied",path:"/air-transat-claim-denied"}] }),
  component: () => <DeniedClaimPage airline="Air Transat" pattern="Ask Air Transat to separate crew, maintenance, weather and any safety finding, with evidence for your flight." />,
});
