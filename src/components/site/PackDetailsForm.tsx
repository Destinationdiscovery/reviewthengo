// Flight details the buyer enters before checkout, so the paid pack is
// written for their exact flight. Only shown when checkout is enabled.
// The answers go to our own checkout function and are stored on the order;
// they are never sent to Stripe. The server re-checks them and refuses to
// start checkout unless the checker shows the flight may be eligible.

import { useEffect, useState } from "react";
import { trackClaimCta } from "@/lib/site";
import {
  COUNTRY_LABEL,
  type AirlineSize,
  type Country,
  type Issue,
  type Notice,
  type Cause,
  type Reroute,
  type UsTrip,
  type DeniedDelay,
} from "@/lib/checker";

type Details = {
  fullName: string;
  email: string;
  address: string;
  otherPassengers: string;
  airline: string;
  flightNumber: string;
  flightDate: string;
  departure: string;
  arrival: string;
  bookingReference: string;
  airlineReason: string;
  denialReasonWording: string;
  claimSentDate: string;
  denialDate: string;
  denialAcknowledged: boolean;
  country: Country | "";
  issue: Issue | "";
  delay: string;
  distance: string;
  passengerCount: number;
  size: AirlineSize;
  notice: Notice;
  ticketPrice: string;
  acceptedRebooking: "" | "yes" | "no";
  scheduledArrival: string;
  actualArrival: string;
  expenses: string;
  paymentMethod: string;
  cause: Cause;
  intraRegion: "" | "yes" | "no";
  reroute: Reroute;
  usTrip: UsTrip;
  deniedDelay: DeniedDelay;
};

const EMPTY: Details = {
  fullName: "",
  email: "",
  address: "",
  otherPassengers: "",
  airline: "",
  flightNumber: "",
  flightDate: "",
  departure: "",
  arrival: "",
  bookingReference: "",
  airlineReason: "",
  denialReasonWording: "",
  claimSentDate: "",
  denialDate: "",
  denialAcknowledged: false,
  // No defaults: absent checker answers start unselected, never Canada.
  country: "",
  issue: "",
  delay: "",
  distance: "",
  passengerCount: 1,
  size: "unsure",
  notice: "unsure",
  ticketPrice: "",
  acceptedRebooking: "",
  scheduledArrival: "",
  actualArrival: "",
  expenses: "",
  paymentMethod: "",
  cause: "unsure",
  intraRegion: "",
  reroute: "unsure",
  usTrip: "unsure",
  deniedDelay: "unsure",
};

const COUNTRIES: Country[] = ["eu", "uk", "ca", "us"];

