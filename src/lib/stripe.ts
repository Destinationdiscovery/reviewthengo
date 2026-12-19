// Claim Pack Stripe checkout, frontend side.
//
// The owner-approved launch switch controls buy buttons, and the checkout server function
// independently refuses unless its CHECKOUT_ENABLED secret is
// "true". Until both are on, the site stays in coming-soon mode and no
// payment can be taken. There is no secret key in the frontend, ever; the
// browser asks our server for an embedded checkout and shows it on the page.

import { loadStripe, type Stripe } from "@stripe/stripe-js";
import { createClaimPackCheckout } from "./payments.functions";

export type CheckoutTier = "claim-pack" | "claim-pack-premium";

// Owner approved live USD 29 sales. Hosting does not forward arbitrary
// VITE_* build flags, so keep this non-secret launch decision in source.
const CLAIM_PACK_SALES_OPEN = true;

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

// Payments client token: pk_test_ in the preview (test payments only),
// pk_live_ on the published site once go-live is finished. Missing means
// payments are not set up for this build, and buying stays closed.
const clientToken = import.meta.env["VITE_PAYMENTS_CLIENT_TOKEN"] as
  | string
  | undefined;

export type PaymentsEnvironment = "sandbox" | "live";

/** Null when this build has no usable payments token: never assume live. */
export function paymentsEnvironment(): PaymentsEnvironment | null {
  if (clientToken?.startsWith("pk_test_")) return "sandbox";
  if (clientToken?.startsWith("pk_live_")) return "live";
  return null;
}

/** Only advertise buying when this build has enabled, configured checkout. */
export function isClaimPackCheckoutVisible(): boolean {
  return CLAIM_PACK_SALES_OPEN && paymentsEnvironment() !== null;
}

let stripePromise: Promise<Stripe | null> | null = null;

export function getStripe(): Promise<Stripe | null> {
  if (!paymentsEnvironment()) {
    throw new Error("Payments are not configured for this build.");
  }
  stripePromise ??= loadStripe(clientToken as string);
  return stripePromise;
}

/**
 * Ask our server for an embedded checkout. Pack answers travel to our own
 * server only; the payment provider gets a hash of them, never the answers.
 * Throws with an error code the pricing section turns into plain wording.
 */
export async function startCheckout(
  tier: CheckoutTier,
  packInputs: Record<string, unknown> = {},
): Promise<string> {
  const environment = paymentsEnvironment();
  if (tier !== "claim-pack") throw new Error("premium_coming_soon");
  if (!isClaimPackCheckoutVisible() || !environment) {
    throw new Error("checkout_disabled");
  }
  const result = await createClaimPackCheckout({
    data: { tier, packInputs, origin: window.location.origin, environment },
  });
  if ("error" in result) throw new Error(result.error);
  return result.clientSecret;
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
