// Free claim checker for ReviewThenGo.
//
// Four country tabs, six questions at most, instant result, no gate, no
// email before the result, nothing typed is sent or saved. Result wording
// comes from src/lib/checker.ts, which uses the exact templates Tommy
// approved on 9 Dec 2026. Eligible results link to the free guide on this
// site. The Claim Pack and Money Guide are coming soon and are not for sale,
// so nothing here sells anything or takes payment.

import { useRef, useState, type FormEvent } from "react";
import WaitlistForm from "@/components/site/WaitlistForm";
import {
  checkFlight,
  COUNTRY_LABEL,
  DEFAULT_INPUT,
  DISCLAIMER_LINE,
  type AmountCurrency,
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
  ca: "On a large airline for arrival delays of 3, 6 and 9 hours, if the conditions are met. Small airline amounts are $125 / $250 / $500. Denied boarding amounts go up to $2,400.",
  eu: "By flight distance, for arrival delays of 3 hours or more and most cancellations, on flights covered by EU261.",
  uk: "By flight distance, for arrival delays of 3 hours or more and most cancellations, on flights covered by UK261.",
  us: "No automatic cash for domestic delays. If the airline cancels or significantly changes your flight and you choose not to travel, your refund is automatic.",
};

const DEADLINE_NOTE: Record<Country, string> = {
  ca: "Claim within 1 year of the flight, in writing.",
  eu: "No single EU-wide deadline, national law sets it, and the checker says so rather than inventing one.",
  uk: "Claim with the airline first, escalate 8 weeks after you claim if they have not settled it.",
  us: "If you were denied boarding on an oversold flight, you may be eligible for a set amount under DOT rules.",
};

// How far back the checker can look, per rule. The APPR 1 year line is the
// claim deadline itself, stated separately from the lookback so the two are
// not confused.
const LOOKBACK: Record<Country, string> = {
  ca: "You can check a flight from up to 1 year ago, the APPR claim deadline.",
  eu: "You can check a flight from up to 2 to 6 years ago, depending on the country.",
  uk: "You can check a flight from up to 6 years ago.",
  us: "There is no claim deadline for refunds, so you can check an older flight.",
};

// Currency conversion for result amounts, Bank of Canada daily rates,
// Dec 10, 2026: 1 EUR = 1.5526 CAD, 1 GBP = 1.8618 CAD.
// Source: https://www.bankofcanada.ca/rates/exchange/daily-exchange-rates/
// Rates are dated and sourced here, never hardcoded without a date.
const CAD_RATE: Record<"EUR" | "GBP", { rate: number; date: string }> = {
  EUR: { rate: 1.5526, date: "Dec 10, 2026" },
  GBP: { rate: 1.8618, date: "Dec 10, 2026" },
};

function formatMoney(value: number, currency: AmountCurrency): string {
  const n = value.toLocaleString("en-CA");
  if (currency === "EUR") return `€${n}`;
  if (currency === "GBP") return `£${n}`;
  if (currency === "USD") return `$${n} USD`;
  return `$${n}`;
}

// CAD approximate for EUR and GBP amounts, with rate source and date.
function cadApprox(value: number, currency: AmountCurrency): string {
  if (currency !== "EUR" && currency !== "GBP") return "";
  const { rate, date } = CAD_RATE[currency];
  const cad = Math.round(value * rate).toLocaleString("en-CA");
  return `, about CAD $${cad} at the Bank of Canada rate of ${date}`;
}

// Result link: the current inputs encoded in the URL, so a result can be
// shared or reopened. Nothing is sent or saved; the answers live only in
// the address the user copies.
function resultLink(input: CheckerInput): string {
  const params = new URLSearchParams();
  params.set("country", input.country);
  params.set("issue", input.issue);
  if (input.flightDate) params.set("date", input.flightDate);
  params.set("delay", input.delay);
  params.set("distance", input.distance);
  params.set("size", input.size);
  params.set("notice", input.notice);
  if (input.ticketPrice.trim()) params.set("price", input.ticketPrice.trim());
  if (input.acceptedRebooking !== null)
    params.set("rebook", input.acceptedRebooking ? "yes" : "no");
  params.set("passengers", String(input.passengers));
  return `${window.location.origin}/claim-checker?${params.toString()}`;
}