// Prefill from the checker link:
// /claim-pack?country&issue&date&delay&distance&passengers&flight&origin&
// destination&cause&intra&reroute&size&notice&ustrip&denieddelay
// Parsed as plain strings against allowlists, so unknown or "unsure"
// checker values never break the form. Server eligibility is still enforced.
const pick = (
  v: string | null,
  allowed: string[],
  aliases: Record<string, string> = {},
) => {
  const raw = (v ?? "").trim().toLowerCase();
  const value = aliases[raw] ?? raw;
  return allowed.includes(value) ? value : "";
};
const text = (v: string | null) => (v ?? "").trim().slice(0, 80);
const AIRLINES: Record<string, string> = {
  AM: "Aeromexico",
  CM: "Copa Airlines",
  AV: "Avianca",
  LA: "LATAM Airlines",
  AD: "Azul",
  G3: "Gol",
  AR: "Aerolineas Argentinas",
  BA: "British Airways",
  AC: "Air Canada",
  WS: "WestJet",
  PD: "Porter Airlines",
  AF: "Air France",
  KL: "KLM",
  LH: "Lufthansa",
  LX: "SWISS",
  OS: "Austrian Airlines",
  IB: "Iberia",
  VY: "Vueling",
  U2: "easyJet",
  FR: "Ryanair",
  EI: "Aer Lingus",
  TP: "TAP Air Portugal",
  SK: "SAS",
  AY: "Finnair",
  TK: "Turkish Airlines",
  EK: "Emirates",
  QR: "Qatar Airways",
  AA: "American Airlines",
  DL: "Delta Air Lines",
  UA: "United Airlines",
  WN: "Southwest Airlines",
  B6: "JetBlue",
  AS: "Alaska Airlines",
  F9: "Frontier Airlines",
  NK: "Spirit Airlines",
  TS: "Air Transat",
  WG: "Sunwing Airlines",
  F8: "Flair Airlines",
  "8P": "Pacific Coastal Airlines",
  QK: "Air Canada Express",
  E6: "Eurowings",
  EW: "Eurowings",
  SN: "Brussels Airlines",
  AZ: "ITA Airways",
  LO: "LOT Polish Airlines",
  OK: "Czech Airlines",
  A3: "Aegean Airlines",
  VS: "Virgin Atlantic",
  TOM: "TUI Airways",
  BY: "TUI Airways",
  LS: "Jet2",
  MT: "Thomas Cook Airlines",
};
export function airlineFromFlight(flight: string): string {
  const clean = flight.trim().toUpperCase().replace(/[\s-]/g, "");
  // Parse the leading letters only: AM4 is Aeromexico flight 4, so the
  // designator is "AM", never "AM4". IATA designators are 2 characters
  // (BA811, U2123, 8P456); a 3-letter prefix is only a code when it is
  // all letters before a digit (TOM123), never BA8.
  const letters = clean.match(/^[A-Z]+/)?.[0] ?? "";
  const byLetters =
    letters.length >= 2 && /^\d/.test(clean.slice(2))
      ? AIRLINES[letters.slice(0, 2)]
      : undefined;
  if (byLetters) return byLetters;
  const two = clean.slice(0, 2);
  if (AIRLINES[two]) return AIRLINES[two];
  const three = clean.match(/^[A-Z]{3}(?=\d)/)?.[0] ?? "";
  if (three && AIRLINES[three]) return AIRLINES[three];
  return /^[A-Z0-9]{2}$/.test(two) ? two : "";
}

export function detailsFromSearch(search: string): Details {
  const q = new URLSearchParams(search);
  const date = text(q.get("date"));
  const passengers = Number.parseInt(q.get("passengers") ?? "", 10);
  const intra = pick(q.get("intra"), ["yes", "no"], {
    true: "yes",
    false: "no",
    "1": "yes",
    "0": "no",
  });
  return {
    ...EMPTY,
    airline: airlineFromFlight(text(q.get("flight"))),
    flightNumber: text(q.get("flight")),
    flightDate: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : "",
    departure: text(q.get("origin")),
    arrival: text(q.get("destination")),
    passengerCount: Number.isFinite(passengers)
      ? Math.min(9, Math.max(1, passengers))
      : 1,
    country: pick(q.get("country"), COUNTRIES, {
      canada: "ca",
      europe: "eu",
      usa: "us",
      "united-kingdom": "uk",
    }) as Details["country"],
    issue: pick(q.get("issue"), ["delay", "cancel", "bumped"], {
      cancelled: "cancel",
      canceled: "cancel",
      denied: "bumped",
    }) as Details["issue"],
    delay: pick(q.get("delay"), [
      "under3",
      "3to4",
      "4to6",
      "3to6",
      "6to9",
      "9plus",
      "unsure",
    ]),
    distance: pick(q.get("distance"), ["short", "medium", "long", "unsure"]),
    size: (pick(q.get("size"), ["large", "small", "unsure"]) ||
      "unsure") as AirlineSize,
    notice: (pick(q.get("notice"), [
      "atAirport",
      "under7",
      "7to14",
      "over14",
      "unsure",
    ]) || "unsure") as Notice,
    cause: (pick(q.get("cause"), ["within", "safety", "outside", "unsure"]) ||
      "unsure") as Cause,
    intraRegion: intra as Details["intraRegion"],
    reroute: (pick(q.get("reroute"), ["exception", "none", "unsure"]) ||
      "unsure") as Reroute,
    usTrip: (pick(q.get("ustrip"), ["domestic", "international", "unsure"]) ||
      "unsure") as UsTrip,
    deniedDelay: (pick(q.get("denieddelay"), [
      "under1",
      "1to2",
      "2to4",
      "4plus",
      "unsure",
    ]) || "unsure") as DeniedDelay,
  };
}

