import { describe, expect, it } from "vitest";
import { checkerHrefForFlight, type Flight } from "@/lib/board";
import { distanceBandForRoute } from "@/lib/airport-coords";

const am4: Flight = {
  region: "Europe", flight: "AM4", origin: "CDG", destination: "MEX",
  date: "2026-12-18", status: "cancelled", delayMinutes: null,
};

describe("board row to checker link", () => {
  it("AM4 CDG to MEX preloads Step 2 answers and lands on Step 2", () => {
    const href = checkerHrefForFlight(am4);
    expect(href.endsWith("#checker-step-2")).toBe(true);
    const p = new URLSearchParams(href.split("?")[1]!.split("#")[0]);
    expect(p.get("country")).toBe("eu");
    expect(p.get("issue")).toBe("cancel");
    expect(p.get("date")).toBe("2026-12-18");
    expect(p.get("flight")).toBe("AM4");
    expect(p.get("origin")).toBe("CDG");
    expect(p.get("destination")).toBe("MEX");
    expect(p.get("distance")).toBe("long"); // over 3,500 km
    expect(p.get("intra")).toBe("no");
    expect(p.get("passengers")).toBe("1");
    // Only the traveller knows these: never pre-filled.
    expect(p.get("notice")).toBeNull();
    expect(p.get("reroute")).toBeNull();
    expect(p.get("delay")).toBeNull(); // cancelled: arrival delay is theirs
  });

  it("delayed row preloads its arrival delay band", () => {
    const href = checkerHrefForFlight({
      region: "Canada", flight: "AC123", origin: "YYZ", destination: "YVR",
      date: "2026-12-18", status: "delayed", delayMinutes: 400,
    });
    const p = new URLSearchParams(href.split("?")[1]!.split("#")[0]);
    expect(p.get("issue")).toBe("delay");
    expect(p.get("delay")).toBe("6to9");
    expect(p.get("distance")).toBe("medium"); // YYZ to YVR is about 3,350 km
  });

  it("distance bands follow the 1,500 and 3,500 km thresholds", () => {
    expect(distanceBandForRoute("LHR", "CDG")).toBe("short");
    expect(distanceBandForRoute("LHR", "ATH")).toBe("medium");
    expect(distanceBandForRoute("CDG", "MEX")).toBe("long");
    expect(distanceBandForRoute("CDG", "XXX")).toBeNull();
  });
});
