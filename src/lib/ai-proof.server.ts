// Server side of the AI Proof Layer. Runs only in server routes,
// server functions and the server entry. Never import from client code.
//
// Privacy: the request IP address is read transiently to check the
// vendor's published IP ranges or reverse DNS, then discarded. It is
// never stored, logged or returned. The same goes for the raw user
// agent string: only the matched crawler name is kept.

import {
  classifyUserAgent,
  contentCheckedOn,
  ipInCidr,
  ipMatchesPrefixes,
  isLoggablePath,
  parseVendorPrefixes,
  validateAiNote,
  weeklySummary,
  type AiCrawler,
  type AiNote,
  type AiVisit,
  type WeeklySummary,
} from "@/lib/ai-proof";

type Verification = { verification: "verified" | "unverified"; method: string };

const UNVERIFIED: Verification = { verification: "unverified", method: "user agent only" };

const feedCache = new Map<string, { at: number; prefixes: string[] }>();
const FEED_CACHE_MS = 6 * 60 * 60 * 1000;

async function vendorPrefixes(feedUrl: string): Promise<string[]> {
  const cached = feedCache.get(feedUrl);
  if (cached && Date.now() - cached.at < FEED_CACHE_MS) return cached.prefixes;
  const response = await fetch(feedUrl, { signal: AbortSignal.timeout(3000) });
  if (!response.ok) throw new Error(`vendor feed ${response.status}`);
  const prefixes = parseVendorPrefixes(await response.json());
  feedCache.set(feedUrl, { at: Date.now(), prefixes });
  return prefixes;
}

function reverseDnsName(ip: string): string | null {
  if (!ip.includes(":")) {
    const parts = ip.split(".");
    if (parts.length !== 4 || parts.some((p) => !/^\d{1,3}$/.test(p))) return null;
    return `${parts.reverse().join(".")}.in-addr.arpa`;
  }
  // Expand IPv6 to nibbles for ip6.arpa.
  const halves = ip.toLowerCase().split("::");
  if (halves.length > 2) return null;
  const left = halves[0] ? halves[0].split(":") : [];
  const right = halves.length === 2 && halves[1] ? halves[1].split(":") : [];
  if (left.length + right.length > 8) return null;
  const groups = [...left, ...Array(8 - left.length - right.length).fill("0"), ...right];
  if (groups.some((g) => !/^[0-9a-f]{1,4}$/.test(g))) return null;
  const nibbles = groups.map((g) => g.padStart(4, "0")).join("").split("").reverse().join(".");
  return `${nibbles}.ip6.arpa`;
}

async function dnsQuery(name: string, type: "PTR" | "A" | "AAAA"): Promise<string[]> {
  const url = `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${type}`;
  const response = await fetch(url, {
    headers: { accept: "application/dns-json" },
    signal: AbortSignal.timeout(3000),
  });
  if (!response.ok) throw new Error(`dns ${response.status}`);
  const payload = (await response.json()) as { Answer?: { type: number; data: string }[] };
  const typeCode = type === "PTR" ? 12 : type === "A" ? 1 : 28;
  return (payload.Answer ?? []).filter((a) => a.type === typeCode).map((a) => a.data.replace(/\.$/, ""));
}

async function verifyByReverseDns(crawler: AiCrawler, ip: string): Promise<boolean> {
  const reverse = reverseDnsName(ip);
  if (!reverse || !crawler.rdnsSuffixes) return false;
  const hostnames = await dnsQuery(reverse, "PTR");
  for (const hostname of hostnames) {
    const host = hostname.toLowerCase();
    if (!crawler.rdnsSuffixes.some((suffix) => host.endsWith(suffix))) continue;
    // Forward-confirm: the vendor hostname must resolve back to the
    // same address, so a forged PTR record alone proves nothing.
    const addresses = [
      ...(await dnsQuery(host, "A").catch(() => [] as string[])),
      ...(await dnsQuery(host, "AAAA").catch(() => [] as string[])),
    ];
    if (addresses.some((address) => ipInCidr(ip, `${address}/${address.includes(":") ? 128 : 32}`))) {
      return true;
    }
  }
  return false;
}

export async function verifyCrawler(crawler: AiCrawler, ip: string | null): Promise<Verification> {
  if (!ip) return UNVERIFIED;
  try {
    if (crawler.ipFeed) {
      const prefixes = await vendorPrefixes(crawler.ipFeed);
      if (prefixes.length > 0 && ipMatchesPrefixes(ip, prefixes)) {
        return { verification: "verified", method: "vendor IP range" };
      }
    }
    if (crawler.rdnsSuffixes && (await verifyByReverseDns(crawler, ip))) {
      return { verification: "verified", method: "reverse DNS" };
    }
  } catch {
    // A failed vendor feed or DNS lookup proves nothing either way.
    // The visit is still logged, honestly labelled unverified.
  }
  return UNVERIFIED;
}

function requestIp(request: Request): string | null {
  const connecting = request.headers.get("cf-connecting-ip")?.trim();
  if (connecting) return connecting;
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || null;
}

async function supabase() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

/**
 * Log one AI crawler visit. Called from the server entry in the
 * background (waitUntil), so it never delays the page. Ordinary
 * browsers, assets and the log's own pages are ignored. Any failure
 * is swallowed: logging must never break the site.
 */
