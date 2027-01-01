// Shared trigger for Google's Preferred Sources flow.
// Google's library loads in manual mode, so nothing renders by itself, and only
// when the footer button nears the screen, so it never slows the page opening.
// Both the footer button and the floating badge call addPreferredSource() below.

type PreferredSourceApi = {
  init: (options: { theme?: "light" | "dark"; lang?: string }) => void;
  addPreferredSource: () => void;
};

declare global {
  interface Window {
    PREFERRED_SOURCE?: Array<(ps: PreferredSourceApi) => void>;
  }
}

export const PREFERRED_SOURCE_DEEPLINK = "https://www.google.com/preferences/source?q=reviewthengo.com";

let api: PreferredSourceApi | null = null;
let queued = false;

const LIBRARY_SRC = "https://news.google.com/swg/js/v1/publisher.js";

function loadLibrary() {
  if (document.querySelector(`script[src="${LIBRARY_SRC}"]`)) return;
  const script = document.createElement("script");
  script.src = LIBRARY_SRC;
  script.async = true;
  script.setAttribute("preferred-sources-control", "manual");
  document.head.appendChild(script);
}

// Calls initPreferredSource() once the element is within 400px of the screen.
// Returns a cleanup function. A click before the library is ready still works,
// because addPreferredSource() falls back to the plain link.
export function initPreferredSourceNear(element: Element): () => void {
  if (typeof IntersectionObserver === "undefined") {
    initPreferredSource();
    return () => {};
  }
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      initPreferredSource();
    },
    { rootMargin: "400px" },
  );
  observer.observe(element);
  return () => observer.disconnect();
}

export function initPreferredSource() {
  if (typeof window === "undefined" || queued) return;
  queued = true;
  const queue = (window.PREFERRED_SOURCE = window.PREFERRED_SOURCE || []);
  queue.push((ps) => {
    try {
      ps.init({ theme: "light" });
      api = ps;
    } catch {
      api = null;
    }
  });
  loadLibrary();
}

export function addPreferredSource() {
  // Use Google's in-page flow when the library has loaded. Otherwise (ad blockers,
  // slow network) fall back to the plain link so the click always does something.
  if (api) {
    try {
      api.addPreferredSource();
      return;
    } catch {
      // fall through to the link
    }
  }
  window.open(PREFERRED_SOURCE_DEEPLINK, "_blank", "noopener");
}
