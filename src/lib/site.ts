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
