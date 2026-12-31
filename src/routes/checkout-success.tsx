// Stripe Checkout success landing page. Polls the download-pack function
// for the order status (the webhook may land a few seconds after the
// redirect) and shows the download button as soon as payment is confirmed.
// The emailed link is the durable copy; this page is the fast path.

import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { fetchCheckoutStatus, type CheckoutStatus } from "@/lib/stripe";
import { trackSiteEvent } from "@/lib/site";
import toolsCss from "../tools.css?url";

export const Route = createFileRoute("/checkout-success")({
  head: () =>
    pageHead({
      title: "Payment received: your Claim Pack | ReviewThenGo",
      description:
        "Your ReviewThenGo Claim Pack payment is confirmed here, with your download link and a copy by email.",
      path: "/checkout-success",
      modified: "2026-12-18",
      css: toolsCss,
      noindex: true,
    }),
  component: CheckoutSuccessPage,
});

function CheckoutSuccessPage() {
  const [status, setStatus] = useState<CheckoutStatus | null>(null);
  const [gaveUp, setGaveUp] = useState(false);
  const [purchaseTracked, setPurchaseTracked] = useState(false);

  useEffect(() => {
    const sessionId = new URLSearchParams(window.location.search).get(
      "session_id",
    );
    if (!sessionId) {
      setGaveUp(true);
      return;
    }
    let cancelled = false;
    let attempts = 0;
    async function poll() {
      attempts += 1;
      try {
        const next = await fetchCheckoutStatus(sessionId as string);
        if (cancelled) return;
        setStatus(next);
        if (next.status !== "pending") return;
      } catch {
        // Keep polling; the webhook may not have landed yet.
      }
      if (attempts >= 15) {
        if (!cancelled) setGaveUp(true);
        return;
      }
      setTimeout(poll, 2000);
    }
    void poll();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (status?.status === "paid" && !purchaseTracked) {
      setPurchaseTracked(true);
      try {
        if (sessionStorage.getItem("rtg_purchase_tracked") === "1") return;
        sessionStorage.setItem("rtg_purchase_tracked", "1");
      } catch { /* ignore */ }
      trackSiteEvent("purchase", { currency: "USD", value: 29, items: [{ item_id: "denial-pack", item_name: "Denial and Escalation Pack", price: 29, quantity: 1 }] });
    }
  }, [status, purchaseTracked]);

  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Claim Pack</p>
        <h1>{status?.status === "paid" ? "Thank you. Payment received." : "Confirming your payment."}</h1>
        {status?.status === "paid" ? (
          <>
            <p className="lede">
              Your pack is ready. We have also emailed your download link, so
              check your inbox (and spam folder) for the copy that lasts 7 days
              and up to 5 downloads.
            </p>
            {status.token ? (
              <p>
                <a href={`/pack-download?token=${status.token}`}>
                  Download your pack now
                </a>
              </p>
            ) : (
              <p className="lede">
                Use the download link in your email to get your pack.
              </p>
            )}
          </>
        ) : gaveUp ? (
          <p className="lede">
            Your payment is still being confirmed. Your download link will
            arrive by email shortly. If it does not arrive within an hour,
            contact reviewthengo@gmail.com and we will sort it out.
          </p>
        ) : (
          <p className="lede">Confirming your payment, one moment...</p>
        )}
        <p className="hint">
          General information only, not legal advice. The airline decides your
          claim.
        </p>
      </div>
    </main>
  );
}
