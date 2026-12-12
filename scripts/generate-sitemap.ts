// Writes public/sitemap.xml with the pages that exist now.
// Runs via the predev / prebuild hooks in package.json. No network needed.
// Checker-only site: only the checker pages, the free guide, the Claim Pack
// (coming soon), About, Disclaimer and Privacy. When a page content really
// changes, update its date.

import { writeFileSync, mkdirSync } from "fs";
import { resolve, dirname } from "path";

const SITE = "https://www.reviewthengo.com";
const PAGES: { path: string; lastmod: string }[] = [
  { path: "/", lastmod: "2026-12-12" },
  { path: "/claim-checker", lastmod: "2026-12-12" },
  { path: "/free-guide", lastmod: "2026-12-12" },
  { path: "/claim-pack", lastmod: "2026-12-12" },
  { path: "/about", lastmod: "2026-12-12" },
  { path: "/disclaimer", lastmod: "2026-12-12" },
  { path: "/privacy-policy", lastmod: "2026-12-12" },
  { path: "/refund-vs-compensation", lastmod: "2026-12-12" },
  { path: "/air-canada-compensation", lastmod: "2026-12-12" },
  { path: "/toronto-pearson-compensation", lastmod: "2026-12-12" },
  { path: "/disruption-watch", lastmod: "2026-12-12" },
  { path: "/diy-vs-claims-company", lastmod: "2026-12-12" },
  { path: "/my-flight-was-cancelled", lastmod: "2026-12-12" },
  { path: "/do-i-get-money-back-delayed-flight", lastmod: "2026-12-12" },
  { path: "/porter-flight-compensation", lastmod: "2026-12-12" },
  { path: "/westjet-flight-compensation", lastmod: "2026-12-12" },
  { path: "/christmas-flight-disruption", lastmod: "2026-12-12" },
  { path: "/travel-insurance-help", lastmod: "2026-12-12" },
  { path: "/travel-insurance-not-working", lastmod: "2026-12-12" },
  { path: "/travel-insurance-claim-denied", lastmod: "2026-12-12" },
  { path: "/travel-insurance-claim-documents", lastmod: "2026-12-12" },
  {
    path: "/travel-insurance-pre-existing-condition-denied",
    lastmod: "2026-12-12",
  },
  { path: "/travel-insurance-claim-taking-too-long", lastmod: "2026-12-12" },
  { path: "/missed-flight-travel-insurance", lastmod: "2026-12-12" },
  { path: "/videos", lastmod: "2026-12-12" },
];
const OUT_PATH = resolve("public/sitemap.xml");

const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  PAGES.map(
    (p) =>
      `  <url><loc>${SITE}${p.path}</loc><lastmod>${p.lastmod}</lastmod></url>`,
  ).join("\n") +
  `\n</urlset>\n`;

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, xml);
console.log(`sitemap.xml written (${PAGES.length} pages)`);
