import { describe, expect, it } from "vitest";
import { currentTickerItems, type NewsTickerItem } from "./NewsTicker";

const item = (id: string, observedAt: string, expiresAt: string): NewsTickerItem => ({
  id, headline: id, text: id, source: "Source", sourceUrl: "https://example.com", observedAt, expiresAt,
});

describe("currentTickerItems", () => {
  it("keeps current items and drops stale or future claims", () => {
    const now = new Date("2026-12-25T18:00:00Z");
    expect(currentTickerItems([
      item("current", "2026-12-25T16:15:00Z", "2026-12-26T00:00:00Z"),
      item("stale", "2026-12-24T16:15:00Z", "2026-12-25T17:00:00Z"),
      item("future", "2026-12-25T19:00:00Z", "2026-12-26T00:00:00Z"),
    ], now).map((entry) => entry.id)).toEqual(["current"]);
  });
});
