// Flight details the buyer enters before checkout, so the paid pack is
// written for their exact flight. Only shown when checkout is enabled.
// The answers go to our own checkout function and are stored on the order;
// they are never sent to Stripe. The server re-checks them and refuses to
// start checkout unless the checker shows the flight may be eligible.

import { useEffect, useState } from "react";
import {
  COUNTRY_LABEL,
  DEFAULT_INPUT,
  type AirlineSize,
  type Country,
  type DelayBand,
  type Distance,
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
  country: Country;
  issue: Issue;
  delay: DelayBand;
  distance: Distance;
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
  country: DEFAULT_INPUT.country,
  issue: DEFAULT_INPUT.issue,
  delay: DEFAULT_INPUT.delay,
  distance: DEFAULT_INPUT.distance,
  size: DEFAULT_INPUT.size,
  notice: DEFAULT_INPUT.notice,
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
    scheduledArrival: d.scheduledArrival,
    actualArrival: d.actualArrival,
    expenses: d.expenses.split(/\n/).map((line) => line.trim()).filter(Boolean).map((line) => { const i = line.lastIndexOf(":"); return i > 0 ? { description: line.slice(0, i).trim(), amount: line.slice(i + 1).trim() } : { description: line, amount: "" }; }),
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

function TextField({
  id,
  label,
  value,
  onChange,
  type = "text",
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: "text" | "date" | "email";
  hint?: string;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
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
}: {
  id: string;
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
      >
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
  const [d, setD] = useState<Details>(EMPTY);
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
          Your pack is written from these answers, so fill them in before you
          buy. Fields marked required must be filled. We only start checkout
          when the checker shows your flight may be eligible. No amount is
          promised. The airline decides your claim.
        </p>
        <form
          className="card tool-form"
          onSubmit={(e) => e.preventDefault()}
          noValidate
        >
          <div className="fgrid">
            <TextField
              id="pd-name"
              label="Your full name (required)"
              value={d.fullName}
              onChange={(v) => set("fullName", v)}
            />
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
              label="Other passengers claiming with you (optional)"
              value={d.otherPassengers}
              onChange={(v) => set("otherPassengers", v)}
              hint="Full names, separated by commas."
            />
            <TextField
              id="pd-airline"
              label="Airline (required)"
              value={d.airline}
              onChange={(v) => set("airline", v)}
            />
            <TextField
              id="pd-flight"
              label="Flight number (required)"
              value={d.flightNumber}
              onChange={(v) => set("flightNumber", v)}
            />
            <TextField
              id="pd-date"
              label="Flight date (required)"
              type="date"
              value={d.flightDate}
              onChange={(v) => set("flightDate", v)}
            />
            <TextField
              id="pd-from"
              label="Departure airport or city (required)"
              value={d.departure}
              onChange={(v) => set("departure", v)}
            />
            <TextField
              id="pd-to"
              label="Final destination airport or city (required)"
              value={d.arrival}
              onChange={(v) => set("arrival", v)}
            />
            <TextField
              id="pd-booking"
              label="Booking reference (optional)"
              value={d.bookingReference}
              onChange={(v) => set("bookingReference", v)}
            />
            <TextField
              id="pd-reason"
              label="Reason the airline gave, in its words (optional)"
              value={d.airlineReason}
              onChange={(v) => set("airlineReason", v)}
            />
            <TextField id="pd-sched" label="Scheduled arrival time (optional)" value={d.scheduledArrival} onChange={(v) => set("scheduledArrival", v)} hint="For example 14:30 on the flight date." />
            <TextField id="pd-actual" label="Actual arrival time (optional)" value={d.actualArrival} onChange={(v) => set("actualArrival", v)} />
            <TextField id="pd-expenses" label="Out of pocket expenses, one per line as item: amount (optional)" value={d.expenses} onChange={(v) => set("expenses", v)} hint="For example Hotel: CAD 180. Keep receipts." />
            <TextField id="pd-paymethod" label="How you want to be paid (optional)" value={d.paymentMethod} onChange={(v) => set("paymentMethod", v)} hint="Default: original payment method." />
            <SelectField<Country>
              id="pd-country"
              label="Where did your flight start?"
              value={d.country}
              onChange={(v) => set("country", v)}
              options={COUNTRIES.map((c) => ({
                value: c,
                label: COUNTRY_LABEL[c],
              }))}
            />
            <SelectField<Issue>
              id="pd-issue"
              label="What happened to your flight?"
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
            {d.issue !== "bumped" ? (
              <SelectField<DelayBand>
                id="pd-delay"
                label="How late did you arrive at your final destination?"
                value={d.delay}
                onChange={(v) => set("delay", v)}
                options={[
                  { value: "under3", label: "Under 3 hours late" },
                  { value: "3to4", label: "3 to under 4 hours late" },
                  { value: "4to6", label: "4 to under 6 hours late" },
                  { value: "6to9", label: "6 to under 9 hours late" },
                  { value: "9plus", label: "9 hours or more late" },
                ]}
              />
            ) : (
              <SelectField<DelayBand>
                id="pd-delay"
                label="How late did you reach your destination?"
                value={d.delay}
                onChange={(v) => set("delay", v)}
                options={[
                  { value: "under3", label: "Under 3 hours late" },
                  { value: "3to6", label: "3 to under 6 hours late" },
                  { value: "6to9", label: "6 to under 9 hours late" },
                  { value: "9plus", label: "9 hours or more late" },
                ]}
              />
            )}
            {d.country === "eu" || d.country === "uk" ? (
              <SelectField<Distance>
                id="pd-distance"
                label="Flight distance"
                value={d.distance}
                onChange={(v) => set("distance", v)}
                options={[
                  { value: "short", label: "Up to 1,500 km" },
                  { value: "medium", label: "1,500 to 3,500 km" },
                  { value: "long", label: "Over 3,500 km" },
                ]}
              />
            ) : null}
            {d.country === "ca" ? (
              <SelectField<AirlineSize>
                id="pd-size"
                label="Airline size in Canada"
                value={d.size}
                onChange={(v) => set("size", v)}
                options={[
                  { value: "unsure", label: "Not sure, show both amounts" },
                  { value: "large", label: "Large airline" },
                  { value: "small", label: "Small airline" },
                ]}
              />
            ) : null}
            {(d.issue === "cancel" && d.country !== "us") || (d.country === "ca" && d.issue === "delay") ? (
              <SelectField<Notice>
                id="pd-notice"
                label="How much notice did the airline give you?"
                value={d.notice}
                onChange={(v) => set("notice", v)}
                options={[
                  { value: "unsure", label: "Not sure" },
                  { value: "under7", label: "Under 7 days" },
                  { value: "7to14", label: "7 to 14 days" },
                  { value: "over14", label: "14 days or more" },
                ]}
              />
            ) : null}
            {d.country === "ca" ? (<>
              <SelectField<Cause> id="pd-cause" label="APPR cause category" value={d.cause} onChange={(v) => set("cause", v)} options={[
                { value: "unsure", label: "Not sure / no category given" },
                { value: "within", label: "Within control, not safety" },
                { value: "safety", label: "Within control but required for safety" },
                { value: "outside", label: "Outside control, for example weather" },
              ]} />
              {d.issue !== "bumped" ? <SelectField<"" | "yes" | "no"> id="pd-carefund" label="Rebooking or refund?" value={d.acceptedRebooking} onChange={(v) => set("acceptedRebooking", v)} options={[
                { value: "", label: "Not sure / not decided" }, { value: "yes", label: "Accepted rebooking" }, { value: "no", label: "Chose a refund instead" },
              ]} /> : null}
            </>) : null}
            {d.country === "eu" && d.distance === "long" ? (
              <SelectField<"" | "yes" | "no"> id="pd-intra" label="Were both airports inside the EU?" value={d.intraRegion} onChange={(v) => set("intraRegion", v)} options={[
                { value: "", label: "Not sure" }, { value: "yes", label: "Yes, both inside EU" }, { value: "no", label: "No" },
              ]} />
            ) : null}
            {(d.country === "eu" || d.country === "uk") && d.issue === "cancel" && d.notice !== "over14" ? (
              <SelectField<Reroute> id="pd-reroute" label="Did rerouting meet the exception times?" value={d.reroute} onChange={(v) => set("reroute", v)} options={[
                { value: "unsure", label: "Not sure / no rerouting offered" },
                { value: "exception", label: "Yes, inside exception departure and arrival times" },
                { value: "none", label: "No, outside those times or none offered" },
              ]} />
            ) : null}
            {d.country === "us" && d.issue === "bumped" ? (<>
              <SelectField<UsTrip> id="pd-ustrip" label="Domestic or international?" value={d.usTrip} onChange={(v) => set("usTrip", v)} options={[
                { value: "unsure", label: "Not sure" }, { value: "domestic", label: "Domestic" }, { value: "international", label: "International" },
              ]} />
              <SelectField<DeniedDelay> id="pd-denieddelay" label="Substitute transport arrival delay" value={d.deniedDelay} onChange={(v) => set("deniedDelay", v)} options={[
                { value: "unsure", label: "Not sure" }, { value: "under1", label: "1 hour or less" }, { value: "1to2", label: "Over 1 to under 2 hours" }, { value: "2to4", label: "2 to under 4 hours" }, { value: "4plus", label: "4 hours or more" },
              ]} />
            </>) : null}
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
                  label="Did you accept a rebooking, credit, or voucher?"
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
          <p className="hint">
            Your answers are sent only to ReviewThenGo to write your pack, and
            are not shared with the payment provider. General information
            templates, not legal advice.
          </p>
        </form>
      </div>
    </section>
  );
}
