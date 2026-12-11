// Free claim checker for ReviewThenGo.
//
// Four country tabs, six questions at most, instant result, no gate, no
// email before the result, nothing typed is sent or saved. Result wording
// comes from src/lib/checker.ts, which uses the exact templates Tommy
// approved on 9 Dec 2026. Eligible results link to the free guide on this
// site. The Claim Pack and Money Guide are coming soon and are not for sale,
// so nothing here sells anything or takes payment.

import { useRef, useState, type FormEvent } from "react";
import {
  checkFlight,
  COUNTRY_LABEL,
  DEFAULT_INPUT,
  DISCLAIMER_LINE,
  type CheckerInput,
  type CheckerResult,
  type Country,
  type DelayBand,
  type Distance,
  type AirlineSize,
  type Issue,
  type Notice,
} from "@/lib/checker";

const COUNTRIES: Country[] = ["ca", "eu", "uk", "us"];

const AMOUNT_PREVIEW: Record<Country, string> = {
  ca: "$400 / $700 / $1,000",
  eu: "€250 / €400 / €600",
  uk: "£220 / £350 / £520",
  us: "Refunds, not delay cash",
};

const AMOUNT_NOTE: Record<Country, string> = {
  ca: "On a large airline for arrival delays of 3, 6 and 9 hours. Small airlines pay $125 / $250 / $500. Denied boarding pays up to $2,400.",
  eu: "By flight distance, for arrival delays of 3 hours or more and most cancellations, on flights covered by EU261.",
  uk: "By flight distance, for arrival delays of 3 hours or more and most cancellations, on flights covered by UK261.",
  us: "No automatic cash for domestic delays. If the airline cancels or significantly changes your flight and you choose not to travel, your refund is automatic.",
};

const DEADLINE_NOTE: Record<Country, string> = {
  ca: "Claim within 1 year of the flight, in writing.",
  eu: "No single EU-wide deadline, national law sets it, and the checker says so rather than inventing one.",
  uk: "Claim with the airline first, escalate 8 weeks after you claim if they have not settled it.",
  us: "Denied boarding on an oversold flight does pay set amounts under DOT rules.",
};

function Select<T extends string>({
  id,
  label,
  value,
  onChange,
  options,
  hint,
}: {
  id: string;
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
  hint?: string;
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
      {hint ? <p className="hint">{hint}</p> : null}
    </div>
  );
}

export function CheckerResultCard({ result }: { result: CheckerResult }) {
  return (
    <div className="card" aria-live="polite">
      <h2>{result.headline}</h2>
      <p className="sumline">
        <strong>{result.sentence}</strong>
      </p>
      <p className="note">Rule: {result.rule}</p>
      <p className="note">What still has to be true: {result.condition}</p>
      <p className="note">
        <strong>Deadline.</strong> {result.deadline}
      </p>
      <p className="note">
        <strong>Next step.</strong> {result.nextStep}
      </p>
      {result.eligible === true ? (
        <div className="pack-cta">
          <h3>Ready to claim it? Read the free guide</h3>
          <p>
            The free guide shows you how to file the claim yourself, step by
            step: what to gather, what to put in your letter, the amounts and
            deadlines for your country, and what to do if the airline refuses
            or does not reply.
          </p>
          <div className="btns">
            <a className="btn solid" href={`/free-guide#${result.pack}`}>
              Read the free guide
            </a>
          </div>
          <p className="hint">
            A Claim Pack with a letter written for this exact flight is coming
            soon.
          </p>
        </div>
      ) : result.eligible === false ? (
        <p className="hint">
          Want to understand the rule and what would need to change?{" "}
          <a href={`/free-guide#${result.pack}`}>Read the free guide</a>.
        </p>
      ) : null}
      <p className="hint">{DISCLAIMER_LINE}</p>
    </div>
  );
}

function countryFromUrl(fallback: Country): Country {
  if (typeof window === "undefined") return fallback;
  const c = new URLSearchParams(window.location.search).get("country");
  return c === "ca" || c === "eu" || c === "uk" || c === "us" ? c : fallback;
}

