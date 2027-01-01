/// <reference types="node" />
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PAGE_DATES } from "./page-dates";

const SITE = "https://www.reviewthengo.com";
const sitemap = new Map<string, string>();
const entries = [
  ...readFileSync("public/sitemap.xml", "utf8").matchAll(
    /<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g,
  ),
];
for (const [, loc, lastmod] of entries) {
  if (loc && lastmod) sitemap.set(loc.replace(SITE, "") || "/", lastmod);
}

const routeFile = (path: string) =>
  `src/routes/${path === "/" ? "index" : path.slice(1)}.tsx`;

describe("page dates and sitemap", () => {
  it("lists each address once", () => {
    expect(sitemap.size).toBe(entries.length);
  });

  // If this fails, run: bunx tsx scripts/generate-sitemap.ts
  it("uses the same date in the sitemap as on the page", () => {
    for (const [path, date] of Object.entries(PAGE_DATES)) {
      expect(sitemap.get(path), path).toBe(date);
      expect(readFileSync(routeFile(path), "utf8"), path).toContain(
        `modified: PAGE_DATES["${path}"]`,
      );
    }
  });

  it("never lists a page that redirects or asks not to be indexed", () => {
    for (const path of Object.keys(PAGE_DATES)) {
      const source = readFileSync(routeFile(path), "utf8");
      expect(source, path).not.toContain("throw redirect(");
      expect(source, path).not.toMatch(/noindex:\s*true/);
    }
  });
});
