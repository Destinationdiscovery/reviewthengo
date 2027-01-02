// AI Proof Layer: public AI visitor log for ReviewThenGo.
//
// Honesty rules, enforced here and in ai-proof.server.ts:
// - A visit is logged only when the user agent names a known AI or
//   search crawler. Ordinary browsers are never logged.
// - "verified" means the request address matched the vendor's own
//   published IP ranges, or reverse DNS resolved to the vendor's
//   documented domain and forward-confirmed. Anything else is
//   "unverified": the user agent claimed the name, nothing more.
// - IP addresses are used transiently for that check and are never
//   stored or shown. The log holds page, date, crawler name,
//   verification result and the content check date only.
// - Counts are real rows from the log table. No data yet means an
//   empty log, stated plainly. Nothing is padded or rounded up.

import { PAGE_DATES } from "@/lib/page-dates";
import { RULES_LAST_CHECKED_ISO } from "@/lib/rule-dates";

export type AiCrawler = {
  /** Exact token matched in the user agent string. */
  token: string;
  /** Public display name. */
  name: string;
  vendor: string;
  /** Vendor-published IP range feed (prefixes JSON), when one exists. */
  ipFeed?: string;
  /** Documented reverse-DNS suffixes, when the vendor publishes them. */
  rdnsSuffixes?: string[];
};

// Order matters: longer, more specific tokens first so that, for
// example, Claude-SearchBot is not read as ClaudeBot.
export const AI_CRAWLERS: AiCrawler[] = [
  { token: "OAI-SearchBot", name: "OAI-SearchBot", vendor: "OpenAI", ipFeed: "https://openai.com/searchbot.json" },
  { token: "ChatGPT-User", name: "ChatGPT-User", vendor: "OpenAI", ipFeed: "https://openai.com/chatgpt-user.json" },
  { token: "GPTBot", name: "GPTBot", vendor: "OpenAI", ipFeed: "https://openai.com/gptbot.json" },
  { token: "Claude-SearchBot", name: "Claude-SearchBot", vendor: "Anthropic" },
  { token: "Claude-User", name: "Claude-User", vendor: "Anthropic" },
  { token: "ClaudeBot", name: "ClaudeBot", vendor: "Anthropic" },
  { token: "Perplexity-User", name: "Perplexity-User", vendor: "Perplexity", ipFeed: "https://www.perplexity.ai/perplexity-user.json" },
  { token: "PerplexityBot", name: "PerplexityBot", vendor: "Perplexity", ipFeed: "https://www.perplexity.ai/perplexitybot.json" },
  { token: "GoogleOther", name: "GoogleOther", vendor: "Google", ipFeed: "https://developers.google.com/static/crawling/ipranges/special-crawlers.json", rdnsSuffixes: [".googlebot.com", ".google.com"] },
  { token: "Googlebot", name: "Googlebot", vendor: "Google", ipFeed: "https://developers.google.com/static/crawling/ipranges/common-crawlers.json", rdnsSuffixes: [".googlebot.com", ".google.com"] },
  { token: "Bingbot", name: "Bingbot", vendor: "Microsoft", ipFeed: "https://www.bing.com/toolbox/bingbot.json", rdnsSuffixes: [".search.msn.com"] },
  { token: "Applebot-Extended", name: "Applebot-Extended", vendor: "Apple", ipFeed: "https://search.developer.apple.com/applebot.json", rdnsSuffixes: [".applebot.apple.com"] },
  { token: "Applebot", name: "Applebot", vendor: "Apple", ipFeed: "https://search.developer.apple.com/applebot.json", rdnsSuffixes: [".applebot.apple.com"] },
  { token: "meta-externalfetcher", name: "meta-externalfetcher", vendor: "Meta", rdnsSuffixes: [".facebook.com", ".fbinfra.net"] },
  { token: "meta-externalagent", name: "meta-externalagent", vendor: "Meta", rdnsSuffixes: [".facebook.com", ".fbinfra.net"] },
  { token: "Amazonbot", name: "Amazonbot", vendor: "Amazon" },
  { token: "CCBot", name: "CCBot", vendor: "Common Crawl" },
  { token: "DuckAssistBot", name: "DuckAssistBot", vendor: "DuckDuckGo" },
  { token: "YouBot", name: "YouBot", vendor: "You.com" },
  { token: "MistralAI-User", name: "MistralAI-User", vendor: "Mistral AI" },
  { token: "Bytespider", name: "Bytespider", vendor: "ByteDance" },
  { token: "cohere-ai", name: "cohere-ai", vendor: "Cohere" },
  { token: "AI2Bot", name: "AI2Bot", vendor: "Allen Institute for AI" },
  { token: "Diffbot", name: "Diffbot", vendor: "Diffbot" },
];

