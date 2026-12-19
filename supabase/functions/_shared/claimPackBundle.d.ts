// Types for claimPackBundle.js, generated from src/lib/claim-pack/edge.ts.
export type PackCheckoutTier = "claim-pack" | "claim-pack-premium";
export type PackInputsCheck =
  | { ok: true }
  | { ok: false; reason: "pack_details_invalid" | "pack_not_eligible" };
export function buildPackArchive(
  tier: PackCheckoutTier,
  rawInputs: unknown,
  today?: string,
): { bytes: Uint8Array; fileNames: string[] };
export function checkPackInputs(
  tier: PackCheckoutTier,
  rawInputs: unknown,
  today?: string,
): PackInputsCheck;
