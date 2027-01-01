import { useEffect } from "react";
import type { QueryClient } from "@tanstack/react-query";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  createRootRouteWithContext,
  HeadContent,
  Outlet,
  Scripts,
  useLocation,
  type ErrorComponentProps,
} from "@tanstack/react-router";

import { reportLovableError } from "@/lib/lovable-error-reporting";
import {
  OG_IMAGE,
  OG_IMAGE_ALT,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  siteGraph,
} from "@/lib/seo";
import { trackPageView } from "@/lib/site";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import appCss from "../styles.css?url";
import toolsCss from "../tools.css?url";

const HEAD_LINKS = [
  { rel: "stylesheet", href: appCss },
  { rel: "stylesheet", href: toolsCss },
  { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
  { rel: "icon", type: "image/png", href: "/favicon.png" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  { rel: "manifest", href: "/manifest.webmanifest" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" as const },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=IBM+Plex+Mono:wght@400;500&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap",
  },
];

// Head for a URL that matches no route. The root notFoundComponent renders
// with a real 404 status; this gives it a distinct title, robots noindex,
// and no homepage title, description, or social tags.
const NOT_FOUND_HEAD = {
  meta: [
    { charSet: "UTF-8" },
    {
      name: "viewport",
      content: "width=device-width, initial-scale=1.0, viewport-fit=cover",
    },
    { title: "Page not found | ReviewThenGo" },
    {
      name: "description",
      content:
        "This page does not exist on ReviewThenGo. Go back home or use the free flight compensation checker.",
    },
    { name: "robots", content: "noindex, follow" },
    { name: "theme-color", content: "#082A44" },
  ],
  links: HEAD_LINKS,
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: ({ match }) =>
    // Unmatched URLs set _notFound on the root match (the route itself
    // loads fine, so status stays "success"); a loader-thrown notFound
    // sets status "notFound". Either way the root notFoundComponent
    // renders, so give it the noindex 404 head.
    match._notFound || match.status === "notFound"
      ? NOT_FOUND_HEAD
      : ({
    meta: [
      { charSet: "UTF-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1.0, viewport-fit=cover",
      },
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "theme-color", content: "#082A44" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "en" },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:secure_url", content: OG_IMAGE },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: OG_IMAGE_ALT },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:image:alt", content: OG_IMAGE_ALT },
    ],
    links: HEAD_LINKS,
    scripts: [
      // Google Analytics lives in RootShell as static tags, not here:
      // TanStack manages head scripts per route and can unload/reorder
      // them, which left GA4 realtime empty. See RootShell below.
      // Google AdSense, unchanged from before
      {
        src: "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7122383865667044",
        async: true,
        crossOrigin: "anonymous",
      },
      // Google Preferred Sources library in manual mode. Our footer button
      // triggers the flow through src/lib/preferred-source.ts.
      {
        src: "https://news.google.com/swg/js/v1/publisher.js",
        async: true,
        ...({ "preferred-sources-control": "manual" } as Record<string, string>),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(siteGraph),
      },
    ],
      }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: RootErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google tag (gtag.js), ReviewThenGo property G-2RYDPCSKCL.
            Static shell tags so the tag is never unloaded or reordered
            by route head management. Inline queue first, library
            async so config is queued before gtag.js runs.
            send_page_view is true (the GA4 default): the config hit
            itself sends the initial pageview with no dependence on
            React hydration, which is what GA4 Realtime needs.
            trackPageView then sends SPA navigations only, skipping
            the initial URL so it is never double-counted. Add
            ?ga_debug=1 to a URL to see the session in GA4 DebugView. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} window.gtag = gtag; var rtgInternal=false; try{ var q=new URLSearchParams(window.location.search); if(q.get('rtg_internal')==='1') localStorage.setItem('rtg_internal','1'); if(q.get('rtg_internal')==='0') localStorage.removeItem('rtg_internal'); rtgInternal=localStorage.getItem('rtg_internal')==='1'; }catch(e){} gtag('js', new Date()); gtag('config', 'G-2RYDPCSKCL', { send_page_view: !rtgInternal, traffic_type: rtgInternal ? 'internal' : undefined, debug_mode: window.location.search.indexOf('ga_debug=1') !== -1 });",
          }}
        />
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-2RYDPCSKCL"
        />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const location = useLocation();

  // GA4 pageview for SPA navigations; the initial pageview is sent
  // by the gtag config hit in RootShell (send_page_view: true).
  useEffect(() => {
    trackPageView();
  }, [location.pathname, location.searchStr]);

  // Session tracking + Web Vitals (browser-only), kept from the previous setup
  useEffect(() => {
    import("@/lib/sessionTracker")
      .then(({ initSessionTracker }) => initSessionTracker())
      .catch(() => {});
    if (import.meta.env.PROD) {
      import("@/lib/vitals").then(({ initVitals }) => initVitals()).catch(() => {});
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <SiteHeader />
      <div id="content">
        <Outlet />
      </div>
      <SiteFooter />
    </QueryClientProvider>
  );
}

function NotFound() {
  return (
    <main className="plain">
      <h1>Page Not Found</h1>
      <p>This page does not exist. Find your flight instead:</p>
      <p className="btns">
        <a className="btn solid" href="/flight-status">Search flights</a>{" "}
        <a className="btn" href="/claim-checker">Check free</a>{" "}
        <a className="btn" href="/flights">Airports</a>
      </p>
    </main>
  );
}

function RootErrorComponent({ error }: ErrorComponentProps) {
  console.error(error);

  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main className="plain">
      <h1>This Page Did Not Load</h1>
      <p>Something went wrong on our end. You can try refreshing or head back home.</p>
      <p>
        <button className="btn solid" type="button" onClick={() => location.reload()}>
          Try again
        </button>{" "}
        <a className="btn" href="/">
          Go home
        </a>
      </p>
    </main>
  );
}