export function classifyUserAgent(userAgent: string | null | undefined): AiCrawler | null {
  if (!userAgent) return null;
  const ua = userAgent.toLowerCase();
  for (const crawler of AI_CRAWLERS) {
    if (ua.includes(crawler.token.toLowerCase())) return crawler;
  }
  return null;
}

// Pages whose crawler visits are logged. The log page and its JSON
// are excluded so reading the log never inflates the log. Static
// assets, API routes and checker query strings are never logged.
const LOGGED_FILES = new Set(["/llms.txt", "/llms-full.txt", "/robots.txt", "/sitemap.xml"]);

export function isLoggablePath(pathname: string): boolean {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  if (LOGGED_FILES.has(path)) return true;
  if (path === "/ai-visitor-log") return false;
  if (path in PAGE_DATES) return true;
  if (/^\/flights\/[a-z0-9-]+$/.test(path)) return true;
  if (/^\/disruptions\/[a-z0-9-]+$/.test(path)) return true;
  return false;
}

/** The date the content on a page was last checked, for citations. */
export function contentCheckedOn(pathname: string): string {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  return PAGE_DATES[path] ?? RULES_LAST_CHECKED_ISO;
}

// --- IP range matching (vendor published prefixes) ---

function ipv4ToInt(ip: string): number | null {
  const parts = ip.split(".");
  if (parts.length !== 4) return null;
  let value = 0;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    const octet = Number(part);
    if (octet > 255) return null;
    value = value * 256 + octet;
  }
  return value;
}

function ipv6ToBigInt(ip: string): bigint | null {
  let address = ip.toLowerCase();
  // IPv4-mapped tail, for example ::ffff:192.0.2.1
  const mapped = address.match(/^(.*:)(\d+\.\d+\.\d+\.\d+)$/);
  if (mapped) {
    const v4 = ipv4ToInt(mapped[2] ?? "");
    if (v4 === null) return null;
    const hi = Math.floor(v4 / 65536).toString(16);
    const lo = (v4 % 65536).toString(16);
    address = `${mapped[1]}${hi}:${lo}`;
  }
  const halves = address.split("::");
  if (halves.length > 2) return null;
  const left = halves[0] ? halves[0].split(":") : [];
  const right = halves.length === 2 && halves[1] ? halves[1].split(":") : [];
  if (halves.length === 1 && left.length !== 8) return null;
  if (left.length + right.length > 8) return null;
  const groups = [...left, ...Array(8 - left.length - right.length).fill("0"), ...right];
  let value = 0n;
  for (const group of groups) {
    if (!/^[0-9a-f]{1,4}$/.test(group)) return null;
    value = value * 65536n + BigInt(parseInt(group, 16));
  }
  return value;
}

export function ipInCidr(ip: string, cidr: string): boolean {
  const [network, bitsText] = cidr.split("/");
  if (!network || bitsText === undefined) return false;
  const bits = Number(bitsText);
  if (!Number.isInteger(bits) || bits < 0) return false;
  if (ip.includes(":") || network.includes(":")) {
    if (bits > 128) return false;
    const ipValue = ipv6ToBigInt(ip);
    const networkValue = ipv6ToBigInt(network);
    if (ipValue === null || networkValue === null) return false;
    if (bits === 0) return true;
    const shift = BigInt(128 - bits);
    return ipValue >> shift === networkValue >> shift;
  }
  if (bits > 32) return false;
  const ipValue = ipv4ToInt(ip);
  const networkValue = ipv4ToInt(network);
  if (ipValue === null || networkValue === null) return false;
  if (bits === 0) return true;
  const divisor = 2 ** (32 - bits);
  return Math.floor(ipValue / divisor) === Math.floor(networkValue / divisor);
}

export function parseVendorPrefixes(payload: unknown): string[] {
  if (!payload || typeof payload !== "object") return [];
  const prefixes = (payload as { prefixes?: unknown }).prefixes;
  if (!Array.isArray(prefixes)) return [];
  const out: string[] = [];
  for (const entry of prefixes) {
    if (!entry || typeof entry !== "object") continue;
    const record = entry as Record<string, unknown>;
    if (typeof record.ipv4Prefix === "string") out.push(record.ipv4Prefix);
    if (typeof record.ipv6Prefix === "string") out.push(record.ipv6Prefix);
  }
  return out;
}

