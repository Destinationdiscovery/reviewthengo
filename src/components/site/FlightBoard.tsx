import { useEffect, useMemo, useState } from "react";
import {
  BoardAmounts,
  BoardCheckerCta,
  BoardFlightList,
  BoardLegend,
} from "@/components/site/BoardRows";
import {
  BOARD_DATES,
  LAUNCH_AIRPORTS,
  LATEST_DAY,
  WEEK_DATES,
  WEEK_FLIGHTS,
  formatBoardDate,
  sortFlights,
  weekRangeLabel,
  weeklyRegionStats,
  type BoardDay,
} from "@/lib/board";
import { trackSiteEvent } from "@/lib/site";
import FlightSearch from "@/components/site/FlightSearch";

/* Daily cancelled and delayed flight tracking board.
   Archive model (no paid API): one JSON file per day in
   public/data/board/YYYY-MM-DD.json, listed in public/data/board/index.json
   with the launch airport list. The latest day is also bundled from
   src/data/board/latest.json so the first screen renders with real numbers
   and flights immediately, before any fetch. Tomorrow's update = add the
   new day file, add its date to index.json, and refresh the bundled latest
   files (scripts/archive-board-day.py does all three). Search back grows
   one archived day at a time, toward compensation deadlines (Canada 1 year,
   UK up to 6 years, Europe national limits, USA refund rules).
   Row markup, badges and ordering live in BoardRows/board.ts, shared with
   the per-airport pages under /flights/.

   Defaults (Dec 20, 2026 flow fix): the board opens on the latest archived
   day, labelled prominently, with the Delayed / Cancelled / All toggle and
   the money line above the rows. Longest delays surface first, cancelled
   flights interleaved. The homepage variant caps the rows and repeats a
   slim checker call to action; /flight-status is the full operational
   board. Every count is labelled with its scope (day or archive range,
   region, airport) so totals never look like they disagree. */

const REGIONS = [
  { key: "Europe", label: "Europe", img: "/img/board/europe.jpg", alt: "Amsterdam Schiphol airport" },
  { key: "UK", label: "UK", img: "/img/board/uk.jpg", alt: "London Heathrow airport" },
  { key: "Canada", label: "Canada", img: "/img/board/canada.jpg", alt: "Toronto Pearson airport" },
  { key: "US", label: "USA", img: "/img/board/usa.jpg", alt: "New York JFK airport" },
];

type StatusFilter = "delayed" | "cancelled" | "all" | "delayed3h";

const STATUS_FILTERS: { key: StatusFilter; label: string }[] = [
  { key: "delayed", label: "Delayed" },
  { key: "cancelled", label: "Cancelled" },
  { key: "all", label: "All" },
  { key: "delayed3h", label: "Delayed 3h+" },
];

