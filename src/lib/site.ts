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

let lastPageView = "";

// The Google tag is configured with send_page_view: false in the root
// shell, so pageviews are sent here exactly once per URL: the initial
// page on hydration and every SPA route change after it. Relying on
// the config hit plus GA4 enhanced-measurement history events missed
// realtime users and could double-count SPA navigations.
export function trackPageView() {
  if (typeof window === "undefined") return;
  const page = window.location.pathname + window.location.search;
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
