// One place for page titles, descriptions, social tags and structured data.
// Every route builds its <head> with pageHead(), so nothing is repeated or forgotten.

import { CONTACT_EMAIL, SITE_URL } from "@/lib/site";

export const SITE_NAME = "ReviewThenGo";
export const SITE_TITLE = "Free Delayed & Cancelled Flight Checker | ReviewThenGo";
export const SITE_DESCRIPTION =
  "Was your flight delayed or cancelled? Check free if you are owed money. Free 2-minute compensation checker for Europe, UK, Canada & US, no account.";
export const OG_IMAGE = `${SITE_URL}/og-image-2026.jpg`;
export const OG_IMAGE_ALT =
  "ReviewThenGo: Daily Cancelled And Delayed Flight Tracking. Was your flight delayed or cancelled? Check if you are owed money for free at ReviewThenGo.com.";

export type Crumb = { name: string; path: string };
export type FaqLike = { q: string; a: string };
export type HowToStepLike = { name: string; text: string };
export type HowToLike = {
  name: string;
  description?: string;
  steps: HowToStepLike[];
};
export type VideoLike = {
  name: string;
  description: string;
  uploadDate: string; // Full ISO 8601 datetime with timezone, for example 2026-12-12T12:00:00-05:00
  duration: string; // ISO 8601 duration, for example PT48S
  contentPath: string; // site path to the video file, for example /videos/x.mp4
  thumbnailPath: string; // site path to the poster image
};

type Options = {
  title: string;
  description: string;
  path: string;
  modified: string; // ISO date, for example 2026-10-02
  crumbs?: Crumb[];
  faq?: FaqLike[];
  howto?: HowToLike;
  video?: VideoLike;
  application?: boolean;
  css?: string;
  type?: "WebPage" | "AboutPage" | "Article";
  published?: string;
  noindex?: boolean;
  // Set on pages that open with the airport window photo, so the browser
  // fetches it early instead of finding it late in the stylesheet.
  preloadHero?: boolean;
};

export function pageHead(o: Options) {
  const url = `${SITE_URL}${o.path === "/" ? "/" : o.path}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": o.type ?? "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: o.title,
      description: o.description,
      inLanguage: "en-CA",
      dateModified: o.modified,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      primaryImageOfPage: { "@type": "ImageObject", url: OG_IMAGE },
      ...(o.crumbs && o.crumbs.length > 1
        ? { breadcrumb: { "@id": `${url}#breadcrumb` } }
        : {}),
    },
  ];

  if (o.type === "Article") {
    Object.assign(graph[0] ?? {}, {
      "@type": "Article",
      headline: o.title,
      datePublished: o.published ?? o.modified,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    });
  }

  if (o.crumbs && o.crumbs.length > 1) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: o.crumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: `${SITE_URL}${c.path}`,
      })),
    });
  }

  if (o.faq && o.faq.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: o.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  if (o.howto && o.howto.steps.length > 0) {
    graph.push({
      "@type": "HowTo",
      "@id": `${url}#howto`,
      name: o.howto.name,
      ...(o.howto.description ? { description: o.howto.description } : {}),
      step: o.howto.steps.map((s) => ({
        "@type": "HowToStep",
        name: s.name,
        text: s.text,
      })),
    });
  }

  if (o.application) {
    graph.push({
      "@type": "WebApplication",
      "@id": `${url}#application`,
      name: SITE_NAME + " free delayed and cancelled flight checker",
      url,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Any web browser",
      inLanguage: "en-CA",
      description: o.description,
      offers: { "@type": "Offer", price: "0", priceCurrency: "CAD" },
      publisher: { "@id": `${SITE_URL}/#organization` },
    });
  }

  if (o.video) {
    graph.push({
      "@type": "VideoObject",
      "@id": `${url}#video`,
      name: o.video.name,
      description: o.video.description,
      uploadDate: /^\d{4}-\d{2}-\d{2}$/.test(o.video.uploadDate) ? `${o.video.uploadDate}T12:00:00-05:00` : o.video.uploadDate,
      duration: o.video.duration,
      // No embedUrl: it must be a player address, and the video plays from
      // the file itself, which contentUrl already gives.
      contentUrl: `${SITE_URL}${o.video.contentPath}`,
      thumbnailUrl: `${SITE_URL}${o.video.thumbnailPath}`,
      inLanguage: "en-CA",
      publisher: { "@id": `${SITE_URL}/#organization` },
    });
  }

  return {
    meta: [
      { title: o.title },
      { name: "description", content: o.description },
      { name: "robots", content: o.noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large" },
      {
        property: "og:type",
        content: o.type === "Article" ? "article" : "website",
      },
      ...(o.type === "Article"
        ? [
            {
              property: "article:published_time",
              content: o.published ?? o.modified,
            },
            { property: "article:modified_time", content: o.modified },
          ]
        : []),
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "en_CA" },
      { property: "og:title", content: o.title },
      { property: "og:description", content: o.description },
      { property: "og:url", content: url },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:secure_url", content: OG_IMAGE },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: OG_IMAGE_ALT },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: o.title },
      { name: "twitter:description", content: o.description },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:image:alt", content: OG_IMAGE_ALT },
    ],
    links: [
      { rel: "canonical", href: url },
      ...(o.preloadHero
        ? [
            {
              rel: "preload",
              as: "image",
              type: "image/webp",
              href: "/airport-window-hero-1080.webp",
              media: "(max-width: 640px)",
              fetchPriority: "high" as const,
            },
            {
              rel: "preload",
              as: "image",
              type: "image/webp",
              href: "/airport-window-hero-1920.webp",
              media: "(min-width: 640.02px)",
              fetchPriority: "high" as const,
            },
          ]
        : []),
      ...(o.css ? [{ rel: "stylesheet", href: o.css }] : []),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": graph,
        }),
      },
    ],
  };
}

export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/favicon.png`,
      email: CONTACT_EMAIL,
      description: SITE_DESCRIPTION,
      contactPoint: {
        "@type": "ContactPoint",
        email: CONTACT_EMAIL,
        contactType: "corrections",
      },
      // No sameAs: the Instagram handle @reviewthengo could not be
      // confirmed to exist and belong to this site (Dec 10, 2026).
      // Instagram returns 200 for nonexistent profiles, so a 200 proves
      // nothing. Do not re-add it without positive confirmation.
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: "ReviewThenGo free delayed and cancelled flight checker",
      inLanguage: "en-CA",
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};