/** Shape stored on the order and read by the pack generator. */
export function toPackInputs(d: Details): Record<string, unknown> {
  const additionalPassengers = d.otherPassengers
    .split(/[\n,]/)
    .map((name) => name.trim())
    .filter(Boolean);
  return {
    passenger: { fullName: d.fullName, email: d.email, address: d.address },
    additionalPassengers,
    airline: d.airline,
    flightNumber: d.flightNumber,
    flightDate: d.flightDate,
    departure: d.departure,
    arrival: d.arrival,
    bookingReference: d.bookingReference,
    airlineReason: d.airlineReason,
    denial: {
      reasonWording: d.denialReasonWording,
      claimSentDate: d.claimSentDate,
      denialDate: d.denialDate,
      acknowledged: d.denialAcknowledged,
    },
    scheduledArrival: d.scheduledArrival,
    actualArrival: d.actualArrival,
    expenses: d.expenses
      .split(/\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const i = line.lastIndexOf(":");
        return i > 0
          ? {
              description: line.slice(0, i).trim(),
              amount: line.slice(i + 1).trim(),
            }
          : { description: line, amount: "" };
      }),
    paymentMethod: d.paymentMethod || undefined,
    checker: {
      country: d.country,
      issue: d.issue,
      delay: d.delay,
      distance: d.distance,
      size: d.size,
      notice: d.notice,
      ticketPrice: d.ticketPrice,
      acceptedRebooking:
        d.acceptedRebooking === "" ? null : d.acceptedRebooking === "yes",
      cause: d.cause,
      intraRegion: d.intraRegion === "" ? null : d.intraRegion === "yes",
      reroute: d.reroute,
      usTrip: d.usTrip,
      deniedDelay: d.deniedDelay,
    },
  };
}

const clearFieldError = (el: HTMLElement) => {
  el.classList.remove("field-error");
  el.removeAttribute("aria-invalid");
};

function TextField({
  id,
  label,
  value,
  onChange,
  type = "text",
  hint,
  requiredLabel,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: "text" | "date" | "email";
  hint?: string;
  requiredLabel?: string;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        data-required={requiredLabel}
        aria-required={requiredLabel ? true : undefined}
        onChange={(e) => {
          clearFieldError(e.currentTarget);
          onChange(e.target.value);
        }}
      />
      {hint ? <p className="hint">{hint}</p> : null}
    </div>
  );
}

