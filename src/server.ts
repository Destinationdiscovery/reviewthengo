import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (
    request: Request,
    env: unknown,
    ctx: unknown,
  ) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

// 301 redirects for retired checker URLs. Cloudflare also applies
// public/_redirects at the edge before the Worker runs; this is the
// in-Worker fallback so the redirect holds even if that file is not
// picked up by the deploy. Real 301 responses, no client redirect.
const REDIRECTS: Record<string, string> = {
  "/flight-claims": "/claim-checker",
  "/flight-cancelled": "/claim-checker",
  "/checker": "/claim-checker",
  "/check": "/claim-checker",
  // Old-style home addresses that crawlers and ad tools still probe.
  "/index.html": "/",
  "/index.htm": "/",
  "/index.php": "/",
  // Legacy articles/corrections: subject-matched 301 only, rest 404.
  "/articles/flight-cancelled-your-options-by-region": "/cancelled-flight-next-steps",
  "/articles/flight-delayed-food-hotel-costs": "/refund-vs-compensation",
  "/articles/extraordinary-circumstances-explained": "/method-and-not-eligible",
  "/articles/eu261-uk261-appr-which-rules-apply": "/free-guide",
  "/articles/denied-boarding-compensation-by-region": "/free-guide",
  "/corrections": "/about",
};

function redirectResponse(request: Request): Response | undefined {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/$/, "") || "/";
  const target = REDIRECTS[path];
  if (!target) return undefined;
  return new Response(null, {
    status: 301,
    headers: { Location: target + url.search },
  });
}

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(
  response: Response,
): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(
    consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`),
  );
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as {
      unhandled?: unknown;
      message?: unknown;
    };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const redirect = redirectResponse(request);
    if (redirect) return redirect;
    // AI Proof Layer: log known AI crawler visits in the background.
    // Dynamic import keeps the entry lean, waitUntil keeps the page
    // fast, and recordAiVisit swallows its own failures. The request
    // IP is checked against vendor ranges, then discarded, never stored.
    const logVisit = import("./lib/ai-proof.server")
      .then((m) => m.recordAiVisit(request))
      .catch(() => undefined);
    const waitUntil = (ctx as { waitUntil?: (p: Promise<unknown>) => void } | null)?.waitUntil;
    if (typeof waitUntil === "function") waitUntil.call(ctx, logVisit);
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