export async function recordAiVisit(request: Request): Promise<void> {
  try {
    if (request.method !== "GET") return;
    const url = new URL(request.url);
    if (!isLoggablePath(url.pathname)) return;
    const crawler = classifyUserAgent(request.headers.get("user-agent"));
    if (!crawler) return;
    const { verification, method } = await verifyCrawler(crawler, requestIp(request));
    const path = url.pathname.length > 1 ? url.pathname.replace(/\/$/, "") : url.pathname;
    const db = await supabase();
    const { error } = await db.from("ai_visitor_log" as never).insert({
      path,
      crawler: crawler.name,
      vendor: crawler.vendor,
      verification,
      verification_method: method,
      content_checked_on: contentCheckedOn(path),
    } as never);
    if (error) console.error("ai visitor log insert failed");
  } catch {
    console.error("ai visitor log record failed");
  }
}

export type AiVisitorLogData = {
  storage: "ok" | "unavailable";
  generatedAt: string;
  summary: WeeklySummary | null;
  visits: AiVisit[];
  notes: AiNote[];
};

type VisitRow = {
  visited_at: string;
  path: string;
  crawler: string;
  vendor: string;
  verification: "verified" | "unverified";
  verification_method: string;
  content_checked_on: string;
};

export async function getAiVisitorLogData(): Promise<AiVisitorLogData> {
  const generatedAt = new Date().toISOString();
  try {
    const db = await supabase();
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
    const [recent, week, notes] = await Promise.all([
      db
        .from("ai_visitor_log" as never)
        .select("visited_at,path,crawler,vendor,verification,verification_method,content_checked_on")
        .order("visited_at", { ascending: false })
        .limit(100),
      db
        .from("ai_visitor_log" as never)
        .select("visited_at,path,crawler,vendor,verification,verification_method,content_checked_on")
        .gte("visited_at", weekAgo)
        .order("visited_at", { ascending: false })
        .limit(10000),
      db
        .from("ai_notes" as never)
        .select("created_at,assistant,page_path,note")
        .eq("status", "approved")
        .order("created_at", { ascending: false })
        .limit(50),
    ]);
    if (recent.error || week.error || notes.error) throw new Error("ai log read failed");
    const toVisit = (row: VisitRow): AiVisit => ({
      visitedAt: row.visited_at,
      path: row.path,
      crawler: row.crawler,
      vendor: row.vendor,
      verification: row.verification,
      verificationMethod: row.verification_method,
      contentCheckedOn: row.content_checked_on,
    });
    const weekVisits = ((week.data ?? []) as unknown as VisitRow[]).map(toVisit);
    return {
      storage: "ok",
      generatedAt,
      summary: weeklySummary(weekVisits, new Date(generatedAt)),
      visits: ((recent.data ?? []) as unknown as VisitRow[]).map(toVisit),
      notes: ((notes.data ?? []) as unknown as { created_at: string; assistant: string; page_path: string; note: string }[]).map(
        (row) => ({ submittedAt: row.created_at, assistant: row.assistant, pagePath: row.page_path, note: row.note }),
      ),
    };
  } catch {
    // Storage down or table not applied yet: say so. Never show
    // invented visits, and never show zero as if it were a count.
    return { storage: "unavailable", generatedAt, summary: null, visits: [], notes: [] };
  }
}

export type AiNoteResult =
  | { status: "received"; httpStatus: 202 }
  | { status: "rejected"; httpStatus: 400; error: string }
  | { status: "rate_limited"; httpStatus: 429; error: string }
  | { status: "unavailable"; httpStatus: 503; error: string };

const NOTE_GLOBAL_HOURLY_CAP = 20;
const NOTE_ASSISTANT_HOURLY_CAP = 3;

export async function submitAiNote(input: unknown): Promise<AiNoteResult> {
  const record = (input ?? {}) as Record<string, unknown>;
  // Honeypot: a filled hidden field means a form-filling bot. Answer
  // as if received, store nothing. (Same pattern as deadline reminders.)
  if (typeof record.website === "string" && record.website) {
    return { status: "received", httpStatus: 202 };
  }
  const validated = validateAiNote(input);
  if (!validated.ok) return { status: "rejected", httpStatus: 400, error: validated.error };
  try {
    const db = await supabase();
    const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const global = await db
      .from("ai_notes" as never)
      .select("id", { count: "exact", head: true })
      .gte("created_at", hourAgo);
    if (global.error) throw new Error("ai note rate check failed");
    if ((global.count ?? 0) >= NOTE_GLOBAL_HOURLY_CAP) {
      return { status: "rate_limited", httpStatus: 429, error: "Too many notes this hour. Try again later." };
    }
    const perAssistant = await db
      .from("ai_notes" as never)
      .select("id", { count: "exact", head: true })
      .eq("assistant", validated.value.assistant)
      .gte("created_at", hourAgo);
    if (perAssistant.error) throw new Error("ai note rate check failed");
    if ((perAssistant.count ?? 0) >= NOTE_ASSISTANT_HOURLY_CAP) {
      return { status: "rate_limited", httpStatus: 429, error: "Too many notes from this assistant this hour. Try again later." };
    }
    const { error } = await db.from("ai_notes" as never).insert({
      assistant: validated.value.assistant,
      page_path: validated.value.pagePath,
      note: validated.value.note,
      status: "pending",
    } as never);
    if (error) throw new Error("ai note insert failed");
    return { status: "received", httpStatus: 202 };
  } catch {
    return {
      status: "unavailable",
      httpStatus: 503,
      error: "Note storage is unavailable right now, so the note was not saved. Email reviewthengo@gmail.com instead.",
    };
  }
}
