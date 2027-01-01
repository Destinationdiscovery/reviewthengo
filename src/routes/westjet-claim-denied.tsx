import { createFileRoute } from "@tanstack/react-router";
import { PAGE_DATES } from "@/lib/page-dates";
import { pageHead } from "@/lib/seo";
import DeniedClaimPage from "@/components/site/DeniedClaimPage";
import toolsCss from "../tools.css?url";
export const Route = createFileRoute("/westjet-claim-denied")({
  head: () => pageHead({ title: "WestJet Denied Your Claim? What To Do Next | ReviewThenGo", description: "WestJet denied your flight claim? Ask for the exact reason and evidence in writing, check the amount and deadline, then complain to the Canadian Transportation Agency after 30 days if it stays unresolved.", path: "/westjet-claim-denied", modified: PAGE_DATES["/westjet-claim-denied"], css: toolsCss, crumbs: [{name:"Home",path:"/"},{name:"WestJet claim denied",path:"/westjet-claim-denied"}] }),
  component: () => <DeniedClaimPage airline="WestJet" pattern="Screenshot the WestJet form and response. Ask whether the label came from weather, crew, maintenance, or a safety finding, and for the evidence behind it." />,
});
