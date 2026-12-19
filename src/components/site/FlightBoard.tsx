import { useEffect, useMemo, useState } from "react";

/* Daily cancelled and delayed flight tracking board.
   Archive model (no paid API): one JSON file per day in
   public/data/board/YYYY-MM-DD.json, listed in public/data/board/index.json
   with the launch airport list. Tomorrow's update = add the new day file
   and add its date to index.json. Search back grows one archived day at a
   time, toward compensation deadlines (Canada 1 year, UK up to 6 years,
   Europe national limits, USA refund rules). */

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

const fmt = (m: number | null) => (m == null ? "Cancelled" : `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m late`);

export default function FlightBoard() {
  const [dates, setDates] = useState<string[]>(["2026-12-18"]);
  const [airports, setAirports] = useState<Airport[]>([]);
  const [date, setDate] = useState("2026-12-18");
  const [airport, setAirport] = useState("");
  const [day, setDay] = useState<Day | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/data/board/index.json").then((r) => r.json()).then((j) => {
      if (j.dates?.length) { setDates(j.dates); setDate(j.dates[j.dates.length - 1]); }
      setAirports(j.airports ?? []);
    }).catch(() => {});
  }, []);

  useEffect(() => {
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
    <section aria-label="Daily cancelled and delayed flight tracking">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 12 }}>
        {REGIONS.map((r) => (
          <div key={r.key} style={{ position: "relative", borderRadius: 10, overflow: "hidden", minHeight: 120, color: "#fff" }}>
            <img src={r.img} alt={r.alt} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,.78), rgba(0,0,0,.15))" }} />
            <div style={{ position: "relative", padding: 14 }}>
              <strong style={{ fontSize: 18 }}>{r.label}</strong>
              <div style={{ fontSize: 28, fontWeight: 700 }}>{day?.stats?.[r.key]?.delayed ?? 0} delayed</div>
              <div>{day?.stats?.[r.key]?.cancelled ?? 0} cancelled</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", margin: "16px 0" }}>
        <label>Departure airport{" "}
          <select value={airport} onChange={(e) => setAirport(e.target.value)}>
            <option value="">All departure airports</option>
            {airports.map((a) => (
              <option key={a.iata} value={a.iata}>{a.city} ({a.iata}), {a.country}</option>
            ))}
          </select>
        </label>
        <label>Date{" "}
          <input type="date" value={date} min={dates[0]} max={dates[dates.length - 1]}
            onChange={(e) => setDate(e.target.value)} />
        </label>
      </div>

      {day && <p style={{ color: "#555", fontSize: 14 }}>{day.label}. Cancelled flights first, then longest delays. Search back as the archive grows, as far as compensation deadlines allow.</p>}
      {error && <p>{error}</p>}

      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {flights.slice(0, 60).map((f, i) => (
          <li key={`${f.flight}-${f.origin}-${i}`} style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center", padding: "10px 0", borderBottom: "1px solid #e5e5e5" }}>
            <span><strong>{f.flight}</strong> {f.origin} to {f.destination}<br />
              <span style={{ color: f.status === "cancelled" ? "#b00020" : "#8a5a00", fontWeight: 600 }}>{fmt(f.delayMinutes)}</span>
              <span style={{ color: "#666" }}> · {f.region} · {f.date}</span></span>
            <a href="/claim-checker" style={{ whiteSpace: "nowrap", border: "1px solid #137333", color: "#137333", borderRadius: 6, padding: "6px 10px", textDecoration: "none", fontWeight: 600 }}>I was on this flight</a>
          </li>
        ))}
      </ul>
      {day && flights.length === 0 && <p>No delayed or cancelled flights on the board for that airport and date.</p>}
      {flights.length > 60 && <p style={{ color: "#555" }}>Showing the first 60. Pick a departure airport to narrow the list.</p>}
      <p style={{ marginTop: 16 }}><strong>Delayed 3 hours or more, or cancelled?</strong> The airline may owe you more than a meal voucher: up to EUR 600 in Europe, GBP 520 in the UK, CAD 1,000 in Canada, USD 2,150 in the USA. No payout is promised. The airline decides your claim.</p>
    </section>
  );
}
