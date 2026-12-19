// Payment notifications from the payment provider. Public by design: the
// caller is verified by the signature on every request, never by a session.
import { createFileRoute } from "@tanstack/react-router";
import { handleClaimPackEvent } from "@/lib/claim-pack-orders.server";
import { type StripeEnv, type WebhookEvent, verifyWebhook } from "@/lib/stripe.server";

export const Route = createFileRoute("/api/public/payments/webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const rawEnv = new URL(request.url).searchParams.get("env");
        if (rawEnv !== "sandbox" && rawEnv !== "live") {
          console.error("Webhook received with invalid or missing env:", rawEnv);
          return Response.json({ received: true, ignored: "invalid env" });
        }
        const env: StripeEnv = rawEnv;
        let event: WebhookEvent;
        try {
          event = await verifyWebhook(request, env);
        } catch (e) {
          console.error("Webhook rejected:", e instanceof Error ? e.message : e);
          return new Response("Invalid signature", { status: 400 });
        }
        try {
          const result = await handleClaimPackEvent(event, env);
          return Response.json({ received: true, ...result });
        } catch (e) {
          // Non-200 makes the provider retry; the event stays unprocessed so
          // the retry runs again instead of being treated as a duplicate.
          console.error(
            `Webhook ${event.type} ${event.id} failed:`,
            e instanceof Error ? e.message : e,
          );
          return new Response("Webhook processing failed", { status: 500 });
        }
      },
    },
  },
});
