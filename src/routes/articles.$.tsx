import { createFileRoute, notFound, redirect } from "@tanstack/react-router";

// Legacy article URLs: 301 only where the subject matches a current page.
// Every other old article is a real 404. Same list in public/_redirects
// and src/server.ts.
const ARTICLE_REDIRECTS: Record<string, string> = {
  "/articles/flight-cancelled-your-options-by-region": "/cancelled-flight-next-steps",
  "/articles/flight-delayed-food-hotel-costs": "/refund-vs-compensation",
  "/articles/extraordinary-circumstances-explained": "/method-and-not-eligible",
  "/articles/eu261-uk261-appr-which-rules-apply": "/free-guide",
  "/articles/denied-boarding-compensation-by-region": "/free-guide",
};

export const Route = createFileRoute("/articles/$")({
  beforeLoad: ({ location }) => {
    const path = location.pathname.replace(/\/$/, "");
    const target = ARTICLE_REDIRECTS[path];
    if (!target) throw notFound();
    throw redirect({ href: target, statusCode: 301 });
  },
  component: () => null,
});
