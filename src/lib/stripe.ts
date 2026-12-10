// Stripe checkout for ReviewThenGo, using Stripe Payment Links.
//
// Why Payment Links: no secret key is needed in the browser. The buyer is
// sent to a Stripe-hosted page, Stripe takes the payment, and the pack is
// delivered afterwards. The Claim Pack and the Money Guide each get one
// Payment Link, created in the Stripe Dashboard. No live keys live in this
// repo, and nothing here connects to Stripe until Tommy adds the links.
//
// Configuration (set in the hosting environment, not in this repo):
//   VITE_STRIPE_PACK_PAYMENT_LINK  - Payment Link URL for the $29 Claim Pack
//   VITE_STRIPE_GUIDE_PAYMENT_LINK - Payment Link URL for the $9 Money Guide
// Leave either one empty and that product stays in preview mode: the buy
// button shows the "not live yet" message and takes no payment.
//
// The disclaimer checkbox on the Claim Pack page gates the buy button, so a
// buyer cannot reach Stripe without ticking the acknowledgement first.

export type CheckoutProduct = "pack" | "guide";

function readLink(name: "pack" | "guide"): string | null {
  const raw =
    name === "pack"
      ? import.meta.env.VITE_STRIPE_PACK_PAYMENT_LINK
      : import.meta.env.VITE_STRIPE_GUIDE_PAYMENT_LINK;
  const value = (raw ?? "").trim();
  if (!value) return null;
  if (!/^https:\/\//.test(value)) return null;
  return value;
}

/** Payment Link URL for a product, or null when checkout is not set up. */
export function getCheckoutUrl(product: CheckoutProduct): string | null {
  return readLink(product);
}

/** True when at least one product has a Payment Link configured. */
export function isCheckoutLive(): boolean {
  return readLink("pack") !== null || readLink("guide") !== null;
}

/**
 * Send the buyer to Stripe to pay for a product.
 * Returns false when no Payment Link is configured, so the caller can show
 * the preview message instead. The caller must already have the disclaimer
 * checkbox ticked before calling this.
 */
export function goToCheckout(product: CheckoutProduct): boolean {
  const url = readLink(product);
  if (!url) return false;
  window.location.href = url;
  return true;
}
