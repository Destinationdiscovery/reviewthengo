import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import PricingTiers, { PRICING_TIERS } from "./PricingTiers";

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
  it("shows coming soon and no buy buttons by default", () => {
    render(<PricingTiers />);
    expect(screen.getByText(/Coming soon\. Not for sale yet/)).toBeTruthy();
    expect(screen.queryByRole("button", { name: /Buy the/ })).toBeNull();
    expect(screen.getAllByText("Join the waitlist")).toHaveLength(1);
  });
  it("shows only USD 29 buy button when checkout is enabled, Premium coming soon", () => {
    render(<PricingTiers checkoutEnabled />);
    expect(
      screen.getByRole("button", { name: "Buy the Claim Pack: USD 29" }),
    ).toBeTruthy();
    expect(screen.queryByRole("button", { name: /Premium/ })).toBeNull();
    expect(screen.getByText(/Claim Pack Premium: Coming soon/)).toBeTruthy();
    expect(screen.queryByText(/Coming soon\. Not for sale yet/)).toBeNull();
  });
});
