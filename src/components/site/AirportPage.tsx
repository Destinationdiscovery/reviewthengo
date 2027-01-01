// One launch airport's delayed and cancelled flights page.
// Rows come from the same verified board data as the homepage board:
// bundled latest day first (so the server-rendered page carries real
// rows), then /data/board/index.json + the newest day file, the exact
// pattern FlightBoard uses. The daily sweeps refresh those files, so
// this page needs no per-airport data of its own.

import { useEffect, useMemo, useState } from "react";
import { boardSrcSet, BOARD_SIZES } from "@/lib/board-images";
import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { BoardFlightList, BoardLegend } from "@/components/site/BoardRows";
import {
  airportFaq,
  airportPath,
  regionLabel,
  regionRule,
  shortAirportName,
  type LaunchAirport,
} from "@/lib/airport-pages";
import {
  LAUNCH_AIRPORTS,
  LATEST_DAY,
  airportCounts,
  flightsForAirport,
  weeklyAirportCounts,
  type BoardDay,
} from "@/lib/board";

export default function AirportPage({ airport }: { airport: LaunchAirport }) {
  const [day, setDay] = useState<BoardDay>(LATEST_DAY);
  const [status, setStatus] = useState<"delayed" | "cancelled" | "all">("all");
  const name = shortAirportName(airport);
  const rule = regionRule(airport.region);
  const faq = airportFaq(airport);
  const checkerCountry =
    airport.region === "Canada"
      ? "ca"
      : airport.region === "UK"
        ? "uk"
        : airport.region === "USA"
          ? "us"
          : "eu";
  const checkerHref = `/claim-checker?country=${checkerCountry}#checker-step-2`;
  const guideHref = `/free-guide#${checkerCountry}`;

  useEffect(() => {
    let live = true;
    fetch("/data/board/index.json")
      .then((r) => r.json())
      .then((j) => {
        const newest = j.dates?.[j.dates.length - 1];
        if (!newest || newest === LATEST_DAY.date) return null;
        return fetch(`/data/board/${newest}.json`).then((r) => {
          if (!r.ok) throw new Error("none");
          return r.json();
        });
      })
      .then((j) => {
        if (live && j?.flights) setDay(j as BoardDay);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  const allFlights = useMemo(
    () => flightsForAirport(day, airport.iata),
    [day, airport.iata],
  );
  const flights =
    status === "all"
      ? allFlights
      : allFlights.filter((f) => f.status === status);
  const counts = useMemo(
    () => airportCounts(day, airport.iata),
    [day, airport.iata],
  );
  const img =
    airport.region === "Europe"
      ? "/img/board/europe.jpg"
      : airport.region === "UK"
        ? "/img/board/uk.jpg"
        : airport.region === "Canada"
          ? "/img/board/canada.jpg"
          : "/img/board/usa.jpg";
  const sameRegion = LAUNCH_AIRPORTS.filter(
    (a) => a.region === airport.region && a.iata !== airport.iata,
  );

  return (
    <main>
      <section className="wrap board-first" id="flights-today">
        <p className="hint" aria-label="Breadcrumb">
          <a href="/">Home</a> / <a href="/flights">Airports</a> /{" "}
          {airport.city} ({airport.iata})
        </p>
        <h1>
          {name} ({airport.iata}) Delayed &amp; Cancelled Flights Today
        </h1>
        <p className="board-first-sub">
          Spot your flight below, then check if you may be owed money.
        </p>
        <p className="board-first-money">
          Delayed 3 hours or more or cancelled at {airport.iata}? Under{" "}
          {rule.ruleName}, {rule.amounts} may apply per passenger.{" "}
          <a href={checkerHref}>Check free</a>
        </p>
        <div className="flight-board">
          {counts.total > 0 ? (
            <p className="board-note">
              Longest delays first, cancelled flights mixed in. Times can
              change, so confirm with your airline.
            </p>
          ) : (
            <p className="board-note">
              No verified delayed or cancelled flights departing {airport.iata}{" "}
              are listed. That does not mean every {name} flight ran on time:
              the board lists verified rows tracked daily, not every flight.
              Confirm live status with your airline, see the{" "}
              <a href="/flight-status">full delayed and cancelled board</a>, or{" "}
              <a href={checkerHref}>check your flight free</a> either way.
            </p>
          )}

          {counts.total > 0 && (
            <div
              className="board-range"
              role="group"
              aria-label="Show delayed, cancelled, or all flights"
            >
              {(
                [
                  { key: "delayed", label: `Delayed (${counts.delayed})` },
                  {
                    key: "cancelled",
                    label: `Cancelled (${counts.cancelled})`,
                  },
                  { key: "all", label: `All (${counts.total})` },
                ] as const
              ).map((f) => (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={status === f.key}
                  className={
                    status === f.key ? "search-chip active" : "search-chip"
                  }
                  onClick={() => setStatus(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
          <BoardLegend />
          <BoardFlightList flights={flights} />
          {counts.total > 0 && flights.length === 0 && (
            <p>
              No {status} flights departing {airport.iata} listed.{" "}
              <a href={checkerHref}>Check your flight free</a> either way.
            </p>
          )}
          {flights.length > 5 && (
            <p className="board-note">
              Scroll inside the box to see all {flights.length} flights.
            </p>
          )}

          <p className="board-amounts">
            <strong>
              Delayed 3 hours or more or cancelled at {airport.iata}?
            </strong>{" "}
            You may be due more than a meal voucher. Under {rule.ruleName},{" "}
            {rule.amounts} may apply per passenger.{" "}
            <a href={checkerHref}>Check free</a>. No payout is promised. The
            airline decides your claim.
          </p>
        </div>
      </section>

      <section className="band" id="what-may-apply">
        <div className="wrap">
          <h2 className="s">
            What may apply to a {name} flight: {rule.ruleName}
          </h2>
          <p className="sub">{rule.summary}</p>
          <p className="sub">
            Deadline: {rule.deadline}. Older flight? Use the{" "}
            <a href={checkerHref}>compensation checker</a> to see if you may be
            eligible for compensation. General information only, not legal
            advice.
          </p>
          <p className="hint">
            <a href="/my-flight-was-cancelled">
              My flight was cancelled. What happens now?
            </a>{" "}
            ·{" "}
            <a href="/do-i-get-money-back-delayed-flight">
              Do I get money back for a delayed flight?
            </a>{" "}
            ·{" "}
            {airport.region === "USA" ? (
              <>
                <a href="/american-airlines-flight-compensation">
                  American Airlines compensation
                </a>{" "}
                · <a href="/delta-flight-compensation">Delta compensation</a> ·{" "}
                <a href="/united-flight-compensation">United compensation</a>
              </>
            ) : airport.region === "Canada" ? (
              <>
                <a href="/porter-flight-compensation">Porter compensation</a> ·{" "}
                <a href="/westjet-flight-compensation">WestJet compensation</a>{" "}
                · <a href="/air-canada-compensation">Air Canada compensation</a>
              </>
            ) : (
              <>
                <a href="/ryanair-flight-compensation">Ryanair compensation</a>{" "}
                ·{" "}
                <a href="/easyjet-flight-compensation">easyJet compensation</a>{" "}
                ·{" "}
                <a href="/british-airways-flight-compensation">
                  British Airways compensation
                </a>{" "}
                ·{" "}
                <a href="/lufthansa-flight-compensation">
                  Lufthansa compensation
                </a>{" "}
                ·{" "}
                <a href="/air-france-flight-compensation">
                  Air France compensation
                </a>{" "}
                · <a href="/klm-flight-compensation">KLM compensation</a>
              </>
            )}
            {airport.iata === "YYZ" ? (
              <>
                {" "}
                ·{" "}
                <a href="/toronto-pearson-compensation">
                  Toronto Pearson compensation amounts and deadlines
                </a>
              </>
            ) : null}
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <ClaimPackCTA
            variant="compact"
            source={`airport-${airport.iata.toLowerCase()}`}
            guideHref={guideHref}
          />
        </div>
      </section>

      <section className="band" id="questions">
        <div className="wrap">
          <h2 className="s">{name} flight questions</h2>
          {faq.map((item) => (
            <div className="faq-item" key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="band" id="other-airports">
        <div className="wrap">
          <h2 className="s">
            Delayed and cancelled flights at other {regionLabel(airport.region)}{" "}
            airports
          </h2>
          <ul className="airport-cards">
            {sameRegion.map((a) => {
              const c = weeklyAirportCounts(a.iata);
              return (
                <li key={a.iata} className="airport-card">
                  <img src={img} srcSet={boardSrcSet(img)} sizes={BOARD_SIZES} width={960} height={640} loading="lazy" alt="" />
                  <div className="airport-card-shade" />
                  <a href={airportPath(a)}>
                    <strong>
                      {a.city} ({a.iata})
                    </strong>
                    <span>
                      {shortAirportName(a)} delayed &amp; cancelled flights
                    </span>
                    <span className="airport-card-counts">
                      {c.total > 0
                        ? `${c.cancelled} cancelled · ${c.delayed} delayed`
                        : "None listed, check anyway"}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="hint">
            <a href="/flights">
              All 54 airport pages: Europe, UK, Canada and USA
            </a>{" "}
            · <a href="/flight-status">Full daily board</a> ·{" "}
            <a href={checkerHref}>Free compensation checker</a>
          </p>
        </div>
      </section>
    </main>
  );
}