export function ipMatchesPrefixes(ip: string, prefixes: string[]): boolean {
  return prefixes.some((prefix) => ipInCidr(ip, prefix));
}

// --- Log rows and weekly summary (real counts only) ---

export type AiVisit = {
  visitedAt: string;
  path: string;
  crawler: string;
  vendor: string;
  verification: "verified" | "unverified";
  verificationMethod: string;
  contentCheckedOn: string;
};

export type AiNote = {
  submittedAt: string;
  assistant: string;
  pagePath: string;
  note: string;
};

export type WeeklySummary = {
  windowStart: string;
  windowEnd: string;
  total: number;
  verified: number;
  unverified: number;
  byCrawler: { crawler: string; total: number; verified: number; unverified: number }[];
};

export function weeklySummary(visits: AiVisit[], now: Date): WeeklySummary {
  const windowEnd = now.toISOString();
  const windowStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const inWindow = visits.filter((v) => v.visitedAt >= windowStart && v.visitedAt <= windowEnd);
  const byCrawler = new Map<string, { crawler: string; total: number; verified: number; unverified: number }>();
  let verified = 0;
  for (const visit of inWindow) {
    if (visit.verification === "verified") verified += 1;
    const row = byCrawler.get(visit.crawler) ?? { crawler: visit.crawler, total: 0, verified: 0, unverified: 0 };
    row.total += 1;
    if (visit.verification === "verified") row.verified += 1;
    else row.unverified += 1;
    byCrawler.set(visit.crawler, row);
  }
  return {
    windowStart,
    windowEnd,
    total: inWindow.length,
    verified,
    unverified: inWindow.length - verified,
    byCrawler: [...byCrawler.values()].sort((a, b) => b.total - a.total || a.crawler.localeCompare(b.crawler)),
  };
}

// --- Moderated AI notes: validation, no personal data ---

export type AiNoteInput = {
  assistant: string;
  pagePath: string;
  note: string;
  /** Honeypot. Real submitters leave this empty. */
  website?: string;
};

const EMAIL_PATTERN = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const PHONE_PATTERN = /(?:\+?\d[\s().-]*){9,}\d/;
const BOOKING_CODE_PATTERN = /\b(?:booking|confirmation|reservation)\s*(?:code|number|ref(?:erence)?)?\s*[:#]?\s*[A-Z0-9]{5,}\b/i;

export function validateAiNote(input: unknown): { ok: true; value: AiNoteInput } | { ok: false; error: string } {
  if (!input || typeof input !== "object") return { ok: false, error: "Send a JSON object." };
  const record = input as Record<string, unknown>;
  const assistant = typeof record.assistant === "string" ? record.assistant.trim() : "";
  const pagePath = typeof record.pagePath === "string" ? record.pagePath.trim() : "";
  const note = typeof record.note === "string" ? record.note.trim() : "";
  const website = typeof record.website === "string" ? record.website : "";
  if (website) return { ok: false, error: "Submission rejected." };
  if (assistant.length < 2 || assistant.length > 80) {
    return { ok: false, error: "Field assistant is required, 2 to 80 characters. Name the AI assistant or crawler." };
  }
  if (!pagePath.startsWith("/") || pagePath.length > 200 || /[\s?#]/.test(pagePath)) {
    return { ok: false, error: "Field pagePath is required: a site path such as /air-canada-compensation, with no query string." };
  }
  if (note.length < 10 || note.length > 1000) {
    return { ok: false, error: "Field note is required, 10 to 1000 characters." };
  }
  const combined = `${assistant} ${note}`;
  if (EMAIL_PATTERN.test(combined) || PHONE_PATTERN.test(combined) || BOOKING_CODE_PATTERN.test(combined)) {
    return { ok: false, error: "Notes must not contain personal data: no email addresses, phone numbers or booking codes." };
  }
  if (/https?:\/\//i.test(note)) {
    return { ok: false, error: "Notes must not contain links. Cite the ReviewThenGo page path instead." };
  }
  return { ok: true, value: { assistant, pagePath, note } };
}

export const AI_NOTE_ENDPOINT = "/api/public/ai-note";
export const AI_VISITOR_LOG_PATH = "/ai-visitor-log";
export const AI_VISITOR_LOG_JSON_PATH = "/.well-known/ai-visitor-log.json";