function Select<T extends string>({
  id,
  label,
  value,
  onChange,
  options,
  hint,
  onFocus,
}: {
  id: string;
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
  hint?: string;
  onFocus?: () => void;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        onFocus={onFocus}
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

export function CheckerResultCard({
  result,
  input,
}: {
  result: CheckerResult;
  input: CheckerInput;
}) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    const link = resultLink(input);
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      window.prompt("Copy this link", link);
    }
  }

  const showTotals =
    result.eligible === true &&
    result.amountValue !== null &&
    result.amountCurrency !== null;
  const perPassenger = showTotals
    ? formatMoney(
        result.amountValue as number,
        result.amountCurrency as AmountCurrency,
      )
    : "";
  const partyTotal = showTotals
    ? formatMoney(
        (result.amountValue as number) * input.passengers,
        result.amountCurrency as AmountCurrency,
      )
    : "";

  return (
    <div className="card" aria-live="polite">
      <h2>{result.headline}</h2>
      <p className="sumline">
        <strong>{result.sentence}</strong>
      </p>
      {showTotals ? (
        <div>
          <p className="note">
            <strong>Per passenger:</strong> {perPassenger}
            {cadApprox(
              result.amountValue as number,
              result.amountCurrency as AmountCurrency,
            )}
            .
          </p>
          {input.passengers > 1 ? (
            <p className="note">
              <strong>For your party of {input.passengers}:</strong>{" "}
              {partyTotal}
              {cadApprox(
                (result.amountValue as number) * input.passengers,
                result.amountCurrency as AmountCurrency,
              )}
              .
            </p>
          ) : null}
        </div>
      ) : null}
      <p className="note">Rule: {result.rule}</p>
      <p className="note">What still has to be true: {result.condition}</p>
      <p className="note">
        <strong>Deadline.</strong> {result.deadline}
      </p>
      <p className="note">
        <strong>Next step.</strong> {result.nextStep}
      </p>
      <div className="btns">
        <button className="btn" type="button" onClick={copyLink}>
          {copied ? "Link copied" : "Copy result link"}
        </button>
        <button className="btn" type="button" onClick={() => window.print()}>
          Print result
        </button>
      </div>
      <p className="hint">
        Nothing you type is sent or saved. The result link only carries the
        answers you typed, in the address itself.
      </p>
      {result.eligible === true ? (
        <div className="pack-cta">
          <h3>Ready to claim it? Read the free guide filing steps</h3>
          <p>
            The free guide shows you how to file the claim yourself, step by
            step: what to gather, what to put in your letter, a model claim
            letter you can copy, where to file with Air Canada, WestJet, and
            Porter, the amounts and deadlines for your country, and what to do
            if the airline refuses or does not reply. File before your deadline
            above.
          </p>
          <div className="btns">
            <a className="btn solid" href={`/free-guide#${result.pack}`}>
              Read the free guide
            </a>
            <a className="btn" href="/free-guide#model-letter">
              Model claim letter
            </a>
          </div>
          <p className="hint">
            A Claim Pack with a letter written for this exact flight is coming
            soon. It is not for sale yet.
          </p>
        </div>
      ) : result.eligible === false ? (
        <div className="pack-cta">
          <h3>Compensation may not apply, but other rights might</h3>
          <p>
            Based on the information you entered, compensation does not appear
            to apply for the reason above. That is not the end of it. If your
            flight was cancelled or significantly changed and you chose not to
            travel, you may be eligible for a refund. Care such as meals, a
            hotel, and rebooking may also apply, depending on the cause and how
            long you waited.
          </p>
          <div className="btns">
            <a className="btn solid" href="/refund-vs-compensation">
              Refund vs compensation
            </a>
            <a className="btn" href={`/free-guide#${result.pack}`}>
              Read the free guide
            </a>
          </div>
          <p className="hint">
            If any detail above is wrong, such as your arrival time or the
            reason the airline gave, change it and run the checker again.
          </p>
        </div>
      ) : (
        <p className="hint">
          Add the missing information above and run the checker again, or{" "}
          <a href={`/free-guide#${result.pack}`}>read the free guide</a> for
          your country while you gather it.
        </p>
      )}
      <WaitlistForm source="checker-result" deadline={result.deadline} />
      <p className="hint">
        Nothing you type is sent or saved. It runs in your browser.
      </p>
      <p className="hint">{DISCLAIMER_LINE}</p>
    </div>
  );
}

