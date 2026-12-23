// Shared daily-board data and row helpers, used by the homepage board,
// /flight-status and the per-airport pages so all three read the same
// verified rows and can never disagree on badges or ordering.
//
// Data flow (docs/daily-board-run.md): the daily sweeps archive one JSON
// day file in public/data/board/ and refresh the bundled copies below
// (scripts/archive-board-day.py). Pages render immediately from the
// bundled latest day, then fetch /data/board/index.json and the newest
// day file, exactly as FlightBoard always has. No per-airport data
// files exist, so nothing goes stale between sweeps.

import latestDay from "@/data/board/latest.json";
import latestIndex from "@/data/board/latest-index.json";
import weekData from "@/data/board/week.json";
import type { LaunchAirport } from "@/lib/airport-pages";
import { distanceBandForRoute, intraEuForRoute } from "@/lib/airport-coords";

export type Flight = {
  region: string;
  flight: string;
  origin: string;
  destination: string;
  date: string;
  status: "delayed" | "cancelled";
  delayMinutes: number | null;
};

export type BoardDay = {
  date: string;
  label: string;
  stats: Record<string, { delayed: number; cancelled: number }>;
  flights: Flight[];
};

export const LATEST_DAY = latestDay as BoardDay;
export const BOARD_DATES = (
  latestIndex.dates?.length ? latestIndex.dates : [LATEST_DAY.date]
) as string[];
export const LAUNCH_AIRPORTS = (latestIndex.airports ?? []) as LaunchAirport[];

export const airportByCode = new Map(
  LAUNCH_AIRPORTS.map((a) => [a.iata, a] as const),
);

export const fmtDelay = (m: number | null) =>
  m == null
    ? "Cancelled"
    : `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m late`;

/* Delay colour coding (Tommy, Dec 18, 2026): red 1 hour, yellow 2 hours,
   green 3 or more hours, purple cancelled. Colour is never the only
   signal, the delay text stays in the badge. */
export const badgeClass = (f: Flight) =>
  f.status === "cancelled"
    ? "board-badge board-badge-cancelled"
    : (f.delayMinutes ?? 0) >= 180
      ? "board-badge board-badge-3h"
      : (f.delayMinutes ?? 0) >= 120
        ? "board-badge board-badge-2h"
        : (f.delayMinutes ?? 0) >= 60
          ? "board-badge board-badge-1h"
          : "board-badge board-badge-under1h";

/* Board order everywhere: longest delays surface first, cancelled flights
   interleaved with them (delayed, cancelled, delayed, cancelled...) so a
   capped list never reads as cancelled-only or delayed-only. Within each
   status, longest delay first; cancelled rows keep their board order. */
export function sortFlights(flights: Flight[]): Flight[] {
  const delayed = flights
    .filter((f) => f.status === "delayed")
    .sort((a, b) => (b.delayMinutes ?? 0) - (a.delayMinutes ?? 0));
  const cancelled = flights.filter((f) => f.status === "cancelled");
  const out: Flight[] = [];
  for (let i = 0; i < Math.max(delayed.length, cancelled.length); i++) {
    const d = delayed[i];
    if (d) out.push(d);
    const c = cancelled[i];
    if (c) out.push(c);
  }
  return out;
}

/* Airline name from the flight-number prefix, for the carriers that
   actually appear on the board. Unknown prefixes return null and the row
   shows the flight number alone, never a guessed airline. */
const AIRLINE_NAMES: Record<string, string> = {
  AA: "American Airlines",
  AC: "Air Canada",
  AF: "Air France",
  AM: "Aeromexico",
  AS: "Alaska Airlines",
  AZ: "ITA Airways",
  B6: "JetBlue",
  BA: "British Airways",
  CA: "Air China",
  CM: "Copa Airlines",
  DE: "Condor",
  DL: "Delta",
  EK: "Emirates",
  EN: "Air Dolomiti",
  F9: "Frontier Airlines",
  FI: "Icelandair",
  FR: "Ryanair",
  HV: "Transavia",
  I2: "Iberia Express",
  IB: "Iberia",
  KL: "KLM",
  LH: "Lufthansa",
  LO: "LOT Polish Airlines",
  LX: "SWISS",
  MQ: "Envoy Air",
  OH: "PSA Airlines",
  OO: "SkyWest Airlines",
  OS: "Austrian Airlines",
  PD: "Porter Airlines",
  QK: "Jazz Aviation",
  RK: "Ryanair UK",
  RV: "Air Canada Rouge",
  SK: "SAS",
  TO: "Transavia France",
  TP: "TAP Air Portugal",
  U2: "easyJet",
  UA: "United Airlines",
  UL: "SriLankan Airlines",
  V7: "Volotea",
  VS: "Virgin Atlantic",
  VY: "Vueling",
  W6: "Wizz Air",
  WN: "Southwest Airlines",
  WS: "WestJet",
  YW: "Air Nostrum",
  "9E": "Endeavor Air",
};

export function airlineNameForFlight(flight: string): string | null {
  const prefix = flight.match(/^[A-Z0-9]{2}/)?.[0];
  return prefix ? (AIRLINE_NAMES[prefix] ?? null) : null;
}

/* Airline compensation pages that already exist. Board rows link the
   airline name there so a traveller who recognizes their flight can read
   that airline's claim path, while "I was on this flight" stays the main
   checker action. Unknown or unpaged carriers stay plain text. */
