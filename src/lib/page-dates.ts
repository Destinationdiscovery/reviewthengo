// The date each page's content last really changed, in one place. The page's
// own structured data and the sitemap both read it, so they cannot disagree.
// Change a date only when visitors would notice the change, not for styling
// or tracking edits. The flight board and airport pages are not listed: their
// date is the newest board day. Pure module with no imports, so
// scripts/generate-sitemap.ts can use it.

export const PAGE_DATES = {
  "/": "2026-12-31",
  "/claim-checker": "2026-12-31",
  "/my-flight-was-cancelled": "2026-12-18",
  "/do-i-get-money-back-delayed-flight": "2026-12-18",
  "/disruption-watch": "2026-12-18",
  "/free-guide": "2026-12-21",
  "/refund-vs-compensation": "2026-12-18",
  "/diy-vs-claims-company": "2026-12-18",
  "/claim-pack": "2026-12-31",
  "/claim-deadline-calculator": "2026-12-31",
  "/method-and-not-eligible": "2026-12-31",
  "/about": "2026-12-31",
  "/canada-flight-delay-compensation": "2026-12-22",
  "/air-canada-compensation": "2026-12-31",
  "/westjet-flight-compensation": "2026-12-31",
  "/porter-flight-compensation": "2026-12-31",
  "/ryanair-flight-compensation": "2026-12-21",
  "/easyjet-flight-compensation": "2026-12-21",
  "/british-airways-flight-compensation": "2026-12-21",
  "/lufthansa-flight-compensation": "2026-12-21",
  "/air-france-flight-compensation": "2026-12-21",
  "/klm-flight-compensation": "2026-12-21",
  "/american-airlines-flight-compensation": "2026-12-21",
  "/delta-flight-compensation": "2026-12-21",
  "/united-flight-compensation": "2026-12-21",
  "/christmas-flight-disruption": "2026-12-25",
  "/airline-strike-flight-cancelled": "2026-12-22",
  "/flight-delayed-3-hours": "2026-12-22",
  "/cancelled-flight-next-steps": "2026-12-22",
  "/toronto-pearson-compensation": "2026-12-18",
  "/disclaimer": "2026-12-12",
  "/privacy-policy": "2026-12-31",
  "/terms-of-sale": "2026-12-19",
} as const;
