import { useMemo, useState } from "react";
import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { createFileRoute } from "@tanstack/react-router";
import {
  REGION_ORDER,
  airportPath,
  regionLabel,
  shortAirportName,
} from "@/lib/airport-pages";
import {
  LAUNCH_AIRPORTS,
  LATEST_DAY,
  formatBoardDate,
  weekRangeLabel,
  weeklyAirportCounts,
} from "@/lib/board";
import FlightSearch from "@/components/site/FlightSearch";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "Delayed & Cancelled Flights Today by Airport";
const DESCRIPTION =
  "Delayed and cancelled flights today at 54 airports in Europe, the UK, Canada and the USA. Pick your airport, spot your flight, check compensation free.";

export const Route = createFileRoute("/flights/")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/flights",
      modified: LATEST_DAY.date,
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Airports", path: "/flights" },
      ],
    }),
  component: FlightsIndexPage,
});

function FlightsIndexPage() {
  const [filter, setFilter] = useState("");
  const shownAirports = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return LAUNCH_AIRPORTS;
    return LAUNCH_AIRPORTS.filter((a) =>
      `${a.city} ${a.iata} ${a.airport_name} ${a.country} ${regionLabel(a.region)}`
        .toLowerCase()
        .includes(q),
    );
  }, [filter]);
  return (
    <main>
      <section className="wrap board-first">
        <p className="hint" aria-label="Breadcrumb">
          <a href="/">Home</a> / Airports
        </p>
        <h1>Delayed &amp; Cancelled Flights Today By Airport</h1>
        <p className="board-first-sub">
          Pick your departure airport. Spot your flight, then see if you get
          money back. Latest board: {formatBoardDate(LATEST_DAY.date)}. Airport
          card counts are verified rows {weekRangeLabel().toLowerCase()}, not
          one day only; an airport with none listed still may have had
          disrupted flights, so check your flight either way.
        </p>
        <p className="board-first-money">
          Delayed 3 hours or more, cancelled, or bumped? Up to EUR 600 in
          Europe, GBP 520 in the UK, CAD 1,000 in Canada, or USD 2,150 in the
          USA if bumped, per passenger. <a href="/claim-checker">Check free</a>
        </p>
        <p className="hint" aria-label="On this page">
          Airports by region:{" "}
          {REGION_ORDER.map((region, i) => (
            <span key={region}>
              {i > 0 ? " · " : ""}
              <a href={`#${region.toLowerCase()}`}>{regionLabel(region)}</a>
            </span>
          ))}{" "}
          · <a href="/flight-status">Full board</a>
        </p>
        <div className="flight-board">
          <FlightSearch
            label="Search your flight or airport"
            hint="Flight results open the free checker for that flight. Airport results open that airport page."
          />
          <label className="flight-search-label" htmlFor="airport-list-filter">
            Filter the airport list below
          </label>
          <div className="flight-search-bar">
            <span aria-hidden="true" className="flight-search-icon">⌕</span>
            <input
              id="airport-list-filter"
              type="search"
              placeholder="City, airport code, or country: Toronto, YYZ, Canada…"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
            {filter && (
              <button type="button" className="flight-search-clear"
                aria-label="Clear airport list filter"
                onClick={() => setFilter("")}>
                ×
              </button>
            )}
          </div>
          <p className="board-note">
            Showing {shownAirports.length} of {LAUNCH_AIRPORTS.length}{" "}
            airports. Card counts: {weekRangeLabel()}, verified rows.
          </p>
          {shownAirports.length === 0 && (
            <p>
              No airport matches “{filter}”. Your flight may still qualify.{" "}
              <a href="/claim-checker">Check it free</a>.
            </p>
          )}
        </div>
      </section>

      {REGION_ORDER.filter((region) =>
        shownAirports.some((a) => a.region === region),
      ).map((region) => (
        <section className="band" key={region} id={region.toLowerCase()}>
          <div className="wrap">
            <h2 className="s">{regionLabel(region)} airports</h2>
            <p className="hint">
              Counts on each card: cancelled and delayed verified rows{" "}
              {weekRangeLabel().toLowerCase()}.
            </p>
            <ul className="airport-cards">
              {shownAirports.filter((a) => a.region === region).map((a) => {
                const counts = weeklyAirportCounts(a.iata);
                const img = region === "Europe" ? "/img/board/europe.jpg" : region === "UK" ? "/img/board/uk.jpg" : region === "Canada" ? "/img/board/canada.jpg" : "/img/board/usa.jpg";
                return (
                  <li key={a.iata} className="airport-card">
                    <img src={img} alt="" loading="lazy" />
                    <div className="airport-card-shade" />
                    <a href={airportPath(a)}>
                      <strong>{a.city} ({a.iata})</strong>
                      <span>{shortAirportName(a)} delayed &amp; cancelled flights</span>
                      <span className="airport-card-counts">
                        {counts.total > 0
                          ? `${counts.cancelled} cancelled · ${counts.delayed} delayed (${weekRangeLabel().toLowerCase()})`
                          : `None listed ${weekRangeLabel().toLowerCase()}, check anyway`}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ))}

      <section className="band">
        <div className="wrap">
          <p className="sub">
            Looking for every airport at once, or a past date? Open the{" "}
            <a href="/flight-status">full daily delayed and cancelled board</a>.
            Your flight may still qualify even if it is not on the board.{" "}
            <a href="/claim-checker">Check it free.</a> Free, about 2 minutes.
            No email, no account. No payout is promised. The airline decides
            your claim.
          </p>
        <ClaimPackCTA variant="pair" source="flights.index" />
        </div>
      </section>
    </main>
  );
}
