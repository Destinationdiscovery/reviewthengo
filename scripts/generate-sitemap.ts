// Writes public/sitemap.xml with the pages that exist now.
// Runs via the predev / prebuild hooks in package.json. No network needed.
// Checker-only site: only the checker pages, the free guide, the Claim Pack
// (coming soon), About, Disclaimer and Privacy. When a page content really
// changes, update its date.

import { writeFileSync, mkdirSync } from "fs";
import { resolve, dirname } from "path";

const SITE = "https://www.reviewthengo.com";
const PAGES: { path: string; lastmod: string }[] = [
  { path: "/", lastmod: "2026-12-10" },
  { path: "/flight-claims", lastmod: "2026-12-09" },
  { path: "/claim-checker", lastmod: "2026-12-09" },
  { path: "/flight-cancelled", lastmod: "2026-12-09" },
  { path: "/free-guide", lastmod: "2026-12-10" },
  { path: "/claim-pack", lastmod: "2026-12-10" },
  { path: "/about", lastmod: "2026-12-09" },
  { path: "/disclaimer", lastmod: "2026-12-09" },
  { path: "/privacy-policy", lastmod: "2026-10-02" },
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
