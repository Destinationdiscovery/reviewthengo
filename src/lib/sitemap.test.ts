import { readFileSync, readdirSync } from "fs";
import { describe, expect, it } from "vitest";
import { PAGE_DATES } from "@/lib/page-dates";

describe("sitemap", () => {
  it("no sitemap address redirects or is noindex", () => {
    const redirects = readFileSync("public/_redirects", "utf8")
      .split("\n")
      .map((line) => line.trim().split(/\s+/)[0])
      .filter((p) => p && p.startsWith("/"));
    const noindexPaths = new Set<string>();
    for (const file of readdirSync("src/routes")) {
      if (!file.endsWith(".tsx")) continue;
      const text = readFileSync(`src/routes/${file}`, "utf8");
      if (/noindex:\s*true/.test(text)) {
        const path = text.match(/path:\s*"([^"]+)"/)?.[1];
        if (path) noindexPaths.add(path);
      }
    }
    for (const path of Object.keys(PAGE_DATES)) {
      expect(redirects, `${path} redirects`).not.toContain(path);
      expect(noindexPaths.has(path), `${path} is noindex`).toBe(false);
    }
  });
});
