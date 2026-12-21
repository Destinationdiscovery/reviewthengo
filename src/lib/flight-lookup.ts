// Real flight-number lookup against our own verified board archive.
//
// Honesty rules (Tommy, Dec 20 2026): this searches only the archived
// board day files in public/data/board/ (coverage starts Dec 18, 2026,
// a verified floor, not a census). It is not a live or historical
// external flight check, and no paid API is used. The day file is
// fetched and matched in the browser, so the flight number itself is
// never sent anywhere. A flight that is not found may still qualify;
// the checker then runs on the traveller's own answers.

import { distanceBandForRoute, intraEuForRoute } from "@/lib/airport-coords";
import type { Country, DelayBand, Distance, Issue } from "@/lib/checker";

// First day in the verified board archive. Flights before this date
// are not in the lookup and will not be added to it, so the checker
// date-gates them with a final message instead of a predictable
// not-found. The claim itself can still be checked by hand.
export const ARCHIVE_START = "2026-12-18";

export function isBeforeArchive(date: string): boolean {
  return Boolean(date) && date < ARCHIVE_START;
}

export type ArchivedFlight = {
  region: string;
  flight: string;
  origin: string;
  destination: string;
  date: string;
  status: "delayed" | "cancelled";
  delayMinutes: number | null;
};

export type BoardIndex = {
  dates: string[];
  airports?: { iata: string; region: string }[];
};

// "ac 123", "AC-123", "ac123" all mean the same flight.
export function normalizeFlightNumber(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export function findArchivedFlights(
  flights: ArchivedFlight[],
  flightNumber: string,
  date: string,
): ArchivedFlight[] {
  const wanted = normalizeFlightNumber(flightNumber);
  if (!wanted || !date) return [];
  return flights.filter(
    (f) => f.date === date && normalizeFlightNumber(f.flight) === wanted,
  );
}

export type LookupPrefill = {
  country: Country;
  issue: Issue;
  flightDate: string;
  delay: DelayBand;
  distance: Distance;
  intraRegion: boolean | null;
};

function countryForFlight(f: ArchivedFlight, index?: BoardIndex | null): Country {
  const originRegion = index?.airports?.find((a) => a.iata === f.origin)?.region;
  const region = originRegion ?? (f.region === "USA" ? "US" : f.region);
  return region === "Canada" ? "ca" : region === "UK" ? "uk" : region === "US" ? "us" : "eu";
}

export function prefillForArchivedFlight(
  f: ArchivedFlight,
  index?: BoardIndex | null,
): LookupPrefill {
  const m = f.delayMinutes ?? 0;
  return {
    country: countryForFlight(f, index),
    issue: f.status === "cancelled" ? "cancel" : "delay",
    flightDate: f.date,
    // Cancelled flights never get an arrival-delay answer (Dec 20 fix);
    // notice and rerouting stay for the traveller to answer.
    delay:
      f.status === "cancelled"
        ? "unsure"
        : m >= 540
          ? "9plus"
          : m >= 360
            ? "6to9"
            : m >= 240
              ? "4to6"
              : m >= 180
                ? "3to4"
                : "under3",
    distance: distanceBandForRoute(f.origin, f.destination) ?? "unsure",
    intraRegion: intraEuForRoute(f.origin, f.destination),
  };
}

export type LookupOutcome =
  | { kind: "found"; matches: ArchivedFlight[]; index: BoardIndex }
  | { kind: "not-found"; index: BoardIndex }
  | { kind: "error" };

// Fetch the archive index, then only the requested day file. A date
// before ARCHIVE_START is date-gated by the caller and never fetched;
// a date outside the archive is an honest not-found, never an
// external check.
export async function lookupArchivedFlight(
  flightNumber: string,
  date: string,
  fetchFn: typeof fetch = fetch,
): Promise<LookupOutcome> {
  try {
    const indexRes = await fetchFn("/data/board/index.json");
    if (!indexRes.ok) return { kind: "error" };
    const index = (await indexRes.json()) as BoardIndex;
    if (!Array.isArray(index.dates)) return { kind: "error" };
    if (!index.dates.includes(date)) return { kind: "not-found", index };
    const dayRes = await fetchFn(`/data/board/${date}.json`);
    if (!dayRes.ok) return { kind: "error" };
    const day = (await dayRes.json()) as { flights?: ArchivedFlight[] };
    const matches = findArchivedFlights(day.flights ?? [], flightNumber, date);
    return matches.length
      ? { kind: "found", matches, index }
      : { kind: "not-found", index };
  } catch {
    return { kind: "error" };
  }
}
