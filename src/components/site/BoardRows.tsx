// The board's legend, flight rows and amounts line, shared by the
// homepage board, /flight-status and every airport page so the badges,
// wording and order are identical everywhere. Launch airport codes in a
// row link to that airport's page; other codes stay plain text.

import { airportPath } from "@/lib/airport-pages";
import { airportByCode, badgeClass, fmtDelay, type Flight } from "@/lib/board";

function AirportCode({ code }: { code: string }) {
  const airport = airportByCode.get(code);
  if (!airport) return <>{code}</>;
  return (
    <a
      className="board-airport-link"
      href={airportPath(airport)}
      aria-label={`${airport.city} (${code}) delayed and cancelled flights`}
    >
      {code}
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
      <span>Green = 3+ hours, compensation may apply.</span>
    </p>
  );
}

function checkerHref(f: Flight): string {
  const country = f.region === "Canada" ? "ca" : f.region === "UK" ? "uk" : f.region === "USA" ? "us" : "eu";
  const delay = f.status === "cancelled" || (f.delayMinutes ?? 0) >= 540 ? "9plus" : (f.delayMinutes ?? 0) >= 360 ? "6to9" : (f.delayMinutes ?? 0) >= 180 ? "3to6" : "under3";
  return `/claim-checker?country=${country}&issue=${f.status === "cancelled" ? "cancel" : "delay"}&date=${f.date}&delay=${delay}`;
}

export function BoardFlightList({ flights }: { flights: Flight[] }) {
  return (
    <ul className="board-list">
      {flights.map((f, i) => (
        <li key={`${f.flight}-${f.origin}-${i}`}>
          <span>
            <strong>{f.flight}</strong> <AirportCode code={f.origin} /> to{" "}
            <AirportCode code={f.destination} />
            <br />
            <span className={badgeClass(f)}>{fmtDelay(f.delayMinutes)}</span>
            <span className="board-meta">
              {" "}
              · {f.region} · {f.date}
            </span>
          </span>
          <a className="board-check" href={checkerHref(f)}>
            I was on this flight
          </a>
        </li>
      ))}
    </ul>
  );
}

export function BoardAmounts() {
  return (
    <p className="board-amounts">
      <strong>Delayed 3 hours or more or cancelled?</strong> You may be owed
      more than a meal voucher. EUR 600 / GBP 520 / CAD 1,000 / USD 2,150.{" "}
      <a href="/claim-checker">Check free</a>. No payout is promised. The
      airline decides your claim.
    </p>
  );
}
