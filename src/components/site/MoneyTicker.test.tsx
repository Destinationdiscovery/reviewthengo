import { describe, expect, it } from "vitest";
import { unclaimedToday } from "./MoneyTicker";

describe("unclaimedToday", () => {
  it("is zero at Toronto midnight and ticks $172/sec", () => {
    // 2026-12-22T05:00:00Z is midnight EST in Toronto.
    expect(unclaimedToday(new Date("2026-12-22T05:00:00Z"))).toBe(0);
    expect(unclaimedToday(new Date("2026-12-22T05:00:01Z"))).toBe(172);
    expect(unclaimedToday(new Date("2026-12-22T06:00:00Z"))).toBe(172 * 3600);
  });

  it("reaches about $15 million by end of Toronto day", () => {
    // 2026-12-22T04:59:59Z is 23:59:59 EST Dec 21 in Toronto.
    expect(unclaimedToday(new Date("2026-12-22T04:59:59Z"))).toBe(
      172 * 86399,
    );
  });
});
