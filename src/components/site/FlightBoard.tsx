import { useEffect, useMemo, useState } from "react";
import { boardSrcSet, BOARD_SIZES } from "@/lib/board-images";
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
import { trackBoardFilterChange, trackHomepageCtaIfHome } from "@/lib/site";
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
  { key: "all", label: "All" },
  { key: "delayed", label: "Delayed" },
  { key: "cancelled", label: "Cancelled" },
];

export default function FlightBoard({
  variant = "status",
}: {
  variant?: "home" | "status";
}) {
  const [dates, setDates] = useState<string[]>(BOARD_DATES);
  const [airports, setAirports] = useState(LAUNCH_AIRPORTS);
  const [date, setDate] = useState(BOARD_DATES[BOARD_DATES.length - 1]);
  const [airport, setAirport] = useState("");
  const [region, setRegion] = useState("");
  const [day, setDay] = useState<BoardDay | null>(LATEST_DAY);
  const [, setLatestDay] = useState<BoardDay>(LATEST_DAY);
  const [error, setError] = useState("");
  // Latest archived day first. The archive range is one tap away.
  const [range, setRange] = useState<"week" | "day">("day");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [showFilters, setShowFilters] = useState(false);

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
    }).then(setDay).catch(() => { setDay(null); setError("No board for that date yet. Older flight? Use the compensation checker to see if you may be eligible for compensation."); });
  }, [date]);

  const latestDate = dates[dates.length - 1] ?? LATEST_DAY.date;
  // Keep the prominent latest-board counts on the newest fetched day, even
  // after the visitor opens an older archive date.
  useEffect(() => {
    if (day && day.date === latestDate) setLatestDay(day);
  }, [day, latestDate]);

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
    region ? REGIONS.find((r) => r.key === region)?.label : "all regions",
    airport ? `departing ${airport}` : "all departure airports",
  ].join(" · ");

  return (
    <section className="flight-board" aria-label="Daily cancelled and delayed flight tracking">
      <FlightSearch />
      {variant !== "home" && <BoardAmounts />}

      <div className="board-toolbar">
        <div className="board-segmented" role="group" aria-label="Show delayed, cancelled, or all flights">
          {STATUS_FILTERS.map((f) => (
            <button key={f.key} type="button" aria-pressed={status === f.key}
              className={status === f.key ? "active" : ""}
              onClick={() => { if (trackBoardFilterChange(status, f.key, f.key, f.key)) setStatus(f.key); }}>
              {f.label} <span>{statusCounts[f.key]}</span>
            </button>
          ))}
        </div>
        <button type="button" className="board-filters-btn" aria-expanded={showFilters}
          onClick={() => setShowFilters(!showFilters)}>
          Filters{region || airport || range === "week" || status === "delayed3h" ? " •" : ""}
        </button>
      </div>
      {status === "delayed3h" && <p className="board-note">Showing delayed 3h+ ({statusCounts.delayed3h}).</p>}
      {showFilters && (
        <div className="board-filters-panel">
          <div className="board-range" role="group" aria-label="More board filters">
            <button type="button" aria-pressed={status === "delayed3h"}
              className={status === "delayed3h" ? "search-chip active" : "search-chip"}
              onClick={() => { const next = status === "delayed3h" ? "all" : "delayed3h"; if (trackBoardFilterChange(status, next, "delayed3h", next === "delayed3h" ? "on" : "off")) setStatus(next); }}>
              Delayed 3h+ ({statusCounts.delayed3h})
            </button>
            <button type="button" aria-pressed={range === "day"}
              className={range === "day" ? "search-chip active" : "search-chip"}
              onClick={() => { if (range !== "day" || date !== latestDate) { trackBoardFilterChange(range === "day" && date === latestDate ? "current" : "other", "current", "range_latest_day", "on"); setRange("day"); setDate(latestDate); } }}>
              Current
            </button>
            <button type="button" aria-pressed={range === "week"}
              className={range === "week" ? "search-chip active" : "search-chip"}
              onClick={() => { if (trackBoardFilterChange(range, "week", "range_week", "on")) setRange("week"); }}>
              {WEEK_DATES.length >= 7 ? "This week" : "Past days"}
            </button>
          </div>
          <div className="board-controls">
            <label>Departure airport
              <select value={airport} onChange={(e) => { if (trackBoardFilterChange(airport, e.target.value, "airport", e.target.value ? "selected" : "cleared")) setAirport(e.target.value); }}>
                <option value="">All departure airports</option>
                {airports.map((a) => (
                  <option key={a.iata} value={a.iata}>{a.city} ({a.iata}), {a.country}</option>
                ))}
              </select>
            </label>
            <label>Date
              <input type="date" value={date} min={dates[0]} max={latestDate}
                onChange={(e) => { if (e.target.value && trackBoardFilterChange(date, e.target.value, "date", "selected")) { setDate(e.target.value); setRange("day"); } }} />
            </label>
          </div>
          {(region || airport) && (
            <p className="board-note">
              {scopeLabel}.{" "}
              <button type="button" className="search-chip"
                onClick={() => { trackBoardFilterChange(region || airport ? "set" : "", "", "clear", "cleared"); setRegion(""); setAirport(""); }}>
                Clear
              </button>
            </p>
          )}
        </div>
      )}
      <div className="board-stats">
        {REGIONS.map((r) => (
          <button
            key={r.key}
            type="button"
            aria-pressed={region === r.key}
            aria-label={`Filter rows to ${r.label}: ${stats?.[r.key]?.delayed ?? 0} delayed, ${stats?.[r.key]?.cancelled ?? 0} cancelled`}
            className="board-stat"
            style={{
              border: region === r.key ? "3px solid var(--accent, #E8641E)" : "none",
              padding: 0,
              cursor: "pointer",
              textAlign: "left",
              font: "inherit",
            }}
            onClick={() => {
              const next = region === r.key ? "" : r.key;
              if (trackBoardFilterChange(region, next, `region_${r.key}`, next ? "on" : "off")) setRegion(next);
            }}
          >
            <img src={r.img} srcSet={boardSrcSet(r.img)} sizes={BOARD_SIZES} width={960} height={640} loading="lazy" alt={r.alt} />
            <div className="board-stat-shade" />
            <div className="board-stat-body">
              <strong>{r.label}{region === r.key ? " · showing" : ""}</strong>
              <div className="board-stat-num">{stats?.[r.key]?.delayed ?? 0} delayed</div>
              <div>{stats?.[r.key]?.cancelled ?? 0} cancelled</div>
            </div>
          </button>
        ))}
      </div>


      <p className="board-note board-verified">Verified flights · {rangeLabel} · longest delays first</p>
      {error && <p>{error}</p>}

      <BoardLegend />

      <BoardFlightList flights={flights} />
      {flights.length === 0 && <p>No flights on the board for that region, airport and status filter in this range. <a href="/claim-checker" onClick={() => trackHomepageCtaIfHome("checker", "board-empty")}>Check your flight free</a> either way.</p>}
      {flights.length > 5 && (
        <p className="board-note">Scroll inside the box to see all {flights.length} flights.</p>
      )}
      <BoardCheckerCta checkerHref={variant === "home" ? "#checker" : "/claim-checker"} />
      {variant === "home" && (
        <p className="board-note">
          <a href="/flight-status" onClick={() => trackHomepageCtaIfHome("flight-status", "board-full")}>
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
