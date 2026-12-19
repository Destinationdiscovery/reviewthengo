import { useEffect, useMemo, useState } from "react";
import {
  BoardAmounts,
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
   the per-airport pages under /flights/. */

const REGIONS = [
  { key: "Europe", label: "Europe", img: "/img/board/europe.jpg", alt: "Amsterdam Schiphol airport" },
  { key: "UK", label: "UK", img: "/img/board/uk.jpg", alt: "London Heathrow airport" },
  { key: "Canada", label: "Canada", img: "/img/board/canada.jpg", alt: "Toronto Pearson airport" },
  { key: "US", label: "USA", img: "/img/board/usa.jpg", alt: "New York JFK airport" },
];

export default function FlightBoard() {
  const [dates, setDates] = useState<string[]>(BOARD_DATES);
  const [airports, setAirports] = useState(LAUNCH_AIRPORTS);
  const [date, setDate] = useState(BOARD_DATES[BOARD_DATES.length - 1]);
  const [airport, setAirport] = useState("");
  const [day, setDay] = useState<BoardDay | null>(LATEST_DAY);
  const [error, setError] = useState("");
  const [range, setRange] = useState<"week" | "day">("week");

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
    }).then(setDay).catch(() => { setDay(null); setError("No board archived for that date yet. The archive starts Dec 18, 2026 and grows daily. You can still check a past flight below."); });
  }, [date]);

  const flights = useMemo(() => {
    const source = range === "week" ? WEEK_FLIGHTS : (day?.flights ?? []);
    const list = source.filter((f) => !airport || f.origin === airport);
    return sortFlights(list);
  }, [day, airport, range]);
  const weekStats = weeklyRegionStats();
  const stats = range === "week" ? weekStats : day?.stats;
  const rangeLabel = range === "week"
    ? weekRangeLabel()
    : day ? formatBoardDate(day.date) : "";

  return (
    <section className="flight-board" aria-label="Daily cancelled and delayed flight tracking">
      <FlightSearch />
      <div className="board-range" role="group" aria-label="Board range">
        <button type="button" aria-pressed={range === "week"}
          className={range === "week" ? "search-chip active" : "search-chip"}
          onClick={() => setRange("week")}>
          {WEEK_DATES.length >= 7 ? "This week" : `Since ${WEEK_DATES[0] ? formatBoardDate(WEEK_DATES[0]) : ""}`}
        </button>
        <button type="button" aria-pressed={range === "day"}
          className={range === "day" ? "search-chip active" : "search-chip"}
          onClick={() => setRange("day")}>
          One day
        </button>
        <span className="board-range-label">{rangeLabel} · verified flights only</span>
      </div>
      <div className="board-stats">
        {REGIONS.map((r) => (
          <div key={r.key} className="board-stat">
            <img src={r.img} alt={r.alt} />
            <div className="board-stat-shade" />
            <div className="board-stat-body">
              <strong>{r.label}</strong>
              <div className="board-stat-num">{stats?.[r.key]?.delayed ?? 0} delayed</div>
              <div>{stats?.[r.key]?.cancelled ?? 0} cancelled</div>
            </div>
          </div>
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
        <label>Date
          <input type="date" disabled={range === "week"} value={date} min={dates[0]} max={dates[dates.length - 1]}
            onChange={(e) => setDate(e.target.value)} />
        </label>
      </div>

      {day && <p className="board-note">{day.label}. Cancelled flights first, then longest delays. Search back as the archive grows, as far as compensation deadlines allow. Times can change, so confirm with your airline.</p>}
      {error && <p>{error}</p>}

      <BoardLegend />

      <BoardFlightList flights={flights.slice(0, 60)} />
      {flights.length === 0 && <p>No delayed or cancelled flights on the board for that airport in this range.</p>}
      {flights.length > 60 && <p className="board-note">Showing the first 60. Pick a departure airport to narrow the list.</p>}
      <BoardAmounts />
      <p className="board-note">
        Delayed and cancelled flights by airport:{" "}
        <a href="/flights">all 54 airport pages</a>, Europe, UK, Canada and
        USA. Tap an airport code in any row to open its page.
      </p>
    </section>
  );
}
