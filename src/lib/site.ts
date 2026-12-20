export const SITE_URL = "https://www.reviewthengo.com";

// Shown in the footer, the privacy page and the structured data.
export const CONTACT_EMAIL = "reviewthengo@gmail.com";

// Fire a Google Analytics event. Callers must never pass personal data
// or typed checker details (dates, flights, prices, passengers), only
// fixed event names and broad fixed categories such as country, issue
// type and result category, so these can be marked as key events in GA.
// If the root-shell stub is somehow absent, recreate the same dataLayer
// queue instead of dropping the event: gtag.js drains it when it loads.
export function trackSiteEvent(
  name: string,
  params?: Record<string, string>,
) {
  if (typeof window === "undefined") return;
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
