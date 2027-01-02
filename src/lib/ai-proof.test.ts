import { readFileSync } from "fs";
import { describe, expect, it } from "vitest";
import {
  classifyUserAgent,
  contentCheckedOn,
  ipInCidr,
  ipMatchesPrefixes,
  isLoggablePath,
  parseVendorPrefixes,
  validateAiNote,
  weeklySummary,
  type AiVisit,
} from "@/lib/ai-proof";
import { PAGE_DATES } from "@/lib/page-dates";

describe("ai proof layer: crawler classification", () => {
  it("names known AI crawlers, most specific token first", () => {
    expect(classifyUserAgent("Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.2; +https://openai.com/gptbot")?.name).toBe("GPTBot");
    expect(classifyUserAgent("Mozilla/5.0 (compatible; Claude-SearchBot/1.0)")?.name).toBe("Claude-SearchBot");
    expect(classifyUserAgent("Mozilla/5.0 (compatible; ClaudeBot/1.0; noreply@muse.dev)")?.name).toBe("ClaudeBot");
    expect(classifyUserAgent("Mozilla/5.0 (compatible; PerplexityBot/1.0)")?.name).toBe("PerplexityBot");
    expect(classifyUserAgent("meta-externalagent/1.1")?.vendor).toBe("Meta");
  });

  it("never logs ordinary browsers", () => {
    expect(classifyUserAgent("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15")).toBeNull();
    expect(classifyUserAgent("")).toBeNull();
    expect(classifyUserAgent(null)).toBeNull();
  });

  it("logs content pages only, never the log itself or assets", () => {
    expect(isLoggablePath("/air-canada-compensation")).toBe(true);
    expect(isLoggablePath("/westjet-claim-denied")).toBe(true);
    expect(isLoggablePath("/llms.txt")).toBe(true);
    expect(isLoggablePath("/flights/toronto-pearson-yyz")).toBe(true);
    expect(isLoggablePath("/ai-visitor-log")).toBe(false);
    expect(isLoggablePath("/.well-known/ai-visitor-log.json")).toBe(false);
    expect(isLoggablePath("/api/public/ai-note")).toBe(false);
    expect(isLoggablePath("/og-image.jpg")).toBe(false);
    expect(isLoggablePath("/admin")).toBe(false);
  });

  it("content check date comes from the page dates, rules date as fallback", () => {
    expect(contentCheckedOn("/westjet-claim-denied")).toBe(PAGE_DATES["/westjet-claim-denied"]);
    expect(contentCheckedOn("/llms.txt")).toBe("2027-01-01");
  });
});

describe("ai proof layer: vendor IP ranges", () => {
  it("matches IPv4 and IPv6 prefixes", () => {
    expect(ipInCidr("132.196.86.10", "132.196.86.0/24")).toBe(true);
    expect(ipInCidr("132.196.87.10", "132.196.86.0/24")).toBe(false);
    expect(ipInCidr("2001:4860:4801:10::1", "2001:4860:4801:10::/64")).toBe(true);
    expect(ipInCidr("2001:4860:4801:11::1", "2001:4860:4801:10::/64")).toBe(false);
    expect(ipInCidr("not-an-ip", "132.196.86.0/24")).toBe(false);
    expect(ipInCidr("132.196.86.10", "junk")).toBe(false);
  });

  it("parses vendor prefix feeds and ignores junk", () => {
    const prefixes = parseVendorPrefixes({
      prefixes: [{ ipv4Prefix: "192.0.2.0/24" }, { ipv6Prefix: "2001:db8::/32" }, { other: 1 }],
    });
    expect(prefixes).toEqual(["192.0.2.0/24", "2001:db8::/32"]);
    expect(ipMatchesPrefixes("192.0.2.55", prefixes)).toBe(true);
    expect(parseVendorPrefixes(null)).toEqual([]);
    expect(parseVendorPrefixes({})).toEqual([]);
  });
});

