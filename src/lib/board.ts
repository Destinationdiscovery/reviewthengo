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
import type { LaunchAirport } from "@/lib/airport-pages";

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

// Cancelled first, then longest delays: the board order everywhere.
export function sortFlights(flights: Flight[]): Flight[] {
  return [...flights].sort((a, b) =>
    a.status === b.status
      ? (b.delayMinutes ?? 0) - (a.delayMinutes ?? 0)
      : a.status === "cancelled"
        ? -1
        : 1,
  );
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