const AIRLINE_PAGE_HREFS: Record<string, string> = {
  AC: "/air-canada-compensation",
  QK: "/air-canada-compensation",
  RV: "/air-canada-compensation",
  WS: "/westjet-flight-compensation",
  PD: "/porter-flight-compensation",
  FR: "/ryanair-flight-compensation",
  RK: "/ryanair-flight-compensation",
  U2: "/easyjet-flight-compensation",
  BA: "/british-airways-flight-compensation",
  LH: "/lufthansa-flight-compensation",
  AF: "/air-france-flight-compensation",
  KL: "/klm-flight-compensation",
  AA: "/american-airlines-flight-compensation",
  DL: "/delta-flight-compensation",
  UA: "/united-flight-compensation",
};

export function airlinePageHrefForFlight(flight: string): string | null {
  const prefix = flight.match(/^[A-Z0-9]{2}/)?.[0];
  return prefix ? (AIRLINE_PAGE_HREFS[prefix] ?? null) : null;
}

export function flightsForAirport(day: BoardDay, iata: string): Flight[] {
  return sortFlights(day.flights.filter((f) => f.origin === iata));
}

export function airportCounts(day: BoardDay, iata: string) {
  const rows = day.flights.filter((f) => f.origin === iata);
  return {
    total: rows.length,
    cancelled: rows.filter((f) => f.status === "cancelled").length,
    delayed: rows.filter((f) => f.status === "delayed").length,
    delayed3h: rows.filter(
      (f) => f.status === "delayed" && (f.delayMinutes ?? 0) >= 180,
    ).length,
  };
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// "2026-12-18" -> "Dec 18, 2026", parsed by hand so no timezone can
// shift the board date.
export function formatBoardDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d || m < 1 || m > 12) return iso;
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

/* Weekly totals (Tommy, Dec 19 2026): cards default to the last 7
   archived days so they look substantial, labelled with the exact date
   range. Until 7 days are archived the label is "Since <first date>",
   never "today" and never a full week that does not exist yet. */
export const WEEK_DAYS = (weekData.days ?? []) as BoardDay[];
export const WEEK_DATES = (weekData.dates ?? []) as string[];
export const WEEK_FLIGHTS: Flight[] = WEEK_DAYS.flatMap((d) => d.flights);
export const WEEK_IS_FULL = WEEK_DATES.length >= 7;
export function weekRangeLabel(): string {
  const firstDate = WEEK_DATES[0];
  const lastDate = WEEK_DATES[WEEK_DATES.length - 1];
  if (!firstDate || !lastDate) return "";
  const first = formatBoardDate(firstDate);
  const last = formatBoardDate(lastDate);
  return WEEK_IS_FULL
    ? `This week, ${first} to ${last}`
    : `Since ${first}, so far`;
}
export function weeklyRegionStats() {
  const out: Record<string, { delayed: number; cancelled: number }> = {};
  for (const d of WEEK_DAYS)
    for (const [region, s] of Object.entries(d.stats)) {
      const key = region === "USA" ? "US" : region;
      out[key] ??= { delayed: 0, cancelled: 0 };
      out[key].delayed += s.delayed;
      out[key].cancelled += s.cancelled;
    }
  return out;
}
export function weeklyAirportCounts(iata: string) {
  const rows = WEEK_FLIGHTS.filter((f) => f.origin === iata);
  return {
    total: rows.length,
    cancelled: rows.filter((f) => f.status === "cancelled").length,
    delayed: rows.filter((f) => f.status === "delayed").length,
  };
}
export function checkerHrefForFlight(f: Flight): string {
  const origin = airportByCode.get(f.origin);
  const region = origin ? origin.region : f.region === "USA" ? "US" : f.region;
  const country =
    region === "Canada"
      ? "ca"
      : region === "UK"
        ? "uk"
        : region === "US" || region === "USA"
          ? "us"
          : "eu";
  const params = new URLSearchParams({
    country,
    issue: f.status === "cancelled" ? "cancel" : "delay",
    date: f.date,
    from: "board",
    // Flight identity, so the checker can show which flight is being
    // checked and carry it through to the Claim Pack.
    flight: f.flight,
    origin: f.origin,
    destination: f.destination,
    passengers: "1",
  });
  // Pre-load the distance band from the route itself (CDG to MEX is
  // over 3,500 km) so the traveller only answers what the board cannot
  // know: notice and rerouting. Unknown airports leave it unselected.
  const carrier = f.flight.match(/^[A-Z0-9]{2}/)?.[0];
  if (
    country === "ca" &&
    carrier &&
    ["AC", "QK", "RV", "WS", "PD"].includes(carrier)
  ) {
    params.set("size", "large");
  }
  const band = distanceBandForRoute(f.origin, f.destination);
  if (band) params.set("distance", band);
  const intra = intraEuForRoute(f.origin, f.destination);
  if (intra !== null) params.set("intra", intra ? "yes" : "no");
  if (f.status !== "cancelled") {
    const m = f.delayMinutes ?? 0;
    params.set(
      "delay",
      m >= 540
        ? "9plus"
        : m >= 360
          ? "6to9"
          : m >= 240
            ? "4to6"
            : m >= 180
              ? "3to4"
              : "under3",
    );
  }
  // Land on Step 2: Step 1 is already answered by the board row.
  return `/claim-checker?${params.toString()}#checker-step-2`;
}
