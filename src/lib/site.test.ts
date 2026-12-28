import { afterEach, describe, expect, it, vi } from "vitest";
import {
  createCheckerFunnel,
  resetPageViewTrackingForTests,
  trackBoardFilterChange,
  trackClaimCta,
  trackHomepageCta,
  trackHomepageCtaIfHome,
  trackPageView,
} from "@/lib/site";

function stubGtag() {
  const gtag = vi.fn();
  (window as unknown as { gtag?: unknown }).gtag = gtag;
  return gtag;
}
function events(gtag: ReturnType<typeof vi.fn>) {
  return gtag.mock.calls.filter((c) => c[0] === "event").map((c) => [c[1], c[2]]);
}
afterEach(() => {
  delete (window as unknown as { gtag?: unknown }).gtag;
  window.history.pushState({}, "", "/");
  resetPageViewTrackingForTests();
});

describe("checker funnel guard", () => {
  it("direct arrival: view only, then start and step2 in order, once each", () => {
    const emit = vi.fn();
    const f = createCheckerFunnel("direct", "none", "no", emit);
    f.ensureView();
    f.ensureView();
    expect(emit.mock.calls.map((c) => c[0])).toEqual(["checker_view"]);
    f.ensureStep2("ca");
    f.ensureStart("ca");
    f.ensureStep2("ca");
    expect(emit.mock.calls).toEqual([
      ["checker_view", { entry: "direct", country: "none", prefilled: "no" }],
      ["checker_start", { country: "ca", entry: "direct" }],
      ["checker_step2", { country: "ca", entry: "direct" }],
    ]);
  });

  it("preloaded, board and shared arrivals fire view, start, step2 in order on view", () => {
    for (const entry of ["preloaded_country", "board"] as const) {
      const emit = vi.fn();
      const f = createCheckerFunnel(entry, "eu", "yes", emit);
      f.ensureView();
      f.ensureStep2("eu");
      f.ensureStep2("eu");
      expect(emit.mock.calls.map((c) => c[0])).toEqual([
        "checker_view",
        "checker_start",
        "checker_step2",
      ]);
      expect(emit.mock.calls[0]?.[1]).toEqual({ entry, country: "eu", prefilled: "yes" });
    }
  });

  it("submit with no prior interaction fires missing view, start, step2 in order", () => {
    const emit = vi.fn();
    const f = createCheckerFunnel("direct", "none", "no", emit);
    f.ensureStep2("uk");
    expect(emit.mock.calls.map((c) => c[0])).toEqual([
      "checker_view",
      "checker_start",
      "checker_step2",
    ]);
  });

  it("result repeats only when answers changed", () => {
    const f = createCheckerFunnel("direct", "none", "no", vi.fn());
    expect(f.markResult("a")).toBe(true);
    expect(f.markResult("a")).toBe(false);
    expect(f.markResult("b")).toBe(true);
    expect(f.markResult("b")).toBe(false);
  });
});

describe("claim and homepage CTA helpers", () => {
  it("claim pack fires claim_cta_click plus claim_pack_click, guide fires one", () => {
    const gtag = stubGtag();
    trackClaimCta("header", "claim-pack");
    trackClaimCta("footer", "free-guide");
    trackClaimCta("checker-eligible", "model-letter");
    expect(events(gtag)).toEqual([
      ["claim_cta_click", { source: "header", destination: "claim-pack" }],
      ["claim_pack_click", { source: "header" }],
      ["claim_cta_click", { source: "footer", destination: "free-guide" }],
      ["claim_cta_click", { source: "checker-eligible", destination: "model-letter" }],
    ]);
  });

  it("homepage CTA carries fixed destination and placement, home-only guard works", () => {
    const gtag = stubGtag();
    window.history.pushState({}, "", "/");
    trackHomepageCta("checker", "hero");
    trackHomepageCtaIfHome("checker", "board-row");
    window.history.pushState({}, "", "/flight-status");
    trackHomepageCtaIfHome("checker", "board-row");
    expect(events(gtag)).toEqual([
      ["homepage_cta_click", { destination: "checker", placement: "hero" }],
      ["homepage_cta_click", { destination: "checker", placement: "board-row" }],
    ]);
  });
});

describe("board filter guard", () => {
  it("fires only on actual state change, with fixed filter and state", () => {
    const gtag = stubGtag();
    expect(trackBoardFilterChange("all", "all", "all", "all")).toBe(false);
    expect(trackBoardFilterChange("all", "delayed", "delayed", "delayed")).toBe(true);
    expect(trackBoardFilterChange("2026-12-28", "2026-12-27", "date", "selected")).toBe(true);
    expect(events(gtag)).toEqual([
      ["board_filter", { filter: "delayed", state: "delayed" }],
      ["board_filter", { filter: "date", state: "selected" }],
    ]);
    // The chosen date itself is never in the payload.
    expect(JSON.stringify(events(gtag))).not.toMatch(/2026-12/);
  });
});

describe("pageview dedupe", () => {
  it("skips initial URL and exact repeats, sends SPA and query changes once", () => {
    const gtag = stubGtag();
    window.history.pushState({}, "", "/?ga_debug=1");
    trackPageView();
    trackPageView();
    expect(events(gtag)).toEqual([]);
    window.history.pushState({}, "", "/claim-checker");
    trackPageView();
    trackPageView();
    window.history.pushState({}, "", "/claim-checker?country=eu");
    trackPageView();
    trackPageView();
    const pv = events(gtag).filter(([n]) => n === "page_view");
    expect(pv.map(([, p]) => (p as { page_path: string }).page_path)).toEqual([
      "/claim-checker",
      "/claim-checker?country=eu",
    ]);
  });
});

describe("payload privacy", () => {
  it("helper payloads contain only fixed category keys", () => {
    const gtag = stubGtag();
    trackClaimCta("header", "claim-pack");
    trackHomepageCta("checker", "hero");
    trackBoardFilterChange("", "YYZ", "airport", "selected");
    const allowed = new Set(["source", "destination", "placement", "filter", "state"]);
    for (const [, params] of events(gtag)) {
      for (const key of Object.keys(params as object)) expect(allowed.has(key)).toBe(true);
    }
    expect(JSON.stringify(events(gtag))).not.toMatch(/YYZ/);
  });
});
