// Permanent (301) redirects for retired addresses, in one place.
// Only add an address here when a current page covers the same subject.
// Anything else should stay a real 404: search engines can treat a
// redirect to an unrelated page as a soft 404.
//
// src/server.ts applies this list, and public/_redirects repeats it for
// the edge. legacy-redirects.test.ts fails if the two ever differ.
// Pure module with no imports, so tests and the server can both use it.

export const LEGACY_REDIRECTS: Record<string, string> = {
  "/flight-claims": "/claim-checker",
  "/flight-cancelled": "/claim-checker",
  "/checker": "/claim-checker",
  "/check": "/claim-checker",
  "/corrections": "/about",
  // Retired articles that have a matching page today. The other old
  // articles (ETIAS, UK ETA, border checks, separate tickets, air traffic
  // control, insurance complaints) have none, so they return 404.
  "/articles/flight-cancelled-your-options-by-region":
    "/cancelled-flight-next-steps",
  "/articles/flight-delayed-food-hotel-costs": "/refund-vs-compensation",
  "/articles/extraordinary-circumstances-explained":
    "/method-and-not-eligible",
  "/articles/eu261-uk261-appr-which-rules-apply": "/free-guide",
  "/articles/denied-boarding-compensation-by-region": "/free-guide",
  // Old-style home addresses that crawlers and ad tools still probe.
  "/index.html": "/",
  "/index.htm": "/",
  "/index.php": "/",
};

export function legacyRedirectFor(pathname: string): string | undefined {
  const path = pathname.replace(/\/+$/, "") || "/";
  return Object.hasOwn(LEGACY_REDIRECTS, path)
    ? LEGACY_REDIRECTS[path]
    : undefined;
}
