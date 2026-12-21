import { describe, expect, it, vi } from "vitest";
import {
  ARCHIVE_START,
  findArchivedFlights,
  isBeforeArchive,
  lookupArchivedFlight,
  normalizeFlightNumber,
  prefillForArchivedFlight,
  type ArchivedFlight,
} from "@/lib/flight-lookup";

const am4: ArchivedFlight = {
  region: "Europe", flight: "AM4", origin: "CDG", destination: "MEX",
  date: "2026-12-18", status: "cancelled", delayMinutes: null,
};
const delayed: ArchivedFlight = {
  region: "Canada", flight: "AC123", origin: "YYZ", destination: "YVR",
  date: "2026-12-18", status: "delayed", delayMinutes: 400,
};

describe("flight-number lookup in the board archive", () => {
  it("normalizes spaces, case and dashes", () => {
    expect(normalizeFlightNumber(" ac 123 ")).toBe("AC123");
    expect(normalizeFlightNumber("ac-123")).toBe("AC123");
    expect(findArchivedFlights([delayed], "ac 123", "2026-12-18")).toEqual([delayed]);
    expect(findArchivedFlights([delayed], "AC123", "2026-06-18")).toEqual([]);
  });

  it("cancelled prefill sets no arrival delay; delayed prefill sets its band", () => {
    const c = prefillForArchivedFlight(am4);
    expect(c).toMatchObject({ country: "eu", issue: "cancel", distance: "long", intraRegion: false });
    expect(c.delay).toBe("unsure");
    expect(prefillForArchivedFlight(delayed)).toMatchObject({
      country: "ca", issue: "delay", delay: "6to9",
    });
  });

  it("a date before coverage is not-found and fetches no day file", async () => {
    const fetchFn = vi.fn(async () => ({
      ok: true,
      json: async () => ({ dates: ["2026-12-18", "2026-12-19"], airports: [] }),
    })) as unknown as typeof fetch;
    const out = await lookupArchivedFlight("AC123", "2026-06-18", fetchFn);
    expect(out.kind).toBe("not-found");
    expect(fetchFn).toHaveBeenCalledTimes(1);
  });

  it("finds a verified flight in its archived day file", async () => {
    const fetchFn = vi.fn(async (url: string) => ({
      ok: true,
      json: async () =>
        url.includes("index")
          ? { dates: ["2026-12-18"], airports: [] }
          : { flights: [am4, delayed] },
    })) as unknown as typeof fetch;
    const out = await lookupArchivedFlight("am 4", "2026-12-18", fetchFn);
    expect(out.kind).toBe("found");
    if (out.kind === "found") expect(out.matches).toEqual([am4]);
  });
});

describe("archive date gate", () => {
  it("Dec 18, 2026 is the first archive day, earlier dates are gated", () => {
    expect(ARCHIVE_START).toBe("2026-12-18");
    expect(isBeforeArchive("2026-06-18")).toBe(true);
    expect(isBeforeArchive("2026-12-17")).toBe(true);
    expect(isBeforeArchive("2026-12-18")).toBe(false);
    expect(isBeforeArchive("2026-12-19")).toBe(false);
    expect(isBeforeArchive("")).toBe(false);
  });
});
