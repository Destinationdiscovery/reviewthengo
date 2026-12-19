// Shared Claim Pack checkout rules.
//
// Pure logic only: no Deno globals, no network, no secrets. The edge
// functions import this file, and the frontend unit tests import it too, so
// the price spec, token rules and webhook decisions exist in exactly one
// place. Prices are the Dec 18, 2026 spec: Claim Pack USD 29 flat,
// Claim Pack Premium USD 99 flat. Stripe price IDs themselves live in
// Supabase secrets, never in this repo.

export type CheckoutTier = "claim-pack" | "claim-pack-premium";

export const CHECKOUT_TIERS: Record<
  CheckoutTier,
  {
    tier: CheckoutTier;
    name: string;
    amountCents: number;
    currency: "usd";
    /** Supabase secret that holds the Stripe price ID for this tier. */
    priceSecretName: string;
  }
> = {
  "claim-pack": {
    tier: "claim-pack",
    name: "Claim Pack",
    amountCents: 2900,
    currency: "usd",
    priceSecretName: "STRIPE_PRICE_CLAIM_PACK",
  },
  "claim-pack-premium": {
    tier: "claim-pack-premium",
    name: "Claim Pack Premium",
    amountCents: 9900,
    currency: "usd",
    priceSecretName: "STRIPE_PRICE_PREMIUM",
  },
};

export function isCheckoutTier(value: unknown): value is CheckoutTier {
  return value === "claim-pack" || value === "claim-pack-premium";
}

/**
 * Checkout is off unless the flag is exactly "true". Missing, empty, or any
 * other value keeps the coming-soon state. Used for both the frontend
 * VITE_CHECKOUT_ENABLED flag and the server CHECKOUT_ENABLED secret.
 */
export function isCheckoutEnabled(value: string | undefined | null): boolean {
  return value === "true";
}

// Download token rules from the spec: 7 days, max 5 downloads, revocable on
// refund or chargeback. Only the SHA-256 hash of a token is ever stored.
export const DOWNLOAD_TOKEN_BYTES = 32;
export const DOWNLOAD_TOKEN_TTL_DAYS = 7;
export const DOWNLOAD_TOKEN_MAX_DOWNLOADS = 5;

export function generateDownloadToken(): string {
  const bytes = new Uint8Array(DOWNLOAD_TOKEN_BYTES);
  crypto.getRandomValues(bytes);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary)
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");
}

export async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(input),
  );
  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export function hashDownloadToken(token: string): Promise<string> {
  return sha256Hex(token);
}

export function downloadTokenExpiry(from: Date): Date {
  return new Date(
    from.getTime() + DOWNLOAD_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000,
  );
}

export type DownloadTokenState = {
  expiresAt: string | Date;
  downloadCount: number;
  maxDownloads: number;
  revokedAt: string | Date | null;
};

export type DownloadDecision =
  | { ok: true; downloadsRemaining: number }
  | {
      ok: false;
      reason: "revoked" | "expired" | "download_limit_reached";
    };

export function evaluateDownloadToken(
  token: DownloadTokenState,
  now: Date = new Date(),
): DownloadDecision {
  if (token.revokedAt) return { ok: false, reason: "revoked" };
  if (new Date(token.expiresAt).getTime() <= now.getTime()) {
    return { ok: false, reason: "expired" };
  }
  if (token.downloadCount >= token.maxDownloads) {
    return { ok: false, reason: "download_limit_reached" };
  }
  return {
    ok: true,
    downloadsRemaining: token.maxDownloads - token.downloadCount - 1,
  };
}

// Pack inputs are hashed with sorted keys so the same answers always produce
// the same hash, whatever order the form sent them in. The hash goes in
// Stripe metadata; the answers themselves never do.
export function stableStringify(value: unknown): string {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value) ?? "null";
  }
  if (Array.isArray(value)) {
    return `[${value.map(stableStringify).join(",")}]`;
  }
  const entries = Object.entries(value as Record<string, unknown>)
    .filter(([, v]) => v !== undefined)
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  return `{${entries
    .map(([k, v]) => `${JSON.stringify(k)}:${stableStringify(v)}`)
    .join(",")}}`;
}

export function hashPackInputs(inputs: unknown): Promise<string> {
  return sha256Hex(stableStringify(inputs ?? {}));
}

// Webhook handling decisions. Idempotency is on the Stripe event ID: an
// event already marked processed is acknowledged and skipped, an event that
// was recorded but never finished (a crashed attempt) is processed again,
// because Stripe retries deliveries that did not return 200.
export type WebhookAction =
  | "fulfil_order"
  | "expire_order"
  | "revoke_for_refund"
  | "revoke_for_dispute"
  | "ignore";

export type WebhookPlan =
  | { action: "duplicate" }
  | { action: WebhookAction };

export function planWebhookEvent(
  eventType: string,
  alreadyProcessed: boolean,
): WebhookPlan {
  if (alreadyProcessed) return { action: "duplicate" };
  switch (eventType) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded":
      return { action: "fulfil_order" };
    case "checkout.session.expired":
      return { action: "expire_order" };
    case "charge.refunded":
      return { action: "revoke_for_refund" };
    case "charge.dispute.created":
      return { action: "revoke_for_dispute" };
    default:
      return { action: "ignore" };
  }
}
