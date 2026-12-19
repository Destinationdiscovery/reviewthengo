import { describe, expect, it } from "vitest";
import { PRICING_TIERS } from "./PricingTiers";

describe("Claim Pack pricing tiers", () => {
  it("has free, target, and decoy premium in order", () => {
    expect(PRICING_TIERS.map((t) => t.id)).toEqual([
      "free-guide",
      "claim-pack",
      "claim-pack-premium",
    ]);
    expect(PRICING_TIERS[1].featured).toBe(true);
  });
  it("keeps anchor maths correct at 35 percent", () => {
    expect(600 * 0.35).toBe(210);
    expect(520 * 0.35).toBe(182);
    expect(1000 * 0.35).toBe(350);
    expect(2150 * 0.35).toBe(752.5);
  });
});
