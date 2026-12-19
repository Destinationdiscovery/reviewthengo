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

const TITLE =
  "Delayed & Cancelled Flights Today by Airport | Europe, UK, Canada, USA";
const DESCRIPTION =
  "Delayed and cancelled flights today at 54 airports across Europe, the UK, Canada and the USA. Pick your departure airport, spot your flight, then check free if compensation may apply: EUR 600, GBP 520, CAD 1,000, up to USD 2,150 if bumped.";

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
  return (
    <main>
      <section className="wrap board-first">
        <h1>Delayed &amp; cancelled flights today by airport</h1>
        <p className="board-first-sub">
          Pick your departure airport. Spot your flight, then see if you get
          money back. Counts below are verified rows {weekRangeLabel().toLowerCase()};
          an airport with none listed still may have had disrupted flights, so
          check your flight either way. Latest board: {formatBoardDate(LATEST_DAY.date)}.
        </p>
        <p className="board-first-money">
          See if you get money back. <a href="/claim-checker">Check free</a>
        </p>
        <div className="flight-board"><FlightSearch /></div>
      </section>

      {REGION_ORDER.map((region) => (
        <section className="band" key={region} id={region.toLowerCase()}>
          <div className="wrap">
            <h2 className="s">{regionLabel(region)} airports</h2>
            <ul className="airport-cards">
              {LAUNCH_AIRPORTS.filter((a) => a.region === region).map((a) => {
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
                          ? `${counts.cancelled} cancelled · ${counts.delayed} delayed`
                          : "None listed yet, check anyway"}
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
