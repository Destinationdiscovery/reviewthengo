import { describe, expect, it } from "vitest";

import {
  airportDescription,
  airportPath,
  airportSlug,
  airportTitle,
  findAirport,
  shortAirportName,
} from "@/lib/airport-pages";
import { LAUNCH_AIRPORTS, LATEST_DAY, flightsForAirport } from "@/lib/board";

const byCode = (code: string) => LAUNCH_AIRPORTS.find((a) => a.iata === code)!;

describe("airport pages", () => {
  it("covers all 54 launch airports with unique canonical paths", () => {
    expect(LAUNCH_AIRPORTS).toHaveLength(54);
    const paths = LAUNCH_AIRPORTS.map(airportPath);
    expect(new Set(paths).size).toBe(54);
    for (const path of paths) expect(path).toMatch(/^\/flights\/[a-z0-9-]+$/);
  });

  it("builds keyword slugs from the airport name and code", () => {
    expect(airportPath(byCode("YYZ"))).toBe("/flights/toronto-pearson-yyz");
    expect(airportPath(byCode("LHR"))).toBe("/flights/london-heathrow-lhr");
    expect(airportPath(byCode("JFK"))).toBe("/flights/john-f-kennedy-jfk");
    expect(airportPath(byCode("ORD"))).toBe("/flights/chicago-ohare-ord");
    expect(shortAirportName(byCode("AMS"))).toBe("Amsterdam Schiphol");
  });

  it("resolves canonical slugs and bare codes, rejects unknown airports", () => {
    expect(findAirport("toronto-pearson-yyz", LAUNCH_AIRPORTS)?.iata).toBe(
      "YYZ",
    );
    expect(findAirport("yyz", LAUNCH_AIRPORTS)?.iata).toBe("YYZ");
    expect(findAirport("pearson-yyz", LAUNCH_AIRPORTS)?.iata).toBe("YYZ");
    expect(findAirport("not-an-airport-zzz", LAUNCH_AIRPORTS)).toBeUndefined();
    expect(airportSlug(byCode("YYZ"))).toBe("toronto-pearson-yyz");
  });

  it("titles and descriptions target delayed and cancelled searches", () => {
    expect(airportTitle(byCode("LHR"))).toBe(
      "London Heathrow (LHR) Delayed & Cancelled Flights Today",
    );
    const description = airportDescription(byCode("YYZ"));
    expect(description).toContain("Toronto Pearson (YYZ)");
    expect(description).toContain("may be owed");
    expect(description).toContain("No payout is promised");
    // Every airport snippet fits Google lengths, country wording only.
    for (const airport of LAUNCH_AIRPORTS) {
      expect(airportTitle(airport).length).toBeLessThanOrEqual(60);
      expect(airportDescription(airport).length).toBeLessThanOrEqual(160);
      expect(airportTitle(airport)).not.toMatch(/EU261|UK261|APPR|US DOT/);
      expect(airportDescription(airport)).not.toMatch(
        /EU261|UK261|APPR|US DOT/,
      );
    }
  });

  it("filters board rows to the departure airport, longest delay first", () => {
    for (const airport of LAUNCH_AIRPORTS) {
      const rows = flightsForAirport(LATEST_DAY, airport.iata);
      expect(rows.every((f) => f.origin === airport.iata)).toBe(true);
      // Delayed rows are longest-first and interleaved with cancelled rows,
      // so a capped list shows both kinds (Dec 20, 2026 board fix).
      const delays = rows
        .filter((f) => f.status === "delayed")
        .map((f) => f.delayMinutes ?? 0);
      expect(delays).toEqual([...delays].sort((a, b) => b - a));
      if (delays.length > 0) expect(rows[0]?.status).toBe("delayed");
    }
  });
});
