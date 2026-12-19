import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { startClaimPackCheckout } from "./claim-pack-orders.server";

const ALLOWED_ORIGIN =
  /^https:\/\/([a-z0-9-]+\.)*(reviewthengo\.com|lovable\.app|lovableproject\.com)$|^http:\/\/localhost(:\d+)?$/;

const checkoutInput = z.object({
  tier: z.literal("claim-pack"), // Premium is coming soon and cannot be sold
  packInputs: z.record(z.unknown()),
  origin: z.string().max(200).regex(ALLOWED_ORIGIN),
  environment: z.enum(["sandbox", "live"]),
});

/**
 * Start an embedded checkout for the Claim Pack. Refuses unless the
 * CHECKOUT_ENABLED secret is "true" and the pack can be generated from the
 * buyer's answers, so nobody pays for a pack that cannot be written.
 */
export const createClaimPackCheckout = createServerFn({ method: "POST" })
  .inputValidator((data) => checkoutInput.parse(data))
  .handler(async ({ data }) => startClaimPackCheckout(data));
