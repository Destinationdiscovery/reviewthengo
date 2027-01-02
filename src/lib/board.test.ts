import { describe, expect, it } from "vitest";
import { airlineNameForFlight, checkerHrefForFlight, sortFlights, type Flight } from "@/lib/board";
import { distanceBandForRoute } from "@/lib/airport-coords";

const am4: Flight = {
  region: "Europe", flight: "AM4", origin: "CDG", destination: "MEX",
  date: "2026-12-18", status: "cancelled", delayMinutes: null,
};

describe("board row to airline guide link", () => {
  it("unknown airline goes home to choose airline", () => {
    expect(checkerHrefForFlight(am4)).toBe("/");
  });
  it("known airline opens that airline guide", () => {
    expect(checkerHrefForFlight({ region: "Canada", flight: "AC123", origin: "YYZ", destination: "YVR", date: "2026-12-18", status: "delayed", delayMinutes: 400 })).toBe("/air-canada-compensation");
  });
  it("distance bands follow the 1,500 and 3,500 km thresholds", () => {
    expect(distanceBandForRoute("LHR", "CDG")).toBe("short");
    expect(distanceBandForRoute("LHR", "ATH")).toBe("medium");
    expect(distanceBandForRoute("CDG", "MEX")).toBe("long");
    expect(distanceBandForRoute("CDG", "XXX")).toBeNull();
  });
});

describe("board ordering and airline names", () => {
  const row = (flight: string, status: Flight["status"], delayMinutes: number | null): Flight => ({
    region: "US", flight, origin: "DFW", destination: "LAX",
    date: "2026-12-19", status, delayMinutes,
  });

  it("surfaces the longest delay first and interleaves cancelled flights", () => {
    const sorted = sortFlights([
      row("AA1", "cancelled", null),
      row("AA2", "delayed", 200),
      row("AA3", "cancelled", null),
      row("AA4", "delayed", 1409),
      row("AA5", "delayed", 400),
    ]);
    expect(sorted.map((f) => f.flight)).toEqual(["AA4", "AA1", "AA5", "AA3", "AA2"]);
  });

  it("names known airlines from the flight prefix and never guesses", () => {
    expect(airlineNameForFlight("AC181")).toBe("Air Canada");
    expect(airlineNameForFlight("WS123")).toBe("WestJet");
    expect(airlineNameForFlight("PD585")).toBe("Porter Airlines");
    expect(airlineNameForFlight("ZZ999")).toBeNull();
  });
});
