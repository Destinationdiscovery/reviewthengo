import { useEffect, useMemo, useState } from "react";
import latestDay from "@/data/board/latest.json";
import latestIndex from "@/data/board/latest-index.json";

/* Daily cancelled and delayed flight tracking board.
   Archive model (no paid API): one JSON file per day in
   public/data/board/YYYY-MM-DD.json, listed in public/data/board/index.json
   with the launch airport list. The latest day is also bundled from
   src/data/board/latest.json so the first screen renders with real numbers
   and flights immediately, before any fetch. Tomorrow's update = add the
   new day file, add its date to index.json, and refresh the bundled latest
   files (scripts/archive-board-day.py does all three). Search back grows
   one archived day at a time, toward compensation deadlines (Canada 1 year,
   UK up to 6 years, Europe national limits, USA refund rules). */

type Flight = {
  region: string; flight: string; origin: string; destination: string;
  date: string; status: "delayed" | "cancelled"; delayMinutes: number | null;
};
type Day = { date: string; label: string; stats: Record<string, { delayed: number; cancelled: number }>; flights: Flight[] };
type Airport = { region: string; airport_name: string; iata: string; city: string; country: string };

const REGIONS = [
  { key: "Europe", label: "Europe", img: "/img/board/europe.jpg", alt: "Amsterdam Schiphol airport" },
  { key: "UK", label: "UK", img: "/img/board/uk.jpg", alt: "London Heathrow airport" },
  { key: "Canada", label: "Canada", img: "/img/board/canada.jpg", alt: "Toronto Pearson airport" },
  { key: "US", label: "USA", img: "/img/board/usa.jpg", alt: "New York JFK airport" },
];

const INITIAL_DAY = latestDay as Day;
const INITIAL_DATES = (latestIndex.dates?.length ? latestIndex.dates : [INITIAL_DAY.date]) as string[];
const INITIAL_AIRPORTS = (latestIndex.airports ?? []) as Airport[];

const fmt = (m: number | null) => (m == null ? "Cancelled" : `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m late`);

/* Delay colour coding (Tommy, Dec 18, 2026): red 1 hour, yellow 2 hours,
   green 3 or more hours. Colour is never the only signal, the delay text
   stays in the badge. */
const badgeClass = (f: Flight) =>
  f.status === "cancelled" ? "board-badge board-badge-cancelled"
  : (f.delayMinutes ?? 0) >= 180 ? "board-badge board-badge-3h"
  : (f.delayMinutes ?? 0) >= 120 ? "board-badge board-badge-2h"
  : (f.delayMinutes ?? 0) >= 60 ? "board-badge board-badge-1h"
  : "board-badge board-badge-under1h";

export default function FlightBoard() {
  const [dates, setDates] = useState<string[]>(INITIAL_DATES);
  const [airports, setAirports] = useState<Airport[]>(INITIAL_AIRPORTS);
  const [date, setDate] = useState(INITIAL_DATES[INITIAL_DATES.length - 1]);
  const [airport, setAirport] = useState("");
  const [day, setDay] = useState<Day | null>(INITIAL_DAY);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/data/board/index.json").then((r) => r.json()).then((j) => {
      if (j.dates?.length) { setDates(j.dates); setDate(j.dates[j.dates.length - 1]); }
      if (j.airports?.length) setAirports(j.airports);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    if (date === INITIAL_DAY.date) { setDay(INITIAL_DAY); setError(""); return; }
    setError("");
    fetch(`/data/board/${date}.json`).then((r) => {
      if (!r.ok) throw new Error("none");
      return r.json();
    }).then(setDay).catch(() => { setDay(null); setError("No board archived for that date yet. The archive starts Dec 18, 2026 and grows daily. You can still check a past flight below."); });
  }, [date]);

  const flights = useMemo(() => {
    const list = (day?.flights ?? []).filter((f) => !airport || f.origin === airport);
    return [...list].sort((a, b) =>
      a.status === b.status ? (b.delayMinutes ?? 0) - (a.delayMinutes ?? 0) : a.status === "cancelled" ? -1 : 1);
  }, [day, airport]);

  return (
    <section className="flight-board" aria-label="Daily cancelled and delayed flight tracking">
      <div className="board-stats">
        {REGIONS.map((r) => (
          <div key={r.key} className="board-stat">
            <img src={r.img} alt={r.alt} />
            <div className="board-stat-shade" />
            <div className="board-stat-body">
              <strong>{r.label}</strong>
              <div className="board-stat-num">{day?.stats?.[r.key]?.delayed ?? 0} delayed</div>
              <div>{day?.stats?.[r.key]?.cancelled ?? 0} cancelled</div>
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
          <input type="date" value={date} min={dates[0]} max={dates[dates.length - 1]}
            onChange={(e) => setDate(e.target.value)} />
        </label>
      </div>

      {day && <p className="board-note">{day.label}. Cancelled flights first, then longest delays. Search back as the archive grows, as far as compensation deadlines allow. Times can change, so confirm with your airline.</p>}
      {error && <p>{error}</p>}

      <p className="board-legend">
        <span className="board-badge board-badge-1h">1h+</span>
        <span className="board-badge board-badge-2h">2h+</span>
        <span className="board-badge board-badge-3h">3h+</span>
        <span className="board-badge board-badge-cancelled">Cancelled</span>
        <span>Green = 3+ hours, compensation may apply.</span>
      </p>

      <ul className="board-list">
        {flights.slice(0, 60).map((f, i) => (
          <li key={`${f.flight}-${f.origin}-${i}`}>
            <span><strong>{f.flight}</strong> {f.origin} to {f.destination}<br />
              <span className={badgeClass(f)}>{fmt(f.delayMinutes)}</span>
              <span className="board-meta"> · {f.region} · {f.date}</span></span>
            <a className="board-check" href="/claim-checker">I was on this flight</a>
          </li>
        ))}
      </ul>
      {day && flights.length === 0 && <p>No delayed or cancelled flights on the board for that airport and date.</p>}
      {flights.length > 60 && <p className="board-note">Showing the first 60. Pick a departure airport to narrow the list.</p>}
      <p className="board-amounts"><strong>Delayed 3 hours or more or cancelled?</strong> You may be owed more than a meal voucher. EUR 600 / GBP 520 / CAD 1,000 / USD 2,150. <a href="/claim-checker">Check free</a>. No payout is promised. The airline decides your claim.</p>
    </section>
  );
}
