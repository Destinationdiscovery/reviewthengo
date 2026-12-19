// Claim Pack Stripe checkout, frontend side.
//
// Key-ready but disabled: buy buttons only appear when
// VITE_CHECKOUT_ENABLED=true at build time, and the create-checkout-session
// edge function independently refuses unless its CHECKOUT_ENABLED secret is
// "true". Until both are on, the site stays in coming-soon mode and no
// payment can be taken. There is no Stripe secret in the frontend, ever;
// the browser only asks the edge function for a Checkout URL and redirects.

export type CheckoutTier = "claim-pack" | "claim-pack-premium";

export const CHECKOUT_PRICE_SPEC: Record<
  CheckoutTier,
  { name: string; amountCents: number; currency: "usd"; display: string }
> = {
  "claim-pack": {
    name: "Claim Pack",
    amountCents: 2900,
    currency: "usd",
    display: "USD 29",
  },
  "claim-pack-premium": {
    name: "Claim Pack Premium",
    amountCents: 9900,
    currency: "usd",
    display: "USD 99",
  },
};

/** Checkout is off unless the flag is exactly "true". */
export function isCheckoutEnabled(
  value: string | undefined | null = import.meta.env[
    "VITE_CHECKOUT_ENABLED"
  ] as string | undefined,
): boolean {
  return value === "true";
}

function functionsBase(): string {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  if (!url) throw new Error("Checkout is not configured.");
  return `${url.replace(/\/+$/, "")}/functions/v1`;
}

async function postFunction<T>(name: string, body: unknown): Promise<T> {
  const res = await fetch(`${functionsBase()}/${name}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string,
    },
    body: JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error ?? `Request failed (${res.status})`);
  }
  return data;
}

/**
 * Ask the edge function for a Stripe Checkout session and redirect to it.
 * Pack answers travel to our own edge function only; Stripe metadata gets a
 * hash of them, never the answers.
 */
export async function startCheckout(
  tier: CheckoutTier,
  packInputs: Record<string, unknown> = {},
): Promise<void> {
  if (!isCheckoutEnabled()) {
    throw new Error("Checkout is not open yet.");
  }
  const { url } = await postFunction<{ url: string }>(
    "create-checkout-session",
    { tier, packInputs },
  );
  window.location.href = url;
}

export type CheckoutStatus = {
  status: "pending" | "paid" | "expired" | "refunded" | "disputed";
  tier?: CheckoutTier;
  /** One-time success-page download token, present on first paid poll. */
  token?: string;
  tokenAlreadyIssued?: boolean;
};

export function fetchCheckoutStatus(
  sessionId: string,
): Promise<CheckoutStatus> {
  return postFunction<CheckoutStatus>("download-pack", {
    action: "status",
    sessionId,
  });
}

export type DownloadResult = { url: string; downloadsRemaining: number };

export function requestPackDownload(token: string): Promise<DownloadResult> {
  return postFunction<DownloadResult>("download-pack", { token });
}
