// Deno-only helpers for the download-pack edge function: database client,
// CORS, JSON. Checkout and payment notifications run in the app's own server
// code (src/lib/claim-pack-orders.server.ts), not here.

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

export const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

export function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

export function serviceClient() {
  return createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    { auth: { persistSession: false } },
  );
}

export function siteUrl(): string {
  return (Deno.env.get("SITE_URL") ?? "https://reviewthengo.com").replace(
    /\/+$/,
    "",
  );
}

/**
 * Send one email through Resend, the same pattern as the existing
 * send-email function. Returns false when Resend is not configured or the
 * send fails, so callers can leave the order unfulfilled for a retry
 * instead of losing the download link.
 */
export async function sendResendEmail(args: {
  to: string;
  subject: string;
  text: string;
}): Promise<boolean> {
  const apiKey = Deno.env.get("RESEND_API_KEY");
  if (!apiKey) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: Deno.env.get("EMAIL_FROM") ?? "support@reviewthengo.com",
        to: [args.to],
        subject: args.subject,
        text: args.text,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
