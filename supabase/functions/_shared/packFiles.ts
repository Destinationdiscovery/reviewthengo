// Generate a paid order's Claim Pack and store it in the private
// claim-packs bucket. Called by the webhook right after payment, and again
// by download-pack if the file is still missing, so a failed first attempt
// heals itself. Returns the storage path, or null when the order is not
// paid or the pack could not be generated (downloads then answer
// pack_not_ready and no download is counted).

// @deno-types="./claimPackBundle.d.ts"
import { buildPackArchive } from "./claimPackBundle.js";
import { isCheckoutTier } from "./checkout.ts";
import type { serviceClient } from "./stripeEdge.ts";

export const PACK_FILE_NAME = "reviewthengo-claim-pack.zip";

export async function ensurePackFile(
  supabase: ReturnType<typeof serviceClient>,
  orderId: string,
): Promise<string | null> {
  const { data: order } = await supabase
    .from("orders")
    .select("id, tier, status, pack_inputs, pack_storage_path")
    .eq("id", orderId)
    .maybeSingle();
  if (!order || order.status !== "paid" || !isCheckoutTier(order.tier)) {
    return null;
  }
  if (order.pack_storage_path) return order.pack_storage_path;

  let bytes: Uint8Array;
  try {
    bytes = buildPackArchive(order.tier, order.pack_inputs).bytes;
  } catch (err) {
    // Message only: never log the buyer's answers.
    console.error(
      `Pack generation failed for order ${order.id}:`,
      err instanceof Error ? err.message : "unknown error",
    );
    return null;
  }

  const path = `${order.id}/${PACK_FILE_NAME}`;
  const { error: uploadError } = await supabase.storage
    .from("claim-packs")
    .upload(path, bytes, { contentType: "application/zip", upsert: true });
  if (uploadError) {
    console.error(`Pack upload failed for order ${order.id}:`, uploadError.message);
    return null;
  }
  const { error: updateError } = await supabase
    .from("orders")
    .update({ pack_storage_path: path, updated_at: new Date().toISOString() })
    .eq("id", order.id);
  if (updateError) {
    console.error(`Pack path save failed for order ${order.id}:`, updateError.message);
    return null;
  }
  return path;
}