export default function FlightBoard({
  variant = "status",
}: {
  variant?: "home" | "status";
}) {
  const rowCap = variant === "home" ? 12 : 60;
  const [dates, setDates] = useState<string[]>(BOARD_DATES);
  const [airports, setAirports] = useState(LAUNCH_AIRPORTS);
  const [date, setDate] = useState(BOARD_DATES[BOARD_DATES.length - 1]);
  const [airport, setAirport] = useState("");
  const [region, setRegion] = useState("");
  const [day, setDay] = useState<BoardDay | null>(LATEST_DAY);
  const [latestDay, setLatestDay] = useState<BoardDay>(LATEST_DAY);
  const [error, setError] = useState("");
  // Latest archived day first. The archive range is one tap away.
  const [range, setRange] = useState<"week" | "day">("day");
  const [status, setStatus] = useState<StatusFilter>("all");

  useEffect(() => {
    fetch("/data/board/index.json").then((r) => r.json()).then((j) => {
      if (j.dates?.length) { setDates(j.dates); setDate(j.dates[j.dates.length - 1]); }
      if (j.airports?.length) setAirports(j.airports);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    if (date === LATEST_DAY.date) { setDay(LATEST_DAY); setError(""); return; }
    setError("");
    fetch(`/data/board/${date}.json`).then((r) => {
      if (!r.ok) throw new Error("none");
      return r.json();
    }).then(setDay).catch(() => { setDay(null); setError("No board archived for that date yet. The archive starts Dec 18, 2026 and grows daily. You can still check a past flight in the free checker."); });
  }, [date]);

  const latestDate = dates[dates.length - 1] ?? LATEST_DAY.date;
  // Keep the prominent latest-board counts on the newest fetched day, even
  // after the visitor opens an older archive date.
  useEffect(() => {
    if (day && day.date === latestDate) setLatestDay(day);
  }, [day, latestDate]);
  const isLatest = range === "day" && date === latestDate;

  // Counts follow the current range, region and airport, before the status
  // filter, so each toggle shows what picking it would give.
  const inRange = useMemo(() => {
    const source = range === "week" ? WEEK_FLIGHTS : (day?.flights ?? []);
    return source.filter(
      (f) =>
        (!airport || f.origin === airport) &&
        (!region || (f.region === "USA" ? "US" : f.region) === region),
    );
  }, [day, airport, region, range]);
  const statusCounts = {
    all: inRange.length,
    cancelled: inRange.filter((f) => f.status === "cancelled").length,
    delayed: inRange.filter((f) => f.status === "delayed").length,
    delayed3h: inRange.filter(
      (f) => f.status === "delayed" && (f.delayMinutes ?? 0) >= 180,
    ).length,
  };
  const flights = useMemo(
    () =>
      sortFlights(
        inRange.filter((f) =>
          status === "all"
            ? true
            : status === "delayed3h"
              ? f.status === "delayed" && (f.delayMinutes ?? 0) >= 180
              : f.status === status,
        ),
      ),
    [inRange, status],
  );
  const weekStats = weeklyRegionStats();
  const stats = range === "week" ? weekStats : day?.stats;
  const rangeLabel = range === "week"
    ? weekRangeLabel()
    : day ? formatBoardDate(day.date) : formatBoardDate(date ?? "");
  const scopeLabel = [
    range === "week" ? rangeLabel : `${isLatest ? "Latest board, " : ""}${rangeLabel}`,
    region ? REGIONS.find((r) => r.key === region)?.label : "all regions",
    airport ? `departing ${airport}` : "all departure airports",
  ].join(" · ");
  const shown = flights.slice(0, rowCap);

  return (
    <section className="flight-board" aria-label="Daily cancelled and delayed flight tracking">
      <p className="board-first-money" style={{ marginBottom: 12 }}>
        Latest board: {formatBoardDate(latestDate)} ·{" "}
        {latestDay.flights.length} verified flights (
        {latestDay.flights.filter((f) => f.status === "cancelled").length}{" "}
        cancelled ·{" "}
        {latestDay.flights.filter((f) => f.status === "delayed").length}{" "}
        delayed)
      </p>
      <FlightSearch />
      <BoardAmounts />

      <div className="board-range" role="group" aria-label="Show delayed, cancelled, or all flights" style={{ marginTop: 16 }}>
        {STATUS_FILTERS.map((f) => (
          <button key={f.key} type="button" aria-pressed={status === f.key}
            className={status === f.key ? "search-chip active" : "search-chip"}
            onClick={() => { setStatus(f.key); trackSiteEvent("board_filter", { filter: f.key }); }}>
            {f.label} ({statusCounts[f.key]})
          </button>
        ))}
        <span className="board-range-label">Counts: {scopeLabel}</span>
      </div>

      <div className="board-range" role="group" aria-label="Board range">
        <button type="button" aria-pressed={range === "day"}
          className={range === "day" ? "search-chip active" : "search-chip"}
          onClick={() => { setRange("day"); setDate(latestDate); trackSiteEvent("board_filter", { filter: "range_latest_day" }); }}>
          Latest day ({formatBoardDate(latestDate)})
        </button>
        <button type="button" aria-pressed={range === "week"}
          className={range === "week" ? "search-chip active" : "search-chip"}
          onClick={() => { setRange("week"); trackSiteEvent("board_filter", { filter: "range_week" }); }}>
          {WEEK_DATES.length >= 7 ? "This week" : `Since ${WEEK_DATES[0] ? formatBoardDate(WEEK_DATES[0]) : ""}`}
        </button>
        <span className="board-range-label">
          Showing {rangeLabel} · verified flights only
        </span>
      </div>

      <p className="board-note">
        Region counts below are for {rangeLabel}. Tap a region card to filter
        the rows to that region; tap it again to clear.
      </p>
      <div className="board-stats">
        {REGIONS.map((r) => (
          <button
            key={r.key}
            type="button"
            aria-pressed={region === r.key}
            aria-label={`Filter rows to ${r.label}: ${stats?.[r.key]?.delayed ?? 0} delayed, ${stats?.[r.key]?.cancelled ?? 0} cancelled, ${rangeLabel}`}
            className="board-stat"
            style={{
              border: region === r.key ? "3px solid var(--accent, #E8641E)" : "none",
              padding: 0,
              cursor: "pointer",
              textAlign: "left",
              font: "inherit",
            }}
            onClick={() => {
              setRegion(region === r.key ? "" : r.key);
              trackSiteEvent("board_filter", { filter: `region_${r.key}` });
            }}
          >
            <img src={r.img} alt={r.alt} />
            <div className="board-stat-shade" />
            <div className="board-stat-body">
              <strong>{r.label}{region === r.key ? " · showing" : ""}</strong>
              <div className="board-stat-num">{stats?.[r.key]?.delayed ?? 0} delayed</div>
              <div>{stats?.[r.key]?.cancelled ?? 0} cancelled</div>
              <div>{rangeLabel}</div>
            </div>
          </button>
        ))}
      </div>

      <div className="board-controls">
        <label>Departure airport
          <select value={airport} onChange={(e) => setAirport(e.target.value)}>
            <option value="">All departure airports</option>
            {airports.map((a) => (
              <option key={a.iata} value={a.iata}>{a.city} ({a.iata}), {a.country}</option>
            ))}
          </select>
        </label>
        <label>Board date
          <input type="date" value={date} min={dates[0]} max={latestDate}
            onChange={(e) => { setDate(e.target.value); setRange("day"); }} />
        </label>
      </div>
      {region || airport ? (
        <p className="board-note">
          Rows filtered: {scopeLabel}.{" "}
          <button type="button" className="search-chip"
            onClick={() => { setRegion(""); setAirport(""); }}>
            Clear region and airport filters
          </button>
        </p>
      ) : null}
      <p className="board-note">
        The board archive begins Dec 18, 2026, so flights before that date
        are not listed here. Older flight?{" "}
        <a href="/claim-checker">Check an older flight in the free checker</a>,
        it works for flights from before the archive started.
      </p>

      {day && range === "day" && (
        <p className="board-note">
          {isLatest ? "Latest board" : "Board"} for {formatBoardDate(day.date)}.
          Longest delays first, cancelled flights mixed in. Use the Delayed /
          Cancelled / All toggle above to see one kind only. Times can change,
          so confirm with your airline.
        </p>
      )}
      {range === "week" && (
        <p className="board-note">
          {rangeLabel}. Longest delays first, cancelled flights mixed in.
          Each row shows its own date. Times can change, so confirm with your
          airline.
        </p>
      )}
      {error && <p>{error}</p>}

      <BoardLegend />

      <BoardFlightList flights={shown} />
      {flights.length === 0 && <p>No flights on the board for that region, airport and status filter in this range. <a href="/claim-checker">Check your flight free</a> either way.</p>}
      {flights.length > 0 && (
        <p className="board-note">
          Showing {shown.length} of {flights.length}{" "}
          {status === "all" ? "" : `${STATUS_FILTERS.find((f) => f.key === status)?.label.toLowerCase()} `}
          flights · {scopeLabel}.
          {flights.length > rowCap
            ? variant === "home"
              ? " The full board has every row."
              : " Pick a region or departure airport to narrow the list."
            : ""}
        </p>
      )}
      <BoardCheckerCta checkerHref={variant === "home" ? "#checker" : "/claim-checker"} />
      {variant === "home" && (
        <p className="board-note">
          <a href="/flight-status">
            Open the full flight status board: every delayed and cancelled
            flight, archive dates and airport filters
          </a>
          .
        </p>
      )}
      <p className="board-note">
        Delayed and cancelled flights by airport:{" "}
        <a href="/flights">all 54 airport pages</a>, Europe, UK, Canada and
        USA. Tap a city name in any row to open its airport page.
      </p>
    </section>
  );
}
