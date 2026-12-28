import { useMemo, useRef, useState } from "react";
import { trackBoardFilterChange, trackHomepageCtaIfHome, trackSiteEvent } from "@/lib/site";
import { airportPath, regionLabel, shortAirportName } from "@/lib/airport-pages";
import {
  BOARD_DATES,
  LAUNCH_AIRPORTS,
  WEEK_FLIGHTS,
  airlineNameForFlight,
  airportByCode,
  badgeClass,
  checkerHrefForFlight,
  fmtDelay,
  formatBoardDate,
  weeklyAirportCounts,
} from "@/lib/board";

/* Real search bar (Tommy, Dec 19 2026): type an airport, city, code or
   flight number, instant results, keyboard up/down/enter/escape, region
   and date filters, empty state. Airport results open the airport page,
   flight results open the checker prefilled for that flight. */
const REGIONS = ["All", "Europe", "UK", "Canada", "USA"];

type Result =
  | { kind: "airport"; key: string; href: string; title: string; sub: string }
  | { kind: "flight"; key: string; href: string; title: string; sub: string; badge: string; badgeText: string };

export default function FlightSearch({
  label = "Search city, airport, or flight",
  hint = "Airport results open that airport page. Flight results open the free checker for that flight.",
  compact = false,
}: {
  label?: string;
  hint?: string;
  compact?: boolean;
} = {}) {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All");
  const [date, setDate] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  // board_search_click fires once per selection, mouse or keyboard,
  // and a double click on the same result never double-counts.
  const lastSearchClickRef = useRef<{ href: string; at: number } | null>(null);
  function trackSearchClick(r: Result) {
    const now = Date.now();
    const last = lastSearchClickRef.current;
    if (last && last.href === r.href && now - last.at < 1500) return;
    lastSearchClickRef.current = { href: r.href, at: now };
    trackSiteEvent("board_search_click", { result_kind: r.kind, region });
  }

  const results = useMemo<Result[]>(() => {
    const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
    const q = norm(query);
    const aliases: Record<string, string[]> = { london: ["LTN"], newyork: ["JFK", "EWR"], ohare: ["ORD"], pearson: ["YYZ"], heathrow: ["LHR"], schiphol: ["AMS"] };
    const inRegion = (r: string) =>
      region === "All" || regionLabel(r) === region;
    const airports: Result[] = LAUNCH_AIRPORTS.filter((a) => inRegion(a.region))
      .filter(
        (a) =>
          !q ||
          norm(`${a.city}${a.iata}${a.icao ?? ""}${a.airport_name}${a.country}`).includes(q) ||
          (aliases[q]?.includes(a.iata) ?? false),
      )
      .slice(0, q || region !== "All" ? 6 : 0)
      .map((a) => {
        const c = weeklyAirportCounts(a.iata);
        return {
          kind: "airport" as const,
          key: `a-${a.iata}`,
          href: airportPath(a),
          title: `${a.city} (${a.iata})`,
          sub: `${shortAirportName(a)} · ${regionLabel(a.region)}${c.total ? ` · ${c.cancelled} cancelled, ${c.delayed} delayed` : " · none listed on the board yet, check anyway"}`,
        };
      });
    const flights: Result[] = q
      ? WEEK_FLIGHTS.filter((f) => inRegion(f.region))
          .filter((f) => !date || f.date === date)
          .filter((f) =>
            norm(`${f.flight}${f.origin}${f.destination}`).includes(q),
          )
          .slice(0, 8)
          .map((f) => {
            const airline = airlineNameForFlight(f.flight);
            const from = airportByCode.get(f.origin);
            const to = airportByCode.get(f.destination);
            return {
              kind: "flight" as const,
              key: `f-${f.flight}-${f.origin}-${f.date}`,
              href: checkerHrefForFlight(f),
              title: `${f.flight}${airline ? ` · ${airline}` : ""}  ${from ? `${from.city} (${f.origin})` : f.origin} to ${to ? `${to.city} (${f.destination})` : f.destination}`,
              sub: "I was on this flight, check free",
              badge: badgeClass(f),
              badgeText: fmtDelay(f.delayMinutes),
            };
          })
      : [];
    return [...flights, ...airports];
  }, [query, region, date]);

  const show = open && (query.trim().length > 0 || region !== "All");

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && show && results[active]) {
      e.preventDefault();
      trackSearchClick(results[active]);
      window.location.href = results[active].href;
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div className={compact ? "flight-search flight-search-compact" : "flight-search"}>
      <label className="flight-search-label" htmlFor="flight-search">
        {label}
      </label>
      {!compact && <p className="board-note flight-search-hint" style={{ marginTop: 0 }}>
        {hint} Older flight? Use the{" "}
        <a href="/claim-checker">compensation checker</a> to see if you may
        be eligible for compensation.
      </p>}
      <div className="flight-search-bar">
        <span aria-hidden="true" className="flight-search-icon">{compact ? "✈" : "⌕"}</span>
        <input
          id="flight-search"
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={show}
          aria-controls="flight-search-results"
          aria-activedescendant={show && results[active] ? `fsr-${active}` : undefined}
          autoComplete="off"
          placeholder={compact ? "Flight number · Airline · Route or Airport" : "Toronto, YYZ, Heathrow, AC181…"}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); setActive(0); }}
          onFocus={() => setOpen(true)}
          onBlur={() => window.setTimeout(() => setOpen(false), 150)}
          onKeyDown={onKeyDown}
        />
        {query && (
          <button type="button" className="flight-search-clear" aria-label="Clear search"
            onClick={() => { setQuery(""); inputRef.current?.focus(); }}>
            ×
          </button>
        )}
      </div>
      <details className="flight-search-more">
        <summary>Region / date{region !== "All" ? ` · ${region}` : ""}{date ? ` · ${formatBoardDate(date)}` : ""}</summary>
      <div className="flight-search-filters" role="group" aria-label="Filter search results by region">
        <span className="board-range-label">Region:</span>
        {REGIONS.map((r) => (
          <button key={r} type="button" aria-pressed={region === r}
            className={region === r ? "search-chip active" : "search-chip"}
            onClick={() => { trackBoardFilterChange(region, r, "search_region", r.toLowerCase()); setRegion(r); setOpen(true); setActive(0); }}>
            {r}
          </button>
        ))}
        <label className="flight-search-date">
          Flight date
          <select value={date} onChange={(e) => { if (trackBoardFilterChange(date, e.target.value, "search_date", e.target.value ? "selected" : "any")) setDate(e.target.value); }}>
            <option value="">Any date</option>
            {BOARD_DATES.map((d) => (
              <option key={d} value={d}>{formatBoardDate(d)}</option>
            ))}
          </select>
        </label>
      </div>
      </details>
      {show && (
        <ul className="flight-search-results" id="flight-search-results" role="listbox">
          {results.length === 0 ? (
            <li className="flight-search-empty">
              No airport or flight matches “{query}” on the board yet. Your
              flight may still qualify. <a href="/claim-checker" onClick={() => trackHomepageCtaIfHome("checker", "search-empty")}>Check it free</a>.
            </li>
          ) : (
            results.map((r, i) => (
              <li key={r.key} id={`fsr-${i}`} role="option" aria-selected={i === active}>
                <a href={r.href} onClick={() => trackSearchClick(r)} className={i === active ? "active" : ""}
                  onMouseEnter={() => setActive(i)}>
                  <span>
                    <strong>{r.title}</strong>
                    <small>{r.sub}</small>
                  </span>
                  {r.kind === "flight" && (
                    <span className={r.badge}>{r.badgeText}</span>
                  )}
                </a>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