export default function Checker({
  initialCountry = "ca",
}: {
  initialCountry?: Country;
}) {
  const [input, setInput] = useState<CheckerInput>(() => ({
    ...DEFAULT_INPUT,
    country: countryFromUrl(initialCountry),
  }));
  const [result, setResult] = useState<CheckerResult | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  function set<K extends keyof CheckerInput>(key: K, value: CheckerInput[K]) {
    setInput((f) => ({ ...f, [key]: value }));
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setResult(checkFlight(input));
    resultRef.current?.scrollIntoView?.({ behavior: "smooth", block: "start" });
  }

  function onCountry(country: Country) {
    setInput((f) => ({ ...f, country }));
    setResult(null);
  }

  const showDistance = input.country === "eu" || input.country === "uk";
  const showSize = input.country === "ca";
  const showNotice = input.issue === "cancel" && input.country !== "us";
  const showUsa = input.country === "us";

  return (
    <div id="checker">
      <div className="tabs" role="tablist" aria-label="Check by country">
        {COUNTRIES.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={input.country === c}
            className={input.country === c ? "tab active" : "tab"}
            onClick={() => onCountry(c)}
          >
            {COUNTRY_LABEL[c]}
          </button>
        ))}
      </div>

      <div className="wrap tool-grid stacked" id="tool">
        <div className="result" ref={resultRef}>
          {result ? (
            <CheckerResultCard result={result} />
          ) : (
            <div className="card">
              <h2>Your result will show here</h2>
              <p className="note">
                Answer the questions, press Check my flight, and the checker
                names the rule that covers your flight, the amount it sets per
                passenger, and your claim deadline as a calendar date where the
                rule sets one; for EU261 we show the national time limit for
                the country you claim in.
              </p>
              <p className="hint">{DISCLAIMER_LINE}</p>
            </div>
          )}
        </div>

        <form className="card tool-form" onSubmit={onSubmit} noValidate>
          <h2>Check my flight</h2>
          <p className="hint">
            Free, about 2 minutes, no email, no account, and nothing you type is
            sent or saved.
          </p>
          <div className="fgrid">
            <Select<Issue>
              id="ck-issue"
              label="What happened to your flight?"
              value={input.issue}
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
            <div className="field">
              <label htmlFor="ck-date">Flight date</label>
              <input
                id="ck-date"
                type="date"
                value={input.flightDate}
                onChange={(e) => set("flightDate", e.target.value)}
                required
              />
              <p className="hint">
                We need the date to work out your claim deadline.
              </p>
            </div>
            {input.issue !== "bumped" ? (
              <Select<DelayBand>
                id="ck-delay"
                label="How late did you arrive at your final destination?"
                value={input.delay}
                onChange={(v) => set("delay", v)}
                options={[
                  { value: "under3", label: "Under 3 hours late" },
                  { value: "3to6", label: "3 to under 6 hours late" },
                  { value: "6to9", label: "6 to under 9 hours late" },
                  { value: "9plus", label: "9 hours or more late" },
                ]}
                hint="Delay is measured at your final destination, not at departure."
              />
            ) : (
              <Select<DelayBand>
                id="ck-delay"
                label="How late did you reach your destination?"
                value={input.delay}
                onChange={(v) => set("delay", v)}
                options={[
                  { value: "under3", label: "Under 6 hours late" },
                  { value: "6to9", label: "6 to 9 hours late" },
                  { value: "9plus", label: "Over 9 hours late" },
                ]}
              />
            )}
            {showDistance ? (
              <Select<Distance>
                id="ck-distance"
                label="Flight distance"
                value={input.distance}
                onChange={(v) => set("distance", v)}
                options={[
                  { value: "short", label: "Up to 1,500 km" },
                  { value: "medium", label: "1,500 to 3,500 km" },
                  { value: "long", label: "Over 3,500 km" },
                ]}
                hint="EU and UK amounts depend on distance."
              />
            ) : null}
            {showSize ? (
              <Select<AirlineSize>
                id="ck-size"
                label="Airline size in Canada"
                value={input.size}
                onChange={(v) => set("size", v)}
                options={[
                  { value: "unsure", label: "Not sure, show both" },
                  { value: "large", label: "Large airline" },
                  { value: "small", label: "Small airline" },
                ]}
                hint="The Canadian Transportation Agency sets which airlines are large or small."
              />
            ) : null}
            {showNotice ? (
              <Select<Notice>
                id="ck-notice"
                label="How much notice did the airline give you?"
                value={input.notice}
                onChange={(v) => set("notice", v)}
                options={[
                  { value: "unsure", label: "Not sure" },
                  { value: "under7", label: "Under 7 days" },
                  { value: "7to14", label: "7 to 14 days" },
                  { value: "over14", label: "14 days or more" },
                ]}
              />
            ) : null}
            {showUsa && input.issue === "cancel" ? (
              <>
                <div className="field">
                  <label htmlFor="ck-price">
                    Price of the unused part of your ticket, in dollars
                    (optional)
                  </label>
                  <input
                    id="ck-price"
                    type="text"
                    inputMode="decimal"
                    value={input.ticketPrice}
                    placeholder="for example 412"
                    onChange={(e) => set("ticketPrice", e.target.value)}
                  />
                </div>
                <Select<string>
                  id="ck-rebook"
                  label="Did you accept a rebooking, credit, or voucher?"
                  value={
                    input.acceptedRebooking === null
                      ? ""
                      : input.acceptedRebooking
                        ? "yes"
                        : "no"
                  }
                  onChange={(v) =>
                    set("acceptedRebooking", v === "" ? null : v === "yes")
                  }
                  options={[
                    { value: "", label: "Not sure yet" },
                    { value: "no", label: "No, I chose not to travel" },
                    { value: "yes", label: "Yes, I accepted one" },
                  ]}
                />
              </>
            ) : null}
          </div>
          <div className="btns">
            <button className="btn solid" type="submit">
              Check my flight
            </button>
            <button
              className="btn"
              type="button"
              onClick={() => {
                setInput({ ...DEFAULT_INPUT, country: input.country });
                setResult(null);
              }}
            >
              Reset
            </button>
          </div>
          <p className="hint">
            Nothing you type is sent or saved. It runs in your browser.
          </p>
        </form>
      </div>
    </div>
  );
}

