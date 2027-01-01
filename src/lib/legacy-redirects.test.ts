/// <reference types="node" />
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { LEGACY_REDIRECTS, legacyRedirectFor } from "./legacy-redirects";

const edgeRules = readFileSync("public/_redirects", "utf8")
  .split("\n")
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith("#"))
  .map((line) => line.split(/\s+/) as [string, string, string]);

describe("legacy redirects", () => {
  it("keeps the edge file and the server list the same", () => {
    const edge = Object.fromEntries(
      edgeRules
        .filter(([from]) => !from.endsWith("/"))
        .map(([from, to]) => [from, to]),
    );
    expect(edge).toEqual(LEGACY_REDIRECTS);
    for (const [from, to, status] of edgeRules) {
      expect(status).toBe("301");
      expect(legacyRedirectFor(from)).toBe(to);
    }
  });

  it("sends each old address to a page in the sitemap, in one step", () => {
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    for (const target of Object.values(LEGACY_REDIRECTS)) {
      expect(sitemap).toContain(`<loc>https://www.reviewthengo.com${target}</loc>`);
      expect(legacyRedirectFor(target)).toBeUndefined();
    }
  });

  it("does not redirect old articles on other subjects", () => {
    for (const slug of [
      "do-canadians-need-etias",
      "etias-what-we-know",
      "uk-eta-for-canadians",
      "ees-at-the-border-what-changed-in-2026",
      "separate-tickets-vs-one-booking",
      "nats-disruption-what-the-caa-said",
      "travel-insurance-claim-denied-complaint-routes",
    ]) {
      expect(legacyRedirectFor(`/articles/${slug}`)).toBeUndefined();
    }
  });

  it("ignores a trailing slash and built-in object names", () => {
    expect(legacyRedirectFor("/corrections/")).toBe("/about");
    expect(legacyRedirectFor("/")).toBeUndefined();
    expect(legacyRedirectFor("constructor")).toBeUndefined();
  });
});
