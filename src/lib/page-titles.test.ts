/// <reference types="node" />
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PAGE_DATES } from "./page-dates";

// Reads the title and description of each page in the sitemap from its route
// file: a TITLE / DESCRIPTION constant, or the text given to pageHead().
function headText(path: string, name: "title" | "description"): string {
  const read = (file: string) => readFileSync(file, "utf8");
  const constant = (source: string, id: string) =>
    source.match(new RegExp(`const ${id}\\s*=\\s*"([^"]+)"`))?.[1];
  const source = read(
    `src/routes/${path === "/" ? "index" : path.slice(1)}.tsx`,
  );
  const id = name.toUpperCase();
  return (
    constant(source, id) ??
    source.match(new RegExp(`\\b${name}:\\s*"([^"]+)"`))?.[1] ??
    (source.includes(`SITE_${id}`)
      ? constant(read("src/lib/seo.ts"), `SITE_${id}`)
      : undefined) ??
    ""
  );
}

describe("page titles and descriptions", () => {
  const paths = [...Object.keys(PAGE_DATES), "/flight-status"];

  for (const name of ["title", "description"] as const) {
    it(`gives every page its own ${name}`, () => {
      const seen = new Map<string, string>();
      for (const path of paths) {
        const text = headText(path, name);
        expect(text.length, `${path} ${name}`).toBeGreaterThan(10);
        expect(seen.get(text), `${path} repeats this ${name}`).toBeUndefined();
        seen.set(text, path);
      }
    });
  }
});
