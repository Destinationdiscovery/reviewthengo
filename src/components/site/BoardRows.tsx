// The board's legend, flight rows and amounts line, shared by the
// homepage board, /flight-status and every airport page so the badges,
// wording and order are identical everywhere. Launch airport codes in a
// row link to that airport's page; other codes stay plain text. Rows show
// city names and the airline name when the board data identifies them,
// and fall back to the airport code / flight number alone when it does not.

import { airportPath } from "@/lib/airport-pages";
import { trackHomepageCtaIfHome } from "@/lib/site";
import {
  airlineNameForFlight,
  airlinePageHrefForFlight,
  airportByCode,
  badgeClass,
  checkerHrefForFlight,
  fmtDelay,
  type Flight,
} from "@/lib/board";

function AirportName({ code }: { code: string }) {
  const airport = airportByCode.get(code);
  if (!airport) return <>{code}</>;
  return (
    <a
      className="board-airport-link"
      href={airportPath(airport)}
      aria-label={`${airport.city} (${code}) delayed and cancelled flights`}
    >
      {airport.city} ({code})
    </a>
  );
}

export function BoardLegend() {
  return (
    <p className="board-legend">
      <span className="board-badge board-badge-1h">1h+</span>
      <span className="board-badge board-badge-2h">2h+</span>
      <span className="board-badge board-badge-3h">3h+</span>
      <span className="board-badge board-badge-cancelled">Cancelled</span>
      <span>
        1h+ usually no fixed compensation. 3h+ is the strongest case,
        compensation may apply.
      </span>
    </p>
  );
}

export function BoardFlightList({ flights }: { flights: Flight[] }) {
  return (
    <div
      className="board-scroll"
      tabIndex={0}
      aria-label={`Delayed and cancelled flights, ${flights.length} total. Scroll to see more.`}
    >
      <ul className="board-list">
        {flights.map((f, i) => {
          const airline = airlineNameForFlight(f.flight);
          const airlineHref = airlinePageHrefForFlight(f.flight);
          return (
            <li key={`${f.flight}-${f.origin}-${f.date}-${i}`}>
              <span>
                <strong>{f.flight}</strong>
                {airline ? (
                  <>
                    {" "}
                    ·{" "}
                    {airlineHref ? (
                      <a href={airlineHref}>{airline}</a>
                    ) : (
                      airline
                    )}
                  </>
                ) : null}{" "}
                <AirportName code={f.origin} /> to{" "}
                <AirportName code={f.destination} />
                <br />
                <span className={badgeClass(f)}>
                  {fmtDelay(f.delayMinutes)}
                </span>
                <span className="board-meta">
                  {" "}
                  · {f.region === "US" ? "USA" : f.region}
                </span>
              </span>
              <a className="board-check" href={checkerHrefForFlight(f)} onClick={() => trackHomepageCtaIfHome("checker", "board-row")}>
                I was on this flight
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* The money line. Rendered under the hero/search, before the rows, so a
   first-time visitor reads this as money back, not only a flight tracker. */
export function BoardAmounts() {
  return (
    <p className="board-amounts board-amounts-top">
      <strong>Delayed 3 hours or more, cancelled, or bumped?</strong> You may be
      owed more than a meal voucher: up to <strong>EUR 600</strong> in Europe,{" "}
      <strong>GBP 520</strong> in the UK, <strong>CAD 1,000</strong> in Canada,
      or <strong>USD 2,150</strong> in the USA if bumped, per passenger.{" "}
      <a href="/claim-checker" onClick={() => trackHomepageCtaIfHome("checker", "board-amounts")}>Check if you are owed money for free</a>. No payout
      is promised. The airline decides your claim.
    </p>
  );
}

/* Slim repeat checker call to action shown after a capped row list, so the
   checker is never buried under the board. */
export function BoardCheckerCta({
  checkerHref = "/claim-checker",
}: {
  checkerHref?: string;
}) {
  return (
    <p className="board-amounts">
      <strong>Was your flight delayed 3 hours or more, or cancelled?</strong>{" "}
      <a href={checkerHref} onClick={() => trackHomepageCtaIfHome("checker", "board-cta")}>Check if you are owed money for free</a>. About 2
      minutes, no email, no account. Your flight may still qualify even if it is
      not on the board.
    </p>
  );
}
