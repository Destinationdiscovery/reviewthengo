// Writes public/sitemap.xml with the pages that exist now.
// Runs via the predev / prebuild hooks in package.json. No network needed.
// Order is global and board-first: flight status board, the 54 airport
// pages, checker, plain language delayed and cancelled flight pages,
// guide and claim help, then the Canada airline and airport pages.
// Travel insurance pages dormant Dec 19 2026, excluded until re-added.
// When a page content really changes, update its date. Airport pages are
// read from public/data/board/index.json (the launch airport list the
// daily sweeps maintain) with the newest board date as lastmod, so they
// are included automatically and stay current with every sweep publish.

import { writeFileSync, mkdirSync, readFileSync } from "fs";
import { resolve, dirname } from "path";
import { airportPath, type LaunchAirport } from "../src/lib/airport-pages";

const SITE = "https://www.reviewthengo.com";
const PAGES: { path: string; lastmod: string }[] = [
  { path: "/", lastmod: "2026-12-31" },
  { path: "/flight-status", lastmod: "2026-12-30" },
  { path: "/flights", lastmod: "2026-12-18" },
  { path: "/claim-checker", lastmod: "2026-12-31" },
  { path: "/my-flight-was-cancelled", lastmod: "2026-12-18" },
  { path: "/do-i-get-money-back-delayed-flight", lastmod: "2026-12-18" },
  { path: "/disruption-watch", lastmod: "2026-12-18" },
  { path: "/free-guide", lastmod: "2026-12-21" },
  { path: "/refund-vs-compensation", lastmod: "2026-12-18" },
  { path: "/diy-vs-claims-company", lastmod: "2026-12-18" },
  // Videos page hidden Dec 21 2026, excluded until re-added.
  { path: "/claim-pack", lastmod: "2026-12-31" },
  { path: "/claim-deadline-calculator", lastmod: "2026-12-31" },
  { path: "/method-and-not-eligible", lastmod: "2026-12-31" },
  { path: "/about", lastmod: "2026-12-31" },
  // Canada airline and airport pages. Legitimate Canada search pages,
  // listed after the global board, checker and guide pages.
  { path: "/canada-flight-delay-compensation", lastmod: "2026-12-22" },
  { path: "/air-canada-compensation", lastmod: "2026-12-31" },
  { path: "/westjet-flight-compensation", lastmod: "2026-12-31" },
  { path: "/porter-flight-compensation", lastmod: "2026-12-31" },
  { path: "/ryanair-flight-compensation", lastmod: "2026-12-21" },
  { path: "/easyjet-flight-compensation", lastmod: "2026-12-21" },
  { path: "/british-airways-flight-compensation", lastmod: "2026-12-21" },
  { path: "/lufthansa-flight-compensation", lastmod: "2026-12-21" },
  { path: "/air-france-flight-compensation", lastmod: "2026-12-21" },
  { path: "/klm-flight-compensation", lastmod: "2026-12-21" },
  { path: "/american-airlines-flight-compensation", lastmod: "2026-12-21" },
  { path: "/delta-flight-compensation", lastmod: "2026-12-21" },
  { path: "/united-flight-compensation", lastmod: "2026-12-21" },
  { path: "/christmas-flight-disruption", lastmod: "2026-12-25" },
  { path: "/airline-strike-flight-cancelled", lastmod: "2026-12-22" },
  { path: "/flight-delayed-3-hours", lastmod: "2026-12-22" },
  { path: "/cancelled-flight-next-steps", lastmod: "2026-12-22" },
  { path: "/toronto-pearson-compensation", lastmod: "2026-12-18" },
  { path: "/disclaimer", lastmod: "2026-12-12" },
  { path: "/privacy-policy", lastmod: "2026-12-12" },
  { path: "/terms-of-sale", lastmod: "2026-12-19" },
];
// Airport pages, straight from the board index: same list and same slug
// logic as the routes, lastmod = newest archived board date.
try {
  const index = JSON.parse(
    readFileSync(resolve("public/data/board/index.json"), "utf8"),
  ) as { dates?: string[]; airports?: LaunchAirport[] };
  const lastmod = index.dates?.[index.dates.length - 1] ?? "2026-12-18";
  const airportPages = (index.airports ?? []).map((a) => ({
    path: airportPath(a),
    lastmod,
  }));
  const at = PAGES.findIndex((p) => p.path === "/claim-checker");
  PAGES.splice(at < 0 ? PAGES.length : at, 0, ...airportPages);
  console.log(`sitemap: ${airportPages.length} airport pages included`);
} catch (error) {
  console.warn(
    `sitemap: WARNING airport pages NOT included, board index unreadable: ${error}`,
  );
}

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