function SelectField<T extends string>({
  id,
  label,
  value,
  onChange,
  options,
  requiredLabel,
  placeholder,
}: {
  id: string;
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
  requiredLabel?: string;
  placeholder?: string;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        value={value}
        data-required={requiredLabel}
        aria-required={requiredLabel ? true : undefined}
        onChange={(e) => {
          clearFieldError(e.currentTarget);
          onChange(e.target.value as T);
        }}
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function PackDetailsForm({
  onChange,
}: {
  onChange: (packInputs: Record<string, unknown>) => void;
}) {
  const [d, setD] = useState<Details>(() =>
    typeof window === "undefined"
      ? EMPTY
      : detailsFromSearch(window.location.search),
  );
  const set = <K extends keyof Details>(key: K, value: Details[K]) =>
    setD((prev) => ({ ...prev, [key]: value }));

  useEffect(() => {
    onChange(toPackInputs(d));
  }, [d, onChange]);

  return (
    <section className="band" aria-label="Your flight details">
      <div className="wrap">
        <h2 className="s">Your flight details.</h2>
        <p className="sub">
          6 letter fields, plus 3 eligibility answers below them (where your
          flight started, what happened, how late you arrived; Europe and UK
          flights also need the distance). Eligibility answers are prefilled if
          you came from the checker, so checkout only starts when your flight
          may be eligible. Optional letter details are collapsed at the end;
          skip any of them. No amount is promised. The airline decides your
          claim.
        </p>
        <p className="hint">
          Came from the checker? Your checker answers travelled in this
          page&apos;s web address, which is why they are prefilled; check them,
          and do not share that link if you would rather keep your flight
          details to yourself. Nothing on this form is sent anywhere until you
          start checkout.
        </p>
        <form
          className="card tool-form"
          onSubmit={(e) => e.preventDefault()}
          noValidate
        >
          <h3>6 required fields</h3>
          <div className="fgrid">
            <TextField
              id="pd-name"
              label="Your full name (required)"
              requiredLabel="Your full name"
              value={d.fullName}
              onChange={(v) => set("fullName", v)}
            />
            <TextField
              id="pd-airline"
              label="Airline (required)"
              requiredLabel="Airline"
              value={d.airline}
              onChange={(v) => set("airline", v)}
            />
            <TextField
              id="pd-flight"
              label="Flight number (required)"
              requiredLabel="Flight number"
              value={d.flightNumber}
              onChange={(v) => set("flightNumber", v)}
            />
            <TextField
              id="pd-date"
              label="Flight date (required)"
              requiredLabel="Flight date"
              type="date"
              value={d.flightDate}
              onChange={(v) => set("flightDate", v)}
            />
            <TextField
              id="pd-from"
              label="Departure airport or city (required)"
              requiredLabel="Departure airport or city"
              value={d.departure}
              onChange={(v) => set("departure", v)}
            />
            <TextField
              id="pd-to"
              label="Final destination airport or city (required)"
              requiredLabel="Final destination airport or city"
              value={d.arrival}
              onChange={(v) => set("arrival", v)}
            />
          </div>
          {d.passengerCount > 1 ? (
            <p className="hint" role="note">
              The checker said {d.passengerCount} passengers in total. Add the
              other {d.passengerCount - 1}{" "}
              {d.passengerCount - 1 === 1 ? "passenger" : "passengers"} by full
              name under optional letter details below, so every claimant is
              named in the letter.
            </p>
          ) : null}

          <h3>Eligibility questions (3 required answers)</h3>
          <p className="hint">
            These check the rule for your flight before checkout. Choose an
            answer for each one shown; &ldquo;not sure&rdquo; will not start
            checkout, and nothing is charged while you work it out.
          </p>
          {d.country === "us" && d.issue === "delay" ? (
            <p className="hint" role="note">
              <strong>USA delay alone:</strong> there is no fixed payment for a
              delay alone in the USA, so checkout will not start for this
              combination and you should not buy a pack for it. If the flight
              was cancelled or significantly changed and you chose not to
              travel, choose &ldquo;Cancelled&rdquo; above. Otherwise read the{" "}
              <a
                href="/free-guide#us"
                onClick={() => trackClaimCta("claim-pack-form", "free-guide")}
              >
                USA section of the free guide
              </a>{" "}
              for what a delayed USA flight can still get.
            </p>
          ) : null}
          {d.country !== "" &&
          d.issue !== "" &&
          (d.delay === "unsure" ||
            d.delay === "" ||
            ((d.country === "eu" || d.country === "uk") &&
              (d.distance === "unsure" || d.distance === "")) ||
            (d.notice === "unsure" &&
              ((d.issue === "cancel" && d.country !== "us") ||
                (d.country === "ca" && d.issue === "delay"))) ||
            (d.reroute === "unsure" &&
              d.issue === "cancel" &&
              (d.country === "eu" || d.country === "uk"))) ? (
            <div className="hint" role="note">
              <p>
                <strong>
                  Not sure yet? That is fine, and nothing is charged.
                </strong>{" "}
                Checkout only starts once the answers above are settled, so
                check the one you are unsure of, then come back:
              </p>
              <ul>
                <li>
                  How late: compare the scheduled arrival on your booking with
                  when you actually arrived at your final destination (airline
                  app, boarding pass, or your own messages from that day).
                  Arrival time counts, not departure.
                </li>
                <li>
                  Distance: the route distance between your departure and final
                  destination airports; the free checker explains the bands.
                </li>
                <li>
                  Notice and rerouting: the date and times in the airline&apos;s
                  cancellation email or text, and the replacement flight it
                  offered.
                </li>
              </ul>
              <p>
                Still unsure? Run the <a href="/claim-checker">free checker</a>:
                it shows what may apply under each answer, so you can see
                whether the pack is worth it before paying. Or read your country
                section in the{" "}
                <a
                  href="/free-guide"
                  onClick={() => trackClaimCta("claim-pack-form", "free-guide")}
                >
                  free guide
                </a>{" "}
                and file yourself for free. If the settled answer means no fixed
                payment may apply, do not buy the pack.
              </p>
            </div>
          ) : null}
          <div className="fgrid">
            <SelectField<Country | "">
              id="pd-country"
              label="Where did your flight start? (required)"
              requiredLabel="Where your flight started"
              placeholder="Choose where your flight started"
              value={d.country}
              onChange={(v) => set("country", v)}
              options={COUNTRIES.map((c) => ({
                value: c,
                label: COUNTRY_LABEL[c],
              }))}
            />
            <SelectField<Issue | "">
              id="pd-issue"
              label="What happened to your flight? (required)"
              requiredLabel="What happened to your flight"
              placeholder="Choose what happened"
              value={d.issue}
              onChange={(v) => set("issue", v)}
              options={[
                { value: "delay", label: "Delayed, I arrived late" },
                { value: "cancel", label: "Cancelled" },
                {
                  value: "bumped",
                  label: "Denied boarding (bumped from an oversold flight)",
                },
              ]}
            />
            <SelectField<string>
              id="pd-delay"
              label={
                d.issue === "cancel"
                  ? "Were you rerouted? If so, how late did you arrive? (required)"
                  : d.issue === "bumped"
                    ? "How late did you reach your destination? (required)"
                    : "How late did you arrive at your final destination? (required)"
              }
              requiredLabel="How late you arrived"
              placeholder="Choose how late you arrived"
              value={d.delay}
              onChange={(v) => set("delay", v)}
              options={[
                ...(d.issue === "cancel"
                  ? [
                      {
                        value: "notravel",
                        label: "Not rerouted / chose a refund, did not travel",
                      },
                    ]
                  : []),
                { value: "under3", label: "Under 3 hours late" },
                ...(d.issue === "bumped"
                  ? [{ value: "3to6", label: "3 to under 6 hours late" }]
                  : [
                      { value: "3to4", label: "3 to under 4 hours late" },
                      { value: "4to6", label: "4 to under 6 hours late" },
                      ...(d.delay === "3to6"
                        ? [{ value: "3to6", label: "3 to under 6 hours late" }]
                        : []),
                    ]),
                { value: "6to9", label: "6 to under 9 hours late" },
                { value: "9plus", label: "9 hours or more late" },
                { value: "unsure", label: "Not sure yet" },
              ]}
            />
            {d.country === "eu" || d.country === "uk" ? (
              <SelectField<string>
                id="pd-distance"
                label="Flight distance (required)"
                requiredLabel="Flight distance"
                placeholder="Choose the flight distance"
                value={d.distance}
                onChange={(v) => set("distance", v)}
                options={[
                  { value: "short", label: "Up to 1,500 km" },
                  { value: "medium", label: "1,500 to 3,500 km" },
                  { value: "long", label: "Over 3,500 km" },
                  { value: "unsure", label: "Not sure yet" },
                ]}
              />
            ) : null}
            {d.country === "ca" ? (
              <SelectField<AirlineSize>
                id="pd-size"
                label="Airline size in Canada (optional, affects the amount shown)"
                value={d.size}
                onChange={(v) => set("size", v)}
                options={[
                  { value: "unsure", label: "Not sure, show both amounts" },
                  { value: "large", label: "Large airline" },
                  { value: "small", label: "Small airline" },
                ]}
              />
            ) : null}
            {d.country !== "" &&
            ((d.issue === "cancel" && d.country !== "us") ||
              (d.country === "ca" && d.issue === "delay")) ? (
              <SelectField<Notice>
                id="pd-notice"
                label="How much notice did the airline give you? (required)"
                value={d.notice}
                onChange={(v) => set("notice", v)}
                options={[
                  { value: "unsure", label: "Not sure" },
                  {
                    value: "atAirport",
                    label: "At the airport / under 1 hour before",
                  },
                  { value: "under7", label: "Under 7 days" },
                  { value: "7to14", label: "7 to 14 days" },
                  { value: "over14", label: "14 days or more" },
                ]}
              />
            ) : null}
            {d.country === "ca" ? (
              <>
                <SelectField<Cause>
                  id="pd-cause"
                  label="APPR cause category (optional, affects eligibility)"
                  value={d.cause}
                  onChange={(v) => set("cause", v)}
                  options={[
                    { value: "unsure", label: "Not sure / no category given" },
                    { value: "within", label: "Within control, not safety" },
                    {
                      value: "safety",
                      label: "Within control but required for safety",
                    },
                    {
                      value: "outside",
                      label: "Outside control, for example weather",
                    },
                  ]}
                />
                {d.issue !== "bumped" && d.issue !== "" ? (
                  <SelectField<"" | "yes" | "no">
                    id="pd-carefund"
                    label="Rebooking or refund? (optional)"
                    value={d.acceptedRebooking}
                    onChange={(v) => set("acceptedRebooking", v)}
                    options={[
                      { value: "", label: "Not sure / not decided" },
                      { value: "yes", label: "Accepted rebooking" },
                      { value: "no", label: "Chose a refund instead" },
                    ]}
                  />
                ) : null}
              </>
            ) : null}
            {d.country === "eu" && d.distance === "long" ? (
              <SelectField<"" | "yes" | "no">
                id="pd-intra"
                label="Were both airports inside the EU? (optional, affects the amount)"
                value={d.intraRegion}
                onChange={(v) => set("intraRegion", v)}
                options={[
                  { value: "", label: "Not sure" },
                  { value: "yes", label: "Yes, both inside EU" },
                  { value: "no", label: "No" },
                ]}
              />
            ) : null}
            {(d.country === "eu" || d.country === "uk") &&
            d.issue === "cancel" &&
            d.notice !== "over14" ? (
              <SelectField<Reroute>
                id="pd-reroute"
                label="Did rerouting meet the exception times? (required)"
                value={d.reroute}
                onChange={(v) => set("reroute", v)}
                options={[
                  { value: "unsure", label: "Not sure / no rerouting offered" },
                  {
                    value: "exception",
                    label: "Yes, inside exception departure and arrival times",
                  },
                  {
                    value: "none",
                    label: "No, outside those times or none offered",
                  },
                ]}
              />
            ) : null}
            {d.country === "us" && d.issue === "bumped" ? (
              <>
                <SelectField<UsTrip>
                  id="pd-ustrip"
                  label="Domestic or international? (optional, affects the amount)"
                  value={d.usTrip}
                  onChange={(v) => set("usTrip", v)}
                  options={[
                    { value: "unsure", label: "Not sure" },
                    { value: "domestic", label: "Domestic" },
                    { value: "international", label: "International" },
                  ]}
                />
                <SelectField<DeniedDelay>
                  id="pd-denieddelay"
                  label="Substitute transport arrival delay (optional, affects the amount)"
                  value={d.deniedDelay}
                  onChange={(v) => set("deniedDelay", v)}
                  options={[
                    { value: "unsure", label: "Not sure" },
                    { value: "under1", label: "1 hour or less" },
                    { value: "1to2", label: "Over 1 to under 2 hours" },
                    { value: "2to4", label: "2 to under 4 hours" },
                    { value: "4plus", label: "4 hours or more" },
                  ]}
                />
              </>
            ) : null}
            {d.country === "us" && d.issue === "cancel" ? (
              <>
                <TextField
                  id="pd-price"
                  label="Price of the unused part of your ticket, in dollars (optional)"
                  value={d.ticketPrice}
                  onChange={(v) => set("ticketPrice", v)}
                />
                <SelectField<"" | "yes" | "no">
                  id="pd-rebook"
                  label="Did you accept a rebooking, credit, or voucher? (optional, affects a refund claim)"
                  value={d.acceptedRebooking}
                  onChange={(v) => set("acceptedRebooking", v)}
                  options={[
                    { value: "", label: "Not sure yet" },
                    { value: "no", label: "No, I chose not to travel" },
                    { value: "yes", label: "Yes, I accepted one" },
                  ]}
                />
              </>
            ) : null}
          </div>

          <div className="fgrid">
            <TextField
              id="pd-denial-wording"
              label="Airline denial wording, exact words if denied (for Denial Pack)"
              value={d.denialReasonWording}
              onChange={(v) => set("denialReasonWording", v)}
            />
            <TextField
              id="pd-claim-sent"
              label="Date you sent your claim (optional)"
              type="date"
              value={d.claimSentDate}
              onChange={(v) => set("claimSentDate", v)}
            />
            <TextField
              id="pd-denial-date"
              label="Date airline denied or last replied (optional)"
              type="date"
              value={d.denialDate}
              onChange={(v) => set("denialDate", v)}
            />
            <label className="hint">
              <input
                type="checkbox"
                checked={d.denialAcknowledged}
                onChange={(e) => set("denialAcknowledged", e.target.checked)}
              />{" "}
              I understand this pack helps me challenge a denial or silence. It
              does not promise payment, and truly ineligible flights should use
              the free guide instead.
            </label>
          </div>
          <details>
            <summary>Optional letter details (9 fields, skip any)</summary>
            <p className="hint">
              Only if you want them printed in your letters. The email here goes
              on the letter; it is not the checkout email that receives your
              download and receipt.
            </p>
            <div className="fgrid">
              <TextField
                id="pd-email"
                label="Email to print on your letters (optional)"
                type="email"
                value={d.email}
                onChange={(v) => set("email", v)}
              />
              <TextField
                id="pd-address"
                label="Postal address to print on your letters (optional)"
                value={d.address}
                onChange={(v) => set("address", v)}
              />
              <TextField
                id="pd-others"
                label="Other passengers claiming with you (optional, but name everyone claiming)"
                value={d.otherPassengers}
                onChange={(v) => set("otherPassengers", v)}
                hint={
                  d.passengerCount > 1
                    ? `Checker total: ${d.passengerCount} passengers. Full names of the other ${d.passengerCount - 1}, separated by commas.`
                    : "Full names, separated by commas."
                }
              />
              <TextField
                id="pd-booking"
                label="Booking reference (optional, helps the airline find you)"
                value={d.bookingReference}
                onChange={(v) => set("bookingReference", v)}
              />
              <TextField
                id="pd-reason"
                label="Reason the airline gave, in its words (optional, helps your letter)"
                value={d.airlineReason}
                onChange={(v) => set("airlineReason", v)}
              />
              <TextField
                id="pd-sched"
                label="Scheduled arrival time (optional)"
                value={d.scheduledArrival}
                onChange={(v) => set("scheduledArrival", v)}
                hint="For example 14:30 on the flight date."
              />
              <TextField
                id="pd-actual"
                label="Actual arrival time (optional)"
                value={d.actualArrival}
                onChange={(v) => set("actualArrival", v)}
              />
              <TextField
                id="pd-expenses"
                label="Out of pocket expenses, one per line as item: amount (optional, printed in your letter)"
                value={d.expenses}
                onChange={(v) => set("expenses", v)}
                hint="For example Hotel: CAD 180. Keep receipts."
              />
              <TextField
                id="pd-paymethod"
                label="How you want to be paid (optional)"
                value={d.paymentMethod}
                onChange={(v) => set("paymentMethod", v)}
                hint="Default: original payment method."
              />
            </div>
          </details>
          <p className="hint">
            Privacy: nothing here is sent until you start checkout. Then your
            answers go to ReviewThenGo only, to write your pack, and are stored
            with your order; they are not shared with the payment provider, and
            your card details never touch this site. You can ask us to delete
            your order details, subject to records we must keep for tax and
            payment disputes. See the{" "}
            <a href="/privacy-policy">privacy policy</a>. General information
            templates, not legal advice.
          </p>
        </form>
      </div>
    </section>
  );
}