// Read the checker inputs from the URL, so a shared result link pre-fills
// the form. Invalid values are ignored and the default is kept.
function inputFromUrl(fallbackCountry: Country): CheckerInput {
  const input: CheckerInput = { ...DEFAULT_INPUT, country: fallbackCountry };
  if (typeof window === "undefined") return input;
  const p = new URLSearchParams(window.location.search);
  const country = p.get("country");
  if (
    country === "ca" ||
    country === "eu" ||
    country === "uk" ||
    country === "us"
  )
    input.country = country;
  const issue = p.get("issue");
  if (issue === "delay" || issue === "cancel" || issue === "bumped")
    input.issue = issue;
  const date = p.get("date");
  if (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) input.flightDate = date;
  const delay = p.get("delay");
  if (
    delay === "under3" ||
    delay === "3to4" ||
    delay === "4to6" ||
    delay === "3to6" ||
    delay === "6to9" ||
    delay === "9plus"
  )
    input.delay = delay;
  const distance = p.get("distance");
  if (distance === "short" || distance === "medium" || distance === "long")
    input.distance = distance;
  const size = p.get("size");
  if (size === "large" || size === "small" || size === "unsure")
    input.size = size;
  const notice = p.get("notice");
  if (
    notice === "under7" ||
    notice === "7to14" ||
    notice === "over14" ||
    notice === "unsure"
  )
    input.notice = notice;
  const price = p.get("price");
  if (price && /^\d+(\.\d{1,2})?$/.test(price)) input.ticketPrice = price;
  const rebook = p.get("rebook");
  if (rebook === "yes") input.acceptedRebooking = true;
  else if (rebook === "no") input.acceptedRebooking = false;
  const passengers = p.get("passengers");
  if (passengers) {
    const n = Number.parseInt(passengers, 10);
    if (Number.isInteger(n) && n >= 1 && n <= 9) input.passengers = n;
  }
  return input;
}

export default function Checker({
  initialCountry = "ca",
}: {
  initialCountry?: Country;
}) {
  const [input, setInput] = useState<CheckerInput>(() =>
    inputFromUrl(initialCountry),
  );
  // If a shared result link carried a flight date, run the check on mount
  // so the result shows straight away.
  const [result, setResult] = useState<CheckerResult | null>(() =>
    input.flightDate ? checkFlight(input) : null,
  );
  const [step, setStep] = useState(1);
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
            <CheckerResultCard result={result} input={input} />
          ) : (
            <div className="card">
              <h2>Your result will show here</h2>
              <p className="note">
                Answer the questions, press Check my flight, and the checker
                names the rule that covers your flight, the amount it sets per
                passenger, and your claim deadline as a calendar date where the
                rule sets one; for EU261 we show the national time limit for the
                country you claim in.
              </p>
              <p className="note">
                After your result, read the free guide for your country and send
                your claim yourself.
              </p>
              <p className="hint">
                Not sure whether you want a refund or compensation? They are
                different rights.{" "}
                <a href="/refund-vs-compensation">Refund vs compensation</a>.
              </p>
              <p className="hint">{DISCLAIMER_LINE}</p>
            </div>
          )}
        </div>

        <form className="card tool-form" onSubmit={onSubmit} noValidate>
          <h2>Check my flight</h2>
          <p className="hint">Question {step} of 6</p>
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
              onFocus={() => setStep(1)}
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
                onFocus={() => setStep(2)}
                required
              />
              <p className="hint">
                We need the date to work out your claim deadline.
              </p>
              <p className="hint">{LOOKBACK[input.country]}</p>
            </div>
            {input.issue !== "bumped" ? (
              <Select<DelayBand>
                id="ck-delay"
                label="How late did you arrive at your final destination?"
                value={input.delay}
                onChange={(v) => set("delay", v)}
                onFocus={() => setStep(3)}
                options={[
                  { value: "under3", label: "Under 3 hours late" },
                  { value: "3to4", label: "3 to under 4 hours late" },
                  { value: "4to6", label: "4 to under 6 hours late" },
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
                onFocus={() => setStep(3)}
                options={[
                  { value: "under3", label: "Under 6 hours late" },
                  { value: "6to9", label: "6 to 9 hours late" },
                  { value: "9plus", label: "Over 9 hours late" },
                ]}
              />
            )}
            <div className="field">
              <label htmlFor="ck-passengers">
                How many passengers are claiming?
              </label>
              <input
                id="ck-passengers"
                type="number"
                min={1}
                max={9}
                step={1}
                value={input.passengers}
                onChange={(e) => {
                  const n = Number.parseInt(e.target.value, 10);
                  set(
                    "passengers",
                    Number.isInteger(n) ? Math.min(9, Math.max(1, n)) : 1,
                  );
                }}
                onFocus={() => setStep(4)}
              />
              <p className="hint">
                1 to 9. The result shows the amount per passenger and the total
                for your party.
              </p>
            </div>
            {showDistance ? (
              <Select<Distance>
                id="ck-distance"
                label="Flight distance"
                value={input.distance}
                onChange={(v) => set("distance", v)}
                onFocus={() => setStep(4)}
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
                onFocus={() => setStep(4)}
                options={[
                  { value: "unsure", label: "Not sure, show both amounts" },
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
                onFocus={() => setStep(4)}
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
                    onFocus={() => setStep(5)}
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
                  onFocus={() => setStep(6)}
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
