export const SITE_URL = "https://www.reviewthengo.com";

// Shown in the footer, the privacy page and the structured data.
export const CONTACT_EMAIL = "reviewthengo@gmail.com";

// Fire a Google Analytics event if the tag has loaded. Callers must never
// pass personal data or checker inputs, only fixed event names and fixed
// source labels, so these events can be marked as key events in GA.
export function trackSiteEvent(
  name: string,
  params?: Record<string, string>,
) {
  if (typeof window === "undefined") return;
  const gtag = (
    window as unknown as {
      gtag?: (...args: unknown[]) => void;
    }
  ).gtag;
  if (typeof gtag === "function") gtag("event", name, params ?? {});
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
  if (typeof window === "undefined") return;
  const page = window.location.pathname + window.location.search;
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
      page_location: window.location.href,
      page_path: page,
      page_title: document.title,
    });
  }
}
