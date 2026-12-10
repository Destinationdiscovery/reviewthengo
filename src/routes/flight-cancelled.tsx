import { createFileRoute } from "@tanstack/react-router";
import { ClaimCheckerPage } from "./flight-claims";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE =
  "Flight Cancelled? Check What You May Be Eligible For | ReviewThenGo";
const DESCRIPTION =
  "Flight cancelled? Check what you may be eligible for under Canada APPR, Europe EU261, UK UK261 or US DOT rules. Free, about 2 minutes, no email, no account.";

export const Route = createFileRoute("/flight-cancelled")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/flight-cancelled",
      modified: "2026-12-09",
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Flight cancelled", path: "/flight-cancelled" },
      ],
    }),
  component: ClaimCheckerPage,
});
