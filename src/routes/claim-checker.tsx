import { createFileRoute } from "@tanstack/react-router";
import { ClaimCheckerPage } from "@/components/site/ClaimCheckerPage";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE =
  "Flight Delay Compensation Checker: Canada, EU, UK, US | ReviewThenGo";
const DESCRIPTION =
  "Flight delayed or cancelled? Check what you may be eligible for under Canada APPR, Europe EU261, UK UK261 or US DOT rules. Free, about 2 minutes, no email, no account.";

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
