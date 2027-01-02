import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import ClaimPackCTA from "./ClaimPackCTA";

describe("Claim Pack CTA", () => {
  it("closed: airline guide solid, pack coming soon, no buy", () => {
    render(<ClaimPackCTA source="test" checkoutVisible={false} />);
    expect(screen.getByText("Choose your airline")).toBeTruthy();
    expect(screen.getByText("See what is coming")).toBeTruthy();
    expect(screen.getByText(/final delivery test/)).toBeTruthy();
    expect(screen.queryByText(/Get the Claim Pack/)).toBeNull();
  });
  it("open: denial pack USD 29 per booking, no Premium, no payout promise", () => {
    render(<ClaimPackCTA source="test" checkoutVisible />);
    expect(screen.getByText("Get the Denial Pack: USD 29 per booking")).toBeTruthy();
    expect(screen.queryByText(/Premium/)).toBeNull();
    expect(screen.getByText(/no payout promised/i)).toBeTruthy();
    expect(screen.getByText(/denial step/)).toBeTruthy();
    expect(screen.queryByText(/exact flight/)).toBeNull();
  });
});
