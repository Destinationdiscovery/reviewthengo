import { describe, expect, it } from "vitest";
import { DISRUPTION_EVENTS, findDisruption } from "./disruptions";
describe("disruption template registry", () => {
  it("has no fake event page", () => {
    expect(DISRUPTION_EVENTS).toEqual([]);
    expect(findDisruption("example-storm")).toBeUndefined();
  });
});
