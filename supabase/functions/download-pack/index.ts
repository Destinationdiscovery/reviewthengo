// Download a paid Claim Pack, and check checkout status for the success page.
//
// POST { token }                 -> verify token, count the download, return
//                                   a short-lived signed URL for the pack file
// POST { action: "status",
//        sessionId }             -> order status for the Stripe success page;
//                                   when paid, mints one success-page token
//                                   (the email token is separate)
//
// Token rules: hashed at rest, 7 day expiry, max 5 downloads, revoked on
// refund/chargeback. A download is only counted once a signed URL for an
// existing pack file is ready, so a not-yet-generated pack never burns one.

import {
  DOWNLOAD_TOKEN_MAX_DOWNLOADS,
  downloadTokenExpiry,
  evaluateDownloadToken,
  generateDownloadToken,
  hashDownloadToken,
  sha256Hex,
} from "../_shared/checkout.ts";
import { ensurePackFile, PACK_FILE_NAME } from "../_shared/packFiles.ts";
import { corsHeaders, json, serviceClient } from "../_shared/stripeEdge.ts";

const SIGNED_URL_SECONDS = 600;
const SUCCESS_TOKEN_WINDOW_MS = 24 * 60 * 60 * 1000;

async function handleDownload(req: Request, token: string): Promise<Response> {
  if (!token || token.length > 200) return json({ error: "invalid_token" }, 400);
  const supabase = serviceClient();

  const { data: row } = await supabase
    .from("download_tokens")
    .select(
      "id, order_id, expires_at, max_downloads, download_count, revoked_at, orders(status, pack_storage_path)",
    )
    .eq("token_hash", await hashDownloadToken(token))
    .maybeSingle();
  if (!row) return json({ error: "invalid_token" }, 404);

  const order = Array.isArray(row.orders) ? row.orders[0] : row.orders;
  if (!order || order.status !== "paid") {
    return json({ error: "revoked" }, 403);
  }

  const decision = evaluateDownloadToken({
    expiresAt: row.expires_at,
    downloadCount: row.download_count,
    maxDownloads: row.max_downloads,
    revokedAt: row.revoked_at,
  });
  if (!decision.ok) return json({ error: decision.reason }, 403);

  // If the webhook could not generate the pack, try once more here.
  const packPath =
    order.pack_storage_path ?? (await ensurePackFile(supabase, row.order_id));
  if (!packPath) {
    return json({ error: "pack_not_ready" }, 409);
  }
  const { data: signed, error: signError } = await supabase.storage
    .from("claim-packs")
    .createSignedUrl(packPath, SIGNED_URL_SECONDS, { download: PACK_FILE_NAME });
  if (signError || !signed?.signedUrl) {
    return json({ error: "pack_not_ready" }, 409);
  }

  // Count the download with a conditional update so parallel requests
  // cannot pass the limit: only the request that still sees the old count,
  // unrevoked and unexpired, wins.
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
  const { data: counted } = await supabase
    .from("download_tokens")
    .update({
      download_count: row.download_count + 1,
      last_download_at: new Date().toISOString(),
      last_download_ip_hash: ip ? await sha256Hex(ip) : null,
    })
    .eq("id", row.id)
    .eq("download_count", row.download_count)
    .is("revoked_at", null)
    .gt("expires_at", new Date().toISOString())
    .select("id")
    .maybeSingle();
  if (!counted) return json({ error: "download_limit_reached" }, 403);

  return json({
    url: signed.signedUrl,
    downloadsRemaining: decision.downloadsRemaining,
  });
}

async function handleStatus(sessionId: string): Promise<Response> {
  if (!sessionId || sessionId.length > 200) {
    return json({ error: "invalid_session" }, 400);
  }
  const supabase = serviceClient();
  const { data: order } = await supabase
    .from("orders")
    .select("id, status, tier, paid_at")
    .eq("stripe_checkout_session_id", sessionId)
    .maybeSingle();
  if (!order) return json({ status: "pending" });
  if (order.status !== "paid") return json({ status: order.status, tier: order.tier });

  // Paid: hand the success page one download token. The session ID is the
  // credential here, so mint at most one success token per order and only
  // within a day of payment; the emailed link is the durable copy.
  const paidRecently =
    order.paid_at &&
    Date.now() - new Date(order.paid_at).getTime() < SUCCESS_TOKEN_WINDOW_MS;
  if (!paidRecently) return json({ status: "paid", tier: order.tier });

  const { data: existing } = await supabase
    .from("download_tokens")
    .select("id")
    .eq("order_id", order.id)
    .eq("source", "success")
    .is("revoked_at", null)
    .limit(1)
    .maybeSingle();
  if (existing) {
    // Token plaintext is never stored, so it cannot be shown again. The
    // buyer still has the emailed link.
    return json({ status: "paid", tier: order.tier, tokenAlreadyIssued: true });
  }

  const token = generateDownloadToken();
  const { error } = await supabase.from("download_tokens").insert({
    order_id: order.id,
    token_hash: await hashDownloadToken(token),
    source: "success",
    expires_at: downloadTokenExpiry(new Date()).toISOString(),
    max_downloads: DOWNLOAD_TOKEN_MAX_DOWNLOADS,
  });
  if (error) return json({ status: "paid", tier: order.tier });
  return json({ status: "paid", tier: order.tier, token });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  try {
    const body = await req.json();
    if (body?.action === "status") {
      return await handleStatus(String(body.sessionId ?? ""));
    }
    return await handleDownload(req, String(body?.token ?? ""));
  } catch (err) {
    console.error("download-pack failed:", err);
    return json({ error: "download_failed" }, 500);
  }
});
