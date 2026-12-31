import { supabase } from "@/integrations/supabase/client";

const internal = () => { try { return localStorage.getItem("rtg_internal") === "1"; } catch { return false; } };
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackAffiliateClick(platform: string, page: string, position: string) {
  if (!internal() && typeof window.gtag === "function") {
    window.gtag("event", "affiliate_click", {
      event_category: "affiliate",
      event_label: platform,
      page,
      position,
    });
  }

  // Also track in database (non-blocking)
  supabase.functions.invoke("track-review-view", {
    body: { action: "affiliate_click", platform, page, position },
  }).catch(() => {});
}

export function trackEmailSignup(source: string, leadMagnet?: string) {
  if (!internal() && typeof window.gtag === "function") {
    window.gtag("event", "email_signup", {
      event_category: "conversion",
      event_label: source,
      lead_magnet: leadMagnet,
    });
  }
}

export function trackToolSearch(toolName: string, query: string) {
  if (!internal() && typeof window.gtag === "function") {
    window.gtag("event", "tool_search", {
      event_category: "tool",
      tool_name: toolName,
      query_length: String(Math.min(query.length, 100)),
    });
  }
}

export function trackBlogRead(postSlug: string, category?: string) {
  if (!internal() && typeof window.gtag === "function") {
    window.gtag("event", "blog_read", {
      event_category: "content",
      post_slug: postSlug,
      blog_category: category,
    });
  }
}

export function trackPropertySaved(propertyName: string, destination?: string) {
  if (!internal() && typeof window.gtag === "function") {
    window.gtag("event", "property_saved", {
      event_category: "engagement",
      property_name: propertyName,
      destination,
    });
  }
}

export function trackItineraryGenerated(destination: string, duration?: string | number) {
  if (!internal() && typeof window.gtag === "function") {
    window.gtag("event", "itinerary_generated", {
      event_category: "tool",
      destination,
      duration: duration ? String(duration) : undefined,
    });
  }
}
