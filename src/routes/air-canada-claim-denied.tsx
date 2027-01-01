import { createFileRoute } from "@tanstack/react-router";
import { PAGE_DATES } from "@/lib/page-dates";
import { pageHead } from "@/lib/seo";
import DeniedClaimPage from "@/components/site/DeniedClaimPage";
import toolsCss from "../tools.css?url";
export const Route = createFileRoute("/air-canada-claim-denied")({
  head: () => pageHead({ title: "Air Canada Denied Your Claim? What To Do Next | ReviewThenGo", description: "Air Canada denied your flight claim? Quote their reason back, ask for evidence, check CAD 400, 700 or 1,000, and use the Canadian Transportation Agency route after 30 days if unresolved.", path: "/air-canada-claim-denied", modified: PAGE_DATES["/air-canada-claim-denied"], css: toolsCss, crumbs: [{name:"Home",path:"/"},{name:"Air Canada claim denied",path:"/air-canada-claim-denied"}] }),
  component: () => <DeniedClaimPage airline="Air Canada" pattern="Air Canada tool labels can be broad. Ask which flight leg, which timestamp, and whether the cause was crew, maintenance, weather, or a safety finding." extra="If Air Canada offered a voucher or eCoupon instead of money, say in writing whether you accept it. Compensation owed must be offered in monetary form. Do not let a voucher reply close the claim by accident." />,
});
