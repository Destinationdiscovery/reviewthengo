import { describe, it, expect } from "vitest";
import { calculateDeadline } from "./deadline";
describe("deadline calculator", () => {
  it("Canada 1 year and 30 day clock", () => {
    const r = calculateDeadline({
      country: "ca",
      flightDate: "2026-12-31",
      claimSentDate: "2027-01-10",
    });
    expect(r.claimBy).toContain("December 31, 2027");
    expect(r.airlineReplyBy).toContain("February 9, 2027");
  });
  it("EU warns not false precision", () => {
    expect(
      calculateDeadline({ country: "eu", flightDate: "2026-01-01" }).warning,
    ).toMatch(/national law/);
  });
});

describe("deadline edges", () => {
  it("clamps leap day and rejects invalid dates", () => {
    expect(
      calculateDeadline({ country: "ca", flightDate: "2024-02-29" }).claimBy,
    ).toContain("2025");
    expect(
      calculateDeadline({ country: "ca", flightDate: "2026-02-31" }).claimBy,
    ).toBeNull();
  });
});
