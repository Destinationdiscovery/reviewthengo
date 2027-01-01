import { createFileRoute } from "@tanstack/react-router";
import { PAGE_DATES } from "@/lib/page-dates";
import { pageHead } from "@/lib/seo";
import DeniedClaimPage from "@/components/site/DeniedClaimPage";
import toolsCss from "../tools.css?url";
export const Route = createFileRoute("/flair-claim-denied")({
  head: () => pageHead({ title: "Flair Denied Your Claim? What To Do Next | ReviewThenGo", description: "Flair denied your flight claim? Quote their reason back, ask for evidence, check CAD 400, 700 or 1,000, and use the Canadian Transportation Agency route after 30 days if unresolved.", path: "/flair-claim-denied", modified: PAGE_DATES["/flair-claim-denied"], css: toolsCss, crumbs: [{name:"Home",path:"/"},{name:"Flair claim denied",path:"/flair-claim-denied"}] }),
  component: () => <DeniedClaimPage airline="Flair" pattern="Ask Flair to separate crew, maintenance, weather and any safety finding, with evidence for your flight." />,
});
