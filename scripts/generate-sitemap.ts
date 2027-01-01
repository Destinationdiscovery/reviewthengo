// Writes public/sitemap.xml with the pages that exist now.
// Runs via the predev / prebuild hooks in package.json. No network needed.
// Order is global and board-first: flight status board, the 54 airport
// pages, checker, plain language delayed and cancelled flight pages,
// guide and claim help, then the Canada airline and airport pages.
// Travel insurance pages dormant Dec 19 2026, excluded until re-added.
// When a page content really changes, update its date in
// src/lib/page-dates.ts, which the page itself also reads. Airport pages are
// read from public/data/board/index.json (the launch airport list the
// daily sweeps maintain) with the newest board date as lastmod, so they
// are included automatically and stay current with every sweep publish.

import { writeFileSync, mkdirSync, readFileSync } from "fs";
import { resolve, dirname } from "path";
import { airportPath, type LaunchAirport } from "../src/lib/airport-pages";
import { PAGE_DATES } from "../src/lib/page-dates";

const SITE = "https://www.reviewthengo.com";

// Newest archived board date: the date of the two board pages and of every
// airport page.
function newestBoardDate(): string {
  try {
    const index = JSON.parse(
      readFileSync(resolve("public/data/board/index.json"), "utf8"),
    ) as { dates?: string[] };
    return index.dates?.[index.dates.length - 1] ?? "2026-12-18";
  } catch {
    return "2026-12-18";
  }
}
const BOARD_DATE = newestBoardDate();

const page = (path: keyof typeof PAGE_DATES) => ({
  path: path as string,
  lastmod: PAGE_DATES[path] as string,
});
const PAGES: { path: string; lastmod: string }[] = [
  page("/"),
  { path: "/flight-status", lastmod: BOARD_DATE },
  { path: "/flights", lastmod: BOARD_DATE },
  page("/claim-checker"),
  page("/my-flight-was-cancelled"),
  page("/do-i-get-money-back-delayed-flight"),
  page("/disruption-watch"),
  page("/free-guide"),
  page("/refund-vs-compensation"),
  page("/diy-vs-claims-company"),
  // Videos page hidden Dec 21 2026, excluded until re-added.
  page("/claim-pack"),
  page("/claim-deadline-calculator"),
  page("/method-and-not-eligible"),
  page("/about"),
  // Canada airline and airport pages. Legitimate Canada search pages,
  // listed after the global board, checker and guide pages.
  page("/canada-flight-delay-compensation"),
  page("/air-canada-compensation"),
  page("/westjet-flight-compensation"),
  page("/porter-flight-compensation"),
  page("/ryanair-flight-compensation"),
  page("/easyjet-flight-compensation"),
  page("/british-airways-flight-compensation"),
  page("/lufthansa-flight-compensation"),
  page("/air-france-flight-compensation"),
  page("/klm-flight-compensation"),
  page("/american-airlines-flight-compensation"),
  page("/delta-flight-compensation"),
  page("/united-flight-compensation"),
  page("/christmas-flight-disruption"),
  page("/airline-strike-flight-cancelled"),
  page("/flight-delayed-3-hours"),
  page("/cancelled-flight-next-steps"),
  page("/toronto-pearson-compensation"),
  page("/disclaimer"),
  page("/privacy-policy"),
  page("/terms-of-sale"),
];
// Airport pages, straight from the board index: same list and same slug
// logic as the routes, lastmod = newest archived board date.
try {
  const index = JSON.parse(
    readFileSync(resolve("public/data/board/index.json"), "utf8"),
  ) as { dates?: string[]; airports?: LaunchAirport[] };
  const airportPages = (index.airports ?? []).map((a) => ({
    path: airportPath(a),
    lastmod: BOARD_DATE,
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