export function CountryCards() {
  return (
    <section className="band" id="check-by-country">
      <div className="wrap">
        <h2 className="s">Flight delayed or cancelled? Check by country.</h2>
        <p className="sub">
          Each checker asks the same questions and applies that country&apos;s
          rule: the amount it sets per passenger, and your claim deadline as a
          calendar date where the rule sets one; for EU261 we show the national
          time limit for the country you claim in. Free, about 2 minutes, no
          email, no account, and nothing you type is sent or saved.
        </p>
        <div className="tools">
          {COUNTRIES.map((c) => (
            <div className="tool" key={c}>
              <h3>
                {c === "ca"
                  ? "Canada flight delay compensation checker, APPR"
                  : c === "eu"
                    ? "Europe flight delay compensation checker, EU261"
                    : c === "uk"
                      ? "UK flight delay compensation checker, UK261"
                      : "USA flight delay and refund checker, US DOT"}
              </h3>
              <p className="amount">{AMOUNT_PREVIEW[c]}</p>
              <p>{AMOUNT_NOTE[c]}</p>
              <p className="fine">{DEADLINE_NOTE[c]}</p>
              <p className="fine">Checked 9 Dec 2026.</p>
              <a
                className="btn solid"
                href={`/claim-checker?country=${c}#checker`}
              >
                Check a{" "}
                {c === "ca"
                  ? "Canada"
                  : c === "eu"
                    ? "Europe"
                    : c === "uk"
                      ? "UK"
                      : "USA"}{" "}
                flight
              </a>
            </div>
          ))}
        </div>
        <p className="hint">
          Flight touches more than one country? Start with any of them. You
          claim under one rule for the same delay, not two.
        </p>
      </div>
    </section>
  );
}