const visit = (overrides: Partial<AiVisit>): AiVisit => ({
  visitedAt: "2027-01-01T12:00:00.000Z",
  path: "/claim-checker",
  crawler: "GPTBot",
  vendor: "OpenAI",
  verification: "verified",
  verificationMethod: "vendor IP range",
  contentCheckedOn: "2026-12-31",
  ...overrides,
});

describe("ai proof layer: weekly summary, real counts only", () => {
  it("empty log is an honest zero", () => {
    const summary = weeklySummary([], new Date("2027-01-01T16:00:00.000Z"));
    expect(summary.total).toBe(0);
    expect(summary.verified).toBe(0);
    expect(summary.byCrawler).toEqual([]);
  });

  it("counts only the last 7 days, split verified and unverified", () => {
    const summary = weeklySummary(
      [
        visit({}),
        visit({ verification: "unverified", verificationMethod: "user agent only" }),
        visit({ crawler: "ClaudeBot", vendor: "Anthropic", verification: "unverified", verificationMethod: "user agent only" }),
        visit({ visitedAt: "2026-12-20T12:00:00.000Z" }),
      ],
      new Date("2027-01-01T16:00:00.000Z"),
    );
    expect(summary.total).toBe(3);
    expect(summary.verified).toBe(1);
    expect(summary.unverified).toBe(2);
    expect(summary.byCrawler[0]).toEqual({ crawler: "GPTBot", total: 2, verified: 1, unverified: 1 });
  });
});

describe("ai proof layer: moderated AI notes", () => {
  const good = { assistant: "Example Assistant", pagePath: "/claim-checker", note: "Cited the Canada amounts with the check date.", website: "" };

  it("accepts a clean note", () => {
    expect(validateAiNote(good).ok).toBe(true);
  });

  it("rejects honeypot, personal data, links and bad paths", () => {
    expect(validateAiNote({ ...good, website: "https://spam.example" }).ok).toBe(false);
    expect(validateAiNote({ ...good, note: "Email me at person@example.com please." }).ok).toBe(false);
    expect(validateAiNote({ ...good, note: "Call 555-123-4567 about this page." }).ok).toBe(false);
    expect(validateAiNote({ ...good, note: "See https://example.com for details here." }).ok).toBe(false);
    expect(validateAiNote({ ...good, pagePath: "/claim-checker?country=ca" }).ok).toBe(false);
    expect(validateAiNote({ ...good, note: "short" }).ok).toBe(false);
    expect(validateAiNote(null).ok).toBe(false);
  });
});

describe("ai proof layer: discovery files", () => {
  it("llms files carry the log, the note endpoint and the denied pages", () => {
    for (const file of ["public/llms.txt", "public/llms-full.txt"]) {
      const text = readFileSync(file, "utf8");
      expect(text).toContain("/ai-visitor-log");
      expect(text).toContain("/.well-known/ai-visitor-log.json");
      expect(text).toContain("POST https://www.reviewthengo.com/api/public/ai-note");
      expect(text).toContain("unpublished until approved");
      for (const page of ["/westjet-claim-denied", "/air-canada-claim-denied", "/flair-claim-denied", "/air-transat-claim-denied", "/bill-c-31-air-passenger-complaints"]) {
        expect(text, `${file} missing ${page}`).toContain(page);
      }
      expect(text.toLowerCase()).not.toContain("estimated");
    }
  });

  it("robots points at the log and the log page is in the sitemap dates", () => {
    const robots = readFileSync("public/robots.txt", "utf8");
    expect(robots).toContain("/ai-visitor-log");
    expect(robots).toContain("/.well-known/ai-visitor-log.json");
    expect(PAGE_DATES["/ai-visitor-log"]).toBe("2027-01-01");
  });

  it("migration stores no IP address or raw user agent", () => {
    const sql = readFileSync("drizzle/migrations/0005_ai_proof_layer.sql", "utf8").toLowerCase();
    expect(sql).toContain("create table if not exists public.ai_visitor_log");
    expect(sql).toContain("create table if not exists public.ai_notes");
    expect(sql).not.toMatch(/\bip_address\b|\buser_agent\b/);
    expect(sql).toContain("enable row level security");
    expect(sql).toContain("revoke all");
  });
});
