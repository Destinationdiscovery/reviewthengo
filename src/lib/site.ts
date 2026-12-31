export const SITE_URL = "https://www.reviewthengo.com";

// Shown in the footer, the privacy page and the structured data.
export const CONTACT_EMAIL = "reviewthengo@gmail.com";

// Fire a Google Analytics event. Callers must never pass personal data
// or typed checker details (dates, flights, prices, passengers), only
// fixed event names and broad fixed categories such as country, issue
// type and result category, so these can be marked as key events in GA.
// If the root-shell stub is somehow absent, recreate the same dataLayer
// queue instead of dropping the event: gtag.js drains it when it loads.
export function trackSiteEvent(name: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  try {
    if (window.localStorage?.getItem("rtg_internal") === "1") return;
  } catch {
    /* ignore */
  }
  const w = window as unknown as {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  };
  if (typeof w.gtag !== "function") {
    w.dataLayer = w.dataLayer || [];
    w.gtag = (...args: unknown[]) => {
      w.dataLayer?.push(args);
    };
  }
  w.gtag("event", name, params ?? {});
}

let lastPageView: string | null = null;

// The Google tag is configured with send_page_view: true in the root
// shell, so the config hit sends the initial pageview immediately,
// before/independent of React hydration. That is the hit GA4
// Realtime counts. Sending the initial pageview manually from a
// hydration effect left Realtime at zero (Dec 19, 2026), so here we
// only send SPA navigations: the first call records the initial URL
// and sends nothing, later distinct URLs send one page_view each.
export function trackPageView() {
  try {
    const internalParam = new URLSearchParams(window.location.search).get("rtg_internal");
    if (internalParam === "1") localStorage.setItem("rtg_internal", "1");
    if (internalParam === "0") localStorage.removeItem("rtg_internal");
    if (localStorage.getItem("rtg_internal") === "1") return;
  } catch {
    /* ignore */
  }
  if (typeof window === "undefined") return;
  const clean = new URLSearchParams(window.location.search);
  clean.delete("session_id"); clean.delete("token");
  const qs = clean.toString();
  const page = window.location.pathname + (qs ? `?${qs}` : "");
  if (lastPageView === null) {
    lastPageView = page;
    return;
  }
  if (page === lastPageView) return;
  lastPageView = page;
  const gtag = (
    window as unknown as {
      gtag?: (...args: unknown[]) => void;
    }
  ).gtag;
  if (typeof gtag === "function") {
    gtag("event", "page_view", {
      page_location: window.location.origin + page,
      page_path: page,
      page_title: document.title,
    });
  }
}

// Central Claim Pack / free guide CTA tracking. Every primary Claim Pack
// or free guide link (header, footer, tables, guide, claim pack page,
// board and content CTAs) goes through here so claim_cta_click always
// fires, and claim_pack_click fires additionally for Claim Pack links.
// Source and destination are fixed broad values chosen in code, never
// anything the visitor typed.
export type ClaimCtaDestination = "claim-pack" | "free-guide" | "model-letter";

export function trackClaimCta(
  source: string,
  destination: ClaimCtaDestination,
) {
  trackSiteEvent("claim_cta_click", { source, destination });
  if (destination === "claim-pack") {
    trackSiteEvent("claim_pack_click", { source });
  }
}

// Homepage primary CTA tracking, fixed destination and placement values.
export function trackHomepageCta(destination: string, placement: string) {
  trackSiteEvent("homepage_cta_click", { destination, placement });
}

// Shared components (board rows, ticker, search) render on the homepage
// and on other pages; only homepage clicks count as homepage CTAs.
export function trackHomepageCtaIfHome(destination: string, placement: string) {
  if (typeof window === "undefined" || window.location.pathname !== "/") return;
  trackHomepageCta(destination, placement);
}

// Board filter tracking: fire only when the filter state actually
// changes, so re-clicking the active filter never inflates counts.
// Filter and state are fixed broad values; a chosen date or airport is
// reported only as selected/cleared, never the date or airport itself.
export function trackBoardFilterChange<T>(
  current: T,
  next: T,
  filter: string,
  state: string,
): boolean {
  if (current === next) return false;
  trackSiteEvent("board_filter", { filter, state });
  return true;
}

// Central checker funnel guard: view, then start, then step2, in that
// order, each at most once per checker mount. Preloaded-country, board
// and shared arrivals land on Step 2, so the view fires all three.
// Direct arrival fires view only until the first country pick or Step 2
// answer. Submit calls ensureStep2 so any missing stage fires before a
// validation error or result. markResult lets a result event repeat
// only when the answers changed since the last result shown; the
// signature is compared locally and never sent.
export type CheckerEntry = "direct" | "preloaded_country" | "board";

export function createCheckerFunnel(
  entry: CheckerEntry,
  viewCountry: string,
  prefilled: "yes" | "no",
  emit: (
    name: string,
    params?: Record<string, string>,
  ) => void = trackSiteEvent,
) {
  const fired = { view: false, start: false, step2: false };
  let lastResultSignature: string | null = null;
  function ensureView() {
    if (fired.view) return;
    fired.view = true;
    emit("checker_view", { entry, country: viewCountry, prefilled });
  }
  function ensureStart(country: string) {
    ensureView();
    if (fired.start) return;
    fired.start = true;
    emit("checker_start", { country, entry });
  }
  function ensureStep2(country: string) {
    ensureStart(country);
    if (fired.step2) return;
    fired.step2 = true;
    emit("checker_step2", { country, entry });
  }
  function markResult(signature: string): boolean {
    if (signature === lastResultSignature) return false;
    lastResultSignature = signature;
    return true;
  }
  return { ensureView, ensureStart, ensureStep2, markResult };
}

// Test-only reset so pageview dedupe can be exercised from a clean state.
export function resetPageViewTrackingForTests() {
  lastPageView = null;
}

export function trackDenialPackClick(source: string) {
  trackSiteEvent("denial_pack_click", { source });
  trackSiteEvent("claim_pack_click", { source });
}
export function trackReferralClick(source: string, destination: string) {
  trackSiteEvent("referral_click", { source, destination });
}
