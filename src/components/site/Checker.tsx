// Flight compensation checker for ReviewThenGo: delayed, cancelled,
// or bumped. One name everywhere, no calculator or lookup naming.
//
// Step 1 picks the rule that covers the flight, not only where it took
// off: inbound flights can fall under the arrival rule (into Europe on
// a European airline, into the UK on a UK or EU airline, to or from
// Canada). Then only that rule's questions appear. Plain place name
// first, rule acronym second. Instant result, no gate, no email before
// the result, nothing typed is sent or saved. Result wording comes
// from src/lib/checker.ts, which uses the exact templates Tommy
// approved on 9 Dec 2026. The free guide is the primary next step on
// an eligible result; the Claim Pack link is quieter, and copy, print
// and change-country utilities sit below both. The optional archive
// flight search is demoted below the checker and date-gated to
// Dec 18, 2026 onward, the start of the verified board archive.

import { useEffect, useRef, useState, type FormEvent } from "react";
import { boardSrcSet, BOARD_SIZES } from "@/lib/board-images";
import {
  createCheckerFunnel,
  trackClaimCta,
  trackSiteEvent,
  trackDenialPackClick,
  type CheckerEntry,
} from "@/lib/site";
import { isClaimPackCheckoutVisible } from "@/lib/stripe";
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
  type Cause,
  type Reroute,
  type UsTrip,
  type DeniedDelay,
} from "@/lib/checker";
import {
  ARCHIVE_START,
  isBeforeArchive,
  lookupArchivedFlight,
  normalizeFlightNumber,
  prefillForArchivedFlight,
  type ArchivedFlight,
  type BoardIndex,
} from "@/lib/flight-lookup";

const COUNTRIES: Country[] = ["eu", "uk", "ca", "us"];

// Same region picture cards as the main page board (FlightBoard REGIONS):
// same background photo, dark gradient and white name treatment.
const COUNTRY_CARD: Record<
  Country,
  { name: string; rule: string; img: string; alt: string }
> = {
  eu: {
    name: "Europe",
    rule: "EU261",
    img: "/img/board/europe.jpg",
    alt: "Amsterdam Schiphol airport",
  },
  uk: {
    name: "UK",
    rule: "UK261",
    img: "/img/board/uk.jpg",
    alt: "London Heathrow airport",
  },
  ca: {
    name: "Canada",
    rule: "APPR",
    img: "/img/board/canada.jpg",
    alt: "Toronto Pearson airport",
  },
  us: {
    name: "USA",
    rule: "US DOT",
    img: "/img/board/usa.jpg",
    alt: "New York JFK airport",
  },
};

const AMOUNT_PREVIEW: Record<Country, string> = {
  eu: "EUR 250 / 400 / 600 by distance",
  uk: "GBP 220 / 350 / 520 by distance",
  ca: "CAD 400 / 700 / 1,000 by arrival delay",
  us: "Refunds, plus up to USD 2,150 if bumped",
};

// Plain scope lines, matching the free guide country sections checked
// Dec 12, 2026. These help a traveller pick the right rule first.
const COUNTRY_SCOPE: Record<Country, string> = {
  ca: "Flights to, from, and within Canada, including connecting flights.",
  eu: "Flights departing from the EU, and flights to the EU on an EU airline.",
  uk: "Flights departing from the UK, and flights arriving in the UK on a UK or EU airline.",
  us: "Mainly automatic refunds if you choose not to travel, plus set denied boarding amounts. No fixed payment for a delay alone.",
};

// How far back the checker can look, per rule. The APPR 1 year line is the
// claim deadline itself, stated separately from the lookback so the two are
// not confused.
const LOOKBACK: Record<Country, string> = {
  ca: "You can check a flight from up to 1 year ago, the APPR claim deadline.",
  eu: "You can check a flight from up to 2 to 6 years ago, depending on the country. To be safe, act within 2 years of your flight date.",
  uk: "You can check a flight from up to 6 years ago.",
  us: "There is no claim deadline for refunds, so you can check an older flight.",
};

function formatMoney(value: number, currency: AmountCurrency): string {
  const n = value.toLocaleString("en-CA");
  if (currency === "EUR") return `€${n}`;
  if (currency === "GBP") return `£${n}`;
  if (currency === "USD") return `$${n} USD`;
  return `$${n}`;
}

// Flight identity carried from the board (flight number and route), so
// the checker can show which flight is being checked and pass it on to
// the Claim Pack. Display and link data only, never an answer.
export type FlightIdentity = {
  flight?: string;
  origin?: string;
  destination?: string;
};

// Claim Pack link carrying every checker answer plus the flight
// identity, so nothing already entered has to be typed again.
function buildClaimPackHref(
  input: CheckerInput,
  identity?: FlightIdentity,
): string {
  const params = new URLSearchParams();
  params.set("country", input.country);
  params.set("issue", input.issue);
  if (input.flightDate) params.set("date", input.flightDate);
  params.set("delay", input.delay);
  params.set("distance", input.distance);
  params.set("passengers", String(input.passengers));
  if (identity?.flight) params.set("flight", identity.flight);
  if (identity?.origin) params.set("origin", identity.origin);
  if (identity?.destination) params.set("destination", identity.destination);
  if (input.cause) params.set("cause", input.cause);
  if (input.intraRegion !== null && input.intraRegion !== undefined)
    params.set("intra", input.intraRegion ? "yes" : "no");
  if (input.reroute) params.set("reroute", input.reroute);
  params.set("size", input.size);
  params.set("notice", input.notice);
  if (input.usTrip) params.set("ustrip", input.usTrip);
  if (input.deniedDelay) params.set("denieddelay", input.deniedDelay);
  return `/claim-pack?${params.toString()}`;
}

// Result link: the current inputs encoded in the URL, so a result can be
// shared or reopened. Nothing is sent or saved; the answers live only in
// the address the user copies.
function resultLink(input: CheckerInput, identity?: FlightIdentity): string {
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
  if (input.cause) params.set("cause", input.cause);
  if (input.intraRegion !== null && input.intraRegion !== undefined)
    params.set("intra", input.intraRegion ? "yes" : "no");
  if (input.reroute) params.set("reroute", input.reroute);
  if (input.usTrip) params.set("ustrip", input.usTrip);
  if (input.deniedDelay) params.set("denieddelay", input.deniedDelay);
  if (identity?.flight) params.set("flight", identity.flight);
  if (identity?.origin) params.set("origin", identity.origin);
  if (identity?.destination) params.set("destination", identity.destination);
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
  error,
}: {
  id: string;
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
  hint?: string | undefined;
  onFocus?: () => void;
  error?: string | undefined;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onChange(e.target.value as T)}
        onFocus={onFocus}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {error ? (
        <p className="field-error" id={`${id}-error`} role="alert">
          {error}
        </p>
      ) : null}
      {hint ? <p className="hint">{hint}</p> : null}
    </div>
  );
}

export function CheckerResultCard({
  result,
  input,
  identity,
  onChangeCountry,
  onFocusMissing,
  onPassengersChange,
}: {
  result: CheckerResult;
  input: CheckerInput;
  identity?: FlightIdentity;
  onChangeCountry?: () => void;
  // Recovery for an unclear result: highlight and focus the missing
  // question instead of leaving a not-sure dead end.
  onFocusMissing?: (field: string) => void;
  // Passengers are asked here, after eligibility, only to total the
  // party amount. Changing the count never clears the result.
  onPassengersChange?: (n: number) => void;
}) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    const link = resultLink(input, identity);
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
  const videoPage =
    input.issue === "cancel"
      ? {
          href: "/my-flight-was-cancelled",
          label: "Watch: my flight was cancelled, what happens now",
        }
      : input.issue === "delay"
        ? {
            href: "/do-i-get-money-back-delayed-flight",
            label: "Watch: do I get money back for a delayed flight?",
          }
        : {
            href: "/free-guide",
            label: "Read the free guide",
          };
  const partyTotal = showTotals
    ? formatMoney(
        (result.amountValue as number) * input.passengers,
        result.amountCurrency as AmountCurrency,
      )
    : "";

  return (
    <div className="card" aria-live="polite">
      <p className="board-legend">
        {(() => {
          // Never green when the answer is unclear: a neutral badge
          // until the missing detail is in. Under 3 hours usually
          // means no fixed compensation, and the label says so.
          const unclear = result.eligible === "unclear";
          const label =
            input.issue === "cancel"
              ? "Cancelled"
              : input.issue === "bumped"
                ? "Bumped"
                : input.delay === "under3"
                  ? result.eligible === true
                    ? "Under 3h"
                    : "Under 3h: usually no fixed compensation"
                  : input.delay === "unsure"
                    ? "Delay not sure"
                    : "3h+";
          const cls = unclear
            ? "board-badge board-badge-under1h"
            : input.issue === "cancel" || input.issue === "bumped"
              ? "board-badge board-badge-cancelled"
              : input.delay === "under3"
                ? "board-badge board-badge-1h"
                : input.delay === "unsure"
                  ? "board-badge board-badge-under1h"
                  : "board-badge board-badge-3h";
          return <span className={cls}>{label}</span>;
        })()}
        <span>
          {result.eligible === true
            ? "Compensation may apply."
            : result.eligible === "unclear"
              ? "More detail needed."
              : "Compensation does not appear to apply."}
        </span>
      </p>
      <h2>{result.headline}</h2>
      <p className="sumline">
        <strong>{result.sentence}</strong>
      </p>
      {showTotals ? (
        <div>
          <p className="note">
            <strong>Per passenger:</strong> {perPassenger}.
          </p>
          {onPassengersChange ? (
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
                  onPassengersChange(
                    Number.isInteger(n) ? Math.min(9, Math.max(1, n)) : 1,
                  );
                }}
              />
              <p className="hint">
                1 to 9. Asked only now, after the check, to total your party
                amount.
              </p>
            </div>
          ) : null}
          {input.passengers > 1 ? (
            <p className="note">
              <strong>For your party of {input.passengers}:</strong>{" "}
              {partyTotal}.
            </p>
          ) : null}
        </div>
      ) : null}
      {result.eligible === "unclear" && result.conditionalAmount ? (
        <p className="note">
          <strong>If that missing answer is in your favour,</strong> the amount
          could be {result.conditionalAmount} per passenger. That is
          conditional, not a promise. The airline decides your claim.
        </p>
      ) : null}
      <p className="note">Rule: {result.rule}</p>
      <p className="note">What still has to be true: {result.condition}</p>
      <p className="note">
        <strong>Deadline.</strong> {result.deadline}
      </p>
      <p className="note">
        <strong>Next step.</strong> {result.nextStep}
      </p>
      <div className="note" aria-label="Three buckets">
        <strong>Three buckets, keep them separate:</strong> refund or rebooking,
        care such as meals and hotel, and fixed compensation per passenger. A
        meal voucher is care, not compensation.
        {input.country === "ca" ? (
          <>
            {" "}
            Canada family math if eligible: CAD 400 x 4 ={" "}
            <strong>$1,600</strong>, CAD 700 x 4 = <strong>$2,800</strong>, CAD
            1,000 x 4 = <strong>$4,000</strong>.
          </>
        ) : null}
      </div>
      <p className="note">
        Airline already denied it for safety or outside control, or 30 days
        passed with no answer?{" "}
        <a
          href="/claim-pack#denial"
          onClick={() => trackDenialPackClick("checker-result")}
        >
          Denial and Escalation Pack, $29 per booking
        </a>
        . Or use the{" "}
        <a href="/claim-deadline-calculator">deadline calculator</a>.
      </p>
      {result.eligible === true ? (
        <div className="pack-cta">
          <h3>Ready to claim it? Read the free guide filing steps</h3>
          <p>
            The free guide shows you how to file the claim yourself, step by
            step: what to gather, what to put in your letter, a model claim
            letter you can copy, where to file with your airline, the amounts
            and deadlines for your flight, and what to do if the airline refuses
            or does not reply. File before your deadline above.
          </p>
          <div className="btns">
            <a
              className="btn solid"
              href={`/free-guide#${result.pack}`}
              onClick={() => trackClaimCta("checker-eligible", "free-guide")}
            >
              Read the free guide
            </a>
            <a
              className="btn"
              href="/free-guide#model-letter"
              onClick={() => trackClaimCta("checker-eligible", "model-letter")}
            >
              Model claim letter
            </a>
          </div>
          <p className="note">
            <strong>Keep more:</strong> claims companies typically keep 25% to
            44%. Filing yourself keeps 100% of what the airline pays. Only if
            the airline later denies you, ignores you, or pays less than the
            full entitlement is there an optional Denial Pack, $29 per booking,
            no percentage.
          </p>
          <p className="note">
            Already denied or paid less than the full entitlement?{" "}
            <a
              href={buildClaimPackHref(input, identity)}
              onClick={() => trackClaimCta("checker-eligible", "claim-pack")}
            >
              {isClaimPackCheckoutVisible()
                ? "Get the Denial Pack"
                : "See the Denial Pack"}
            </a>
            .
          </p>
          <p className="hint">
            Privacy: that Claim Pack link carries your checker answers and
            flight details in the web address itself, so the pack page can
            pre-fill them and you do not retype anything. Anyone with that link
            could see those answers, so do not share it if you do not want to.
            Nothing is sent or saved by the checker itself.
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
            <a
              className="btn"
              href={`/free-guide#${result.pack}`}
              onClick={() =>
                trackClaimCta("checker-not-eligible", "free-guide")
              }
            >
              Read the free guide
            </a>
          </div>
          <p className="hint">
            If any detail above is wrong, such as your arrival time or the
            reason the airline gave, change it and run the checker again.
          </p>
        </div>
      ) : (
        <div className="pack-cta">
          <p>
            One answer is missing. Add it and run the checker again for a clear
            result, or read the free guide for your country while you gather it.
          </p>
          <div className="btns">
            {result.missingField && onFocusMissing ? (
              <button
                className="btn solid"
                type="button"
                onClick={() => onFocusMissing(result.missingField as string)}
              >
                Answer the missing question
              </button>
            ) : null}
            <a
              className="btn"
              href={`/free-guide#${result.pack}`}
              onClick={() => trackClaimCta("checker-unclear", "free-guide")}
            >
              Read the free guide
            </a>
          </div>
        </div>
      )}
      <p className="hint">
        <a href={videoPage.href}>{videoPage.label}</a>
      </p>
      <div className="btns">
        <button className="btn" type="button" onClick={copyLink}>
          {copied ? "Link copied" : "Copy result link"}
        </button>
        <button className="btn" type="button" onClick={() => window.print()}>
          Print result
        </button>
        <a
          className="btn"
          href={`mailto:?subject=${encodeURIComponent("Flight claim deadline reminder")}&body=${encodeURIComponent(`Was your flight delayed or cancelled? Check if you are owed money for free.

Deadline: ${result.deadline}
Result: ${result.sentence}
Reopen your checker result: ${typeof window !== "undefined" ? resultLink(input, identity) : "https://www.reviewthengo.com/claim-checker"}

No payout is promised. The airline decides your claim.`)}`}
        >
          Email myself a deadline reminder
        </a>
        {onChangeCountry ? (
          <button className="btn" type="button" onClick={onChangeCountry}>
            Change country
          </button>
        ) : null}
      </div>
      <p className="hint">
        Nothing you type is sent or saved. It runs in your browser. The email
        reminder opens your own email app; we do not collect your email address.
        The result link only carries the answers you typed, in the address
        itself, so anyone with that link could see them.
      </p>
      <p className="hint">{DISCLAIMER_LINE}</p>
    </div>
  );
}

// Read the checker inputs from the URL, so a shared result link pre-fills
// the form. Invalid values are ignored and the default is kept.
function inputFromUrl(fallbackCountry?: Country): {
  input: CheckerInput;
  selectedCountry: Country | null;
  fromBoard: boolean;
  identity: FlightIdentity;
  preloaded: string[];
} {
  const input: CheckerInput = {
    ...DEFAULT_INPUT,
    country: fallbackCountry ?? DEFAULT_INPUT.country,
  };
  let selectedCountry: Country | null = fallbackCountry ?? null;
  const identity: FlightIdentity = {};
  if (typeof window === "undefined")
    return {
      input,
      selectedCountry,
      fromBoard: false,
      identity,
      preloaded: [],
    };
  const p = new URLSearchParams(window.location.search);
  const country = p.get("country");
  if (
    country === "ca" ||
    country === "eu" ||
    country === "uk" ||
    country === "us"
  ) {
    input.country = country;
    selectedCountry = country;
  }
  const issue = p.get("issue");
  if (issue === "delay" || issue === "cancel" || issue === "bumped")
    input.issue = issue;
  const date = p.get("date");
  if (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) input.flightDate = date;
  const delay = p.get("delay");
  if (
    delay === "unsure" ||
    delay === "notravel" ||
    delay === "under3" ||
    delay === "3to4" ||
    delay === "4to6" ||
    delay === "3to6" ||
    delay === "6to9" ||
    delay === "9plus"
  )
    input.delay = delay;
  const distance = p.get("distance");
  if (
    distance === "unsure" ||
    distance === "short" ||
    distance === "medium" ||
    distance === "long"
  )
    input.distance = distance;
  const size = p.get("size");
  if (size === "large" || size === "small" || size === "unsure")
    input.size = size;
  const notice = p.get("notice");
  if (
    notice === "atAirport" ||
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
  const cause = p.get("cause");
  if (
    cause === "within" ||
    cause === "safety" ||
    cause === "outside" ||
    cause === "unsure"
  )
    input.cause = cause;
  const intra = p.get("intra");
  if (intra === "yes") input.intraRegion = true;
  else if (intra === "no") input.intraRegion = false;
  const reroute = p.get("reroute");
  if (reroute === "exception" || reroute === "none" || reroute === "unsure")
    input.reroute = reroute;
  const ustrip = p.get("ustrip");
  if (
    ustrip === "domestic" ||
    ustrip === "international" ||
    ustrip === "unsure"
  )
    input.usTrip = ustrip;
  const dd = p.get("denieddelay");
  if (
    dd === "under1" ||
    dd === "1to2" ||
    dd === "2to4" ||
    dd === "4plus" ||
    dd === "unsure"
  )
    input.deniedDelay = dd;
  const passengers = p.get("passengers");
  if (passengers) {
    const n = Number.parseInt(passengers, 10);
    if (Number.isInteger(n) && n >= 1 && n <= 9) input.passengers = n;
  }
  // Flight identity from the board link. Shape-checked only; it is
  // shown back to the visitor and carried to the Claim Pack.
  const flight = p.get("flight");
  if (flight && /^[A-Za-z0-9-]{2,12}$/.test(flight)) identity.flight = flight;
  const origin = p.get("origin");
  if (origin && /^[A-Za-z]{3}$/.test(origin))
    identity.origin = origin.toUpperCase();
  const destination = p.get("destination");
  if (destination && /^[A-Za-z]{3}$/.test(destination))
    identity.destination = destination.toUpperCase();
  const preloaded = [
    "country",
    "issue",
    "date",
    "delay",
    "distance",
    "passengers",
  ].filter((k) => p.get(k));
  return {
    input,
    selectedCountry,
    fromBoard: p.get("from") === "board",
    identity,
    preloaded,
  };
}

export default function Checker({
  initialCountry,
}: {
  initialCountry?: Country;
}) {
  const [initial] = useState(() => inputFromUrl(initialCountry));
  const [input, setInput] = useState<CheckerInput>(initial.input);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(
    initial.selectedCountry,
  );
  // A result is never shown before the visitor presses Check, not even
  // from a shared link or the board: links only pre-fill the answers.
  const [result, setResult] = useState<CheckerResult | null>(null);
  const [staleNotice, setStaleNotice] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [chosenUnsure, setChosenUnsure] = useState<Record<string, boolean>>({});
  const [issueChosen, setIssueChosen] = useState(
    () =>
      typeof window !== "undefined" &&
      ["delay", "cancel", "bumped"].includes(
        new URLSearchParams(window.location.search).get("issue") ?? "",
      ),
  );
  const [identity, setIdentity] = useState<FlightIdentity>(initial.identity);
  // Board arrivals already answered Step 1 (the flight's origin sets
  // the rule), so Step 1 collapses to a confirmed summary and the page
  // lands on Step 2. Change reopens the picker.
  const [step1Open, setStep1Open] = useState(
    !(initial.fromBoard && initial.selectedCountry),
  );
  // Optional flight-number search in our verified board archive,
  // demoted below the checker and date-gated to Dec 18, 2026 onward.
  // Found flights prefill Step 2; a pre-archive date gets a plain
  // final message, and both that and not-found offer a Continue
  // button carrying the typed date and flight into the checker.
  const [lookupFlight, setLookupFlight] = useState("");
  const [lookupDate, setLookupDate] = useState("");
  const [lookupBusy, setLookupBusy] = useState(false);
  const [lookupMsg, setLookupMsg] = useState<string | null>(null);
  const [lookupMatches, setLookupMatches] = useState<ArchivedFlight[]>([]);
  const [lookupContinue, setLookupContinue] = useState(false);
  const [lookupIndex, setLookupIndex] = useState<BoardIndex | null>(null);
  const step2Ref = useRef<HTMLDivElement>(null);
  // Checker funnel, each stage once per checker mount. Start used to
  // fire only on a first country pick, so board arrivals, shared links
  // and country links (country already selected) never counted as a
  // start even when the visitor completed Step 2.
  const checkerRootRef = useRef<HTMLDivElement>(null);
  const entry: CheckerEntry = initial.fromBoard
    ? "board"
    : initial.selectedCountry
      ? "preloaded_country"
      : "direct";
  // Central guard: view, start, step2 in order, once per mount.
  const funnelRef = useRef(
    createCheckerFunnel(
      entry,
      initial.selectedCountry ?? "none",
      initial.preloaded.length ? "yes" : "no",
    ),
  );
  function trackStart(country: Country) {
    funnelRef.current.ensureStart(country);
  }
  function trackStep2(country: Country) {
    funnelRef.current.ensureStep2(country);
  }
  const resultRef = useRef<HTMLDivElement>(null);
  const pickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // checker_view means the checker actually entered the viewport,
    // not merely that the homepage (checker below the board) loaded.
    const fireView = () => {
      funnelRef.current.ensureView();
      // Preloaded country, board and shared arrivals land on Step 2,
      // so start and step2 fire right after view, in order, once.
      // Direct arrival stays at view until the first interaction.
      if (initial.selectedCountry) trackStep2(initial.selectedCountry);
    };
    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver === "function" && checkerRootRef.current) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            fireView();
            observer?.disconnect();
          }
        },
        { threshold: 0.05 },
      );
      observer.observe(checkerRootRef.current);
    } else {
      fireView();
    }
    if (initial.fromBoard)
      step2Ref.current?.scrollIntoView?.({ block: "start" });
    return () => observer?.disconnect();
    // Landing position and funnel view only, once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function set<K extends keyof CheckerInput>(key: K, value: CheckerInput[K]) {
    trackStart(input.country);
    trackStep2(input.country);
    setInput((f) => ({ ...f, [key]: value }));
    setFieldErrors((e) => {
      const n = { ...e };
      delete n[key as string];
      return n;
    });
    setChosenUnsure((c) => ({ ...c, [key as string]: value === "unsure" }));
    if (key === "issue") setIssueChosen(true);
    // A stale result must never sit under changed answers.
    if (result) setStaleNotice(true);
    setResult(null);
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Fire any missing view/start/step2 before validation or result.
    trackStep2(input.country);
    const errs: Record<string, string> = {};
    if (!issueChosen) errs["issue"] = "Choose what happened to your flight.";
    if (!input.flightDate)
      errs["flightDate"] =
        "Enter your flight date so we can work out your deadline.";
    if (
      input.issue !== "cancel" &&
      input.issue !== "bumped" &&
      input.country !== "us" &&
      input.delay === "unsure"
    )
      errs["delay"] = "Choose how late you arrived, or choose Not sure.";
    if (
      input.country === "ca" &&
      input.issue === "cancel" &&
      input.delay === "unsure"
    )
      errs["delay"] =
        "Choose what happened after the cancellation, or choose Not sure.";
    if (
      (input.country === "eu" || input.country === "uk") &&
      input.issue !== "bumped" &&
      input.distance === "unsure"
    )
      errs["distance"] = "Choose the flight distance, or choose Not sure.";
    if (
      input.issue === "cancel" &&
      input.country !== "us" &&
      input.notice === "unsure"
    )
      errs["notice"] = "Choose how much notice you got, or choose Not sure.";
    if (
      (input.country === "eu" || input.country === "uk") &&
      input.issue === "cancel" &&
      input.notice !== "over14" &&
      (input.reroute ?? "unsure") === "unsure"
    )
      errs["reroute"] =
        "Choose whether rerouting met the exception times, or choose Not sure.";
    // "unsure" is only an error when it is the untouched default: the
    // selects below show a blank Choose option until the visitor picks,
    // including an explicit Not sure (tracked in chosenUnsure).
    for (const k of Object.keys(errs)) if (chosenUnsure[k]) delete errs[k];
    setFieldErrors(errs);
    const firstId = errs["issue"]
      ? "ck-issue"
      : errs["flightDate"]
        ? "ck-date"
        : errs["delay"]
          ? input.country === "ca" && input.issue === "cancel"
            ? "ck-carefund"
            : "ck-delay"
          : errs["distance"]
            ? "ck-distance"
            : errs["notice"]
              ? "ck-notice"
              : errs["reroute"]
                ? "ck-reroute"
                : null;
    if (firstId) {
      trackSiteEvent("checker_validation_error", {
        country: input.country,
        entry,
        first_error: firstId.replace("ck-", ""),
      });
      document.getElementById(firstId)?.focus();
      return;
    }
    setStaleNotice(false);
    const checked = checkFlight(input);
    setResult(checked);
    // Highlight the missing question right away so a not-sure answer
    // is recoverable: the result card's recovery button focuses it.
    if (checked.eligible === "unclear" && checked.missingField) {
      setFieldErrors({
        [checked.missingField]: "This answer is needed to finish the check.",
      });
    }
    // Broad categories only: never date, flight, route, price or
    // passenger count. Flag mirrors the badge on the result card.
    // Re-checking unchanged answers does not re-fire the result event;
    // changing an answer and checking again does. The signature is
    // compared locally only and is never sent.
    if (
      !funnelRef.current.markResult(JSON.stringify({ ...input, issueChosen }))
    ) {
      window.setTimeout(
        () =>
          resultRef.current?.scrollIntoView?.({
            behavior: "smooth",
            block: "start",
          }),
        0,
      );
      return;
    }
    trackSiteEvent("checker_result", {
      country: input.country,
      issue: issueChosen ? input.issue : "none",
      eligible:
        checked.eligible === true
          ? "yes"
          : checked.eligible === "unclear"
            ? "unclear"
            : "no",
      flag: input.issue === "cancel" ? "cancelled" : input.issue === "bumped" ? "denied-boarding" : "delayed",
      entry,
    });
    window.setTimeout(
      () =>
        resultRef.current?.scrollIntoView?.({
          behavior: "smooth",
          block: "start",
        }),
      0,
    );
  }

  function onCountry(country: Country) {
    trackStart(country);
    trackStep2(country);
    setSelectedCountry(country);
    if (initial.fromBoard) setStep1Open(false);
    setInput((f) => ({ ...f, country }));
    if (result) setStaleNotice(true);
    setResult(null);
  }

  function changeCountry() {
    setStep1Open(true);
    window.setTimeout(() => {
      pickerRef.current?.scrollIntoView?.({
        behavior: "smooth",
        block: "start",
      });
      pickerRef.current
        ?.querySelector<HTMLButtonElement>(".country-option")
        ?.focus();
    }, 0);
  }

  // Recovery from an unclear result: highlight the missing question
  // and put the cursor in it.
  function focusMissing(field: string) {
    setFieldErrors((e) => ({
      ...e,
      [field]: "This answer is needed to finish the check.",
    }));
    const id =
      field === "flightDate"
        ? "ck-date"
        : field === "delay"
          ? input.country === "ca" && input.issue === "cancel"
            ? "ck-carefund"
            : "ck-delay"
          : field === "distance"
            ? "ck-distance"
            : field === "notice"
              ? "ck-notice"
              : field === "reroute"
                ? "ck-reroute"
                : field === "cause"
                  ? "ck-cause"
                  : field === "intraRegion"
                    ? "ck-intra"
                    : field === "usTrip"
                      ? "ck-ustrip"
                      : field === "acceptedRebooking"
                        ? "ck-rebook"
                        : null;
    if (!id) return;
    window.setTimeout(() => {
      const el = document.getElementById(id);
      el?.scrollIntoView?.({ behavior: "smooth", block: "center" });
      el?.focus();
    }, 0);
  }

  // Party size is asked after eligibility, on the result. It only
  // totals the amount, so it never clears the result.
  function onPassengersChange(n: number) {
    setInput((f) => ({ ...f, passengers: n }));
  }

  async function onLookup() {
    const flight = normalizeFlightNumber(lookupFlight);
    if (!flight || !lookupDate) {
      setLookupMsg(
        "Enter your flight number and flight date, then press Search our records.",
      );
      setLookupMatches([]);
      setLookupContinue(false);
      return;
    }
    // Date gate: our records start Dec 18, 2026. An older flight
    // cannot be found here, so say that plainly and finally instead
    // of running a search that is bound to fail. The claim itself
    // can still be checked with the traveller's own answers.
    if (isBeforeArchive(lookupDate)) {
      trackSiteEvent("flight_lookup", {
        result: "not_found",
        age_bucket: "before_archive",
      });
      setLookupMatches([]);
      setLookupMsg(
        `That flight is not in our records. That does not mean it did not happen or cannot qualify. Continue to the checker and answer with what you remember.`,
      );
      setLookupContinue(true);
      return;
    }
    setLookupBusy(true);
    setLookupMsg(null);
    setLookupMatches([]);
    setLookupContinue(false);
    const out = await lookupArchivedFlight(flight, lookupDate);
    setLookupBusy(false);
    // Broad categories only: never the flight number, exact date, route
    // or airline. age_bucket shows demand for flights older than the
    // archive without sending the typed date. On error the archive index
    // may be unavailable, so the bucket is unknown rather than guessed.
    const firstDate = out.kind === "error" ? undefined : out.index.dates[0];
    trackSiteEvent("flight_lookup", {
      result:
        out.kind === "found"
          ? "found"
          : out.kind === "not-found"
            ? "not_found"
            : "error",
      age_bucket: !firstDate
        ? "unknown"
        : lookupDate < firstDate
          ? "before_archive"
          : "archive_range",
    });
    if (out.kind === "error") {
      setLookupMsg(
        "We could not search our records just now. You can still continue to the checker and answer with what you remember.",
      );
      setLookupContinue(true);
      return;
    }
    setLookupIndex(out.index);
    const first = out.index.dates[0] ?? "2026-12-18";
    if (out.kind === "not-found") {
      setLookupMsg(
        `Not in our records. Our board is a verified sample, not every flight, so a flight we did not capture will not appear. That does not mean it did not happen or cannot qualify. Continue to the checker and answer with what you remember.`,
      );
      setLookupContinue(true);
      return;
    }
    setLookupMatches(out.matches);
    setLookupMsg(
      out.matches.length === 1
        ? "Found in our verified records. Use this flight to pre-fill the questions below, then answer the ones only you know."
        : "Found more than one flight with that number that day. Pick yours.",
    );
  }

  // Carry the typed date and flight number into the checker so
  // nothing already entered is typed again, then land on the step
  // that still needs answers.
  function continueFromLookup() {
    const flight = normalizeFlightNumber(lookupFlight);
    if (lookupDate) setInput((f) => ({ ...f, flightDate: lookupDate }));
    if (flight) setIdentity((cur) => ({ ...cur, flight }));
    window.setTimeout(() => {
      if (selectedCountry) {
        step2Ref.current?.scrollIntoView?.({
          behavior: "smooth",
          block: "start",
        });
        document.getElementById("ck-issue")?.focus();
      } else {
        pickerRef.current?.scrollIntoView?.({
          behavior: "smooth",
          block: "start",
        });
        pickerRef.current
          ?.querySelector<HTMLButtonElement>(".country-option")
          ?.focus();
      }
    }, 0);
  }

  function useArchivedFlight(f: ArchivedFlight) {
    const pre = prefillForArchivedFlight(f, lookupIndex);
    trackStart(pre.country);
    trackStep2(pre.country);
    setSelectedCountry(pre.country);
    setStep1Open(false);
    setIssueChosen(true);
    setIdentity({
      flight: f.flight,
      origin: f.origin,
      destination: f.destination,
    });
    setInput((cur) => ({
      ...cur,
      country: pre.country,
      issue: pre.issue,
      flightDate: pre.flightDate,
      delay: pre.delay,
      distance: pre.distance,
      intraRegion: pre.intraRegion,
      reroute: "unsure",
      notice: "unsure",
    }));
    setChosenUnsure({});
    setFieldErrors({});
    if (result) setStaleNotice(true);
    setResult(null);
    window.setTimeout(
      () =>
        step2Ref.current?.scrollIntoView?.({
          behavior: "smooth",
          block: "start",
        }),
      0,
    );
  }

  const prefilled = (key: string) =>
    initial.fromBoard && initial.preloaded.includes(key)
      ? "Pre-filled from your flight. Change it if it is wrong."
      : undefined;
  const showDistance = input.country === "eu" || input.country === "uk";
  const showSize = input.country === "ca";
  const showNotice =
    (input.issue === "cancel" && input.country !== "us") ||
    (input.country === "ca" && input.issue === "delay");
  const showUsa = input.country === "us";

  return (
    <div id="checker" ref={checkerRootRef}>
      {identity.flight || identity.origin || identity.destination ? (
        <div
          className="identity-banner"
          role="status"
          aria-label="Flight being checked"
        >
          Flight being checked: <strong>{identity.flight ?? "flight"}</strong>
          {identity.origin || identity.destination ? (
            <>
              ,{" "}
              <strong>
                {identity.origin ?? "?"} to {identity.destination ?? "?"}
              </strong>
            </>
          ) : null}
          {input.flightDate ? (
            <>
              , <strong>{input.flightDate}</strong>
            </>
          ) : null}
          {identity.origin || identity.destination
            ? ". Step 1 is done and the flight details are pre-filled below. Check them, answer the questions only you know, then press Check compensation."
            : selectedCountry
              ? ". Answer the questions below, then press Check compensation."
              : ". Pick the rule that covers it below, then answer the questions."}
        </div>
      ) : null}
      {!step1Open && selectedCountry ? (
        <div className="card country-picker country-picker-collapsed">
          <p className="checker-step">Step 1 of 2, done</p>
          <p className="note">
            We check this flight under{" "}
            <strong>{COUNTRY_LABEL[selectedCountry]}</strong>.
          </p>
          <button className="btn" type="button" onClick={changeCountry}>
            Change country
          </button>
        </div>
      ) : (
        <div className="card country-picker" ref={pickerRef}>
          <p className="checker-step">Step 1 of 2</p>
          <h2>Flight compensation checker</h2>
          <p className="note">
            Delayed, cancelled, or bumped? Which rule covers your flight?
          </p>
          <p className="hint">
            Usually pick where your flight took off. Flew into Europe on a
            European airline? Pick Europe. Into the UK on a UK or EU airline?
            Pick UK. To, from, or within Canada? Pick Canada. You claim under
            one rule for the same delay, not two.
          </p>
          <div
            className="country-options"
            role="group"
            aria-label="Which rule covers your flight?"
          >
            {COUNTRIES.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={selectedCountry === c}
                aria-label={`${COUNTRY_LABEL[c]}. ${COUNTRY_SCOPE[c]} ${AMOUNT_PREVIEW[c]}`}
                className={
                  selectedCountry === c
                    ? "country-option country-option-photo active"
                    : "country-option country-option-photo"
                }
                onClick={() => onCountry(c)}
              >
                <img src={COUNTRY_CARD[c].img} srcSet={boardSrcSet(COUNTRY_CARD[c].img)} sizes={BOARD_SIZES} width={960} height={640} loading="lazy" alt="" aria-hidden="true" />
                <span className="country-option-shade" aria-hidden="true" />
                {selectedCountry === c ? (
                  <span className="country-option-selected">Selected</span>
                ) : null}
                <span className="country-option-body">
                  <strong>
                    {COUNTRY_CARD[c].name}
                    <span className="country-rule">{COUNTRY_CARD[c].rule}</span>
                  </strong>
                  <span className="country-scope">{COUNTRY_SCOPE[c]}</span>
                  <span className="country-amount">{AMOUNT_PREVIEW[c]}</span>
                </span>
              </button>
            ))}
          </div>
          {selectedCountry ? (
            <p className="note">
              Checking under <strong>{COUNTRY_LABEL[selectedCountry]}</strong>.
              Only that rule&apos;s questions are shown below. Tap another card
              to change rule.
            </p>
          ) : (
            <p className="note">
              Pick a card above and the questions for that rule will appear
              below. Free, about 2 minutes, no email, no account, and nothing
              you type is sent or saved.
            </p>
          )}
        </div>
      )}

      {selectedCountry ? (
        <div
          className="wrap tool-grid stacked"
          id="checker-step-2"
          ref={step2Ref}
        >
          <form className="card tool-form" onSubmit={onSubmit} noValidate>
            <p className="checker-step">Step 2 of 2</p>
            <h2>Your flight details</h2>
            <p className="hint">{COUNTRY_LABEL[input.country]} questions.</p>
            {input.country === "us" ? (
              <p className="note">
                USA: a delay alone has no fixed payment. A refund may apply if
                your flight was cancelled or significantly changed and you chose
                not to travel, and bumped flights have set amounts.
              </p>
            ) : null}
            <p className="hint">
              Free, about 2 minutes, no email, no account, and nothing you type
              is sent or saved.
            </p>
            <div className="fgrid">
              <Select<Issue | "">
                id="ck-issue"
                label="What happened to your flight? (required)"
                error={fieldErrors["issue"]}
                hint={prefilled("issue")}
                value={issueChosen ? input.issue : ""}
                onChange={(v) => {
                  if (v) set("issue", v);
                }}
                options={[
                  { value: "", label: "Choose what happened" },
                  { value: "delay", label: "Delayed, I arrived late" },
                  { value: "cancel", label: "Cancelled" },
                  {
                    value: "bumped",
                    label: "Denied boarding (bumped from an oversold flight)",
                  },
                ]}
              />
              <div className="field">
                <label htmlFor="ck-date">Flight date (required)</label>
                <input
                  id="ck-date"
                  type="date"
                  value={input.flightDate}
                  onChange={(e) => set("flightDate", e.target.value)}
                  aria-invalid={fieldErrors["flightDate"] ? true : undefined}
                  required
                />
                {fieldErrors["flightDate"] ? (
                  <p className="field-error" role="alert">
                    {fieldErrors["flightDate"]}
                  </p>
                ) : null}
                <p className="hint">
                  We need the date to work out your claim deadline.
                  {prefilled("date") ? ` ${prefilled("date")}` : ""}
                </p>
                <p className="hint">{LOOKBACK[input.country]}</p>
              </div>
              {input.issue === "cancel" ? null : input.issue !== "bumped" ? (
                <Select<DelayBand | "">
                  id="ck-delay"
                  label="How late did you arrive at your final destination? (required)"
                  value={
                    chosenUnsure["delay"] || input.delay !== "unsure"
                      ? input.delay
                      : ""
                  }
                  error={fieldErrors["delay"]}
                  onChange={(v) => {
                    if (v) set("delay", v);
                  }}
                  options={[
                    { value: "", label: "Choose how late you arrived" },
                    { value: "unsure", label: "Not sure" },
                    { value: "under3", label: "Under 3 hours late" },
                    { value: "3to4", label: "3 to under 4 hours late" },
                    { value: "4to6", label: "4 to under 6 hours late" },
                    { value: "6to9", label: "6 to under 9 hours late" },
                    { value: "9plus", label: "9 hours or more late" },
                  ]}
                  hint={`Delay is measured at your final destination, not at departure.${prefilled("delay") ? ` ${prefilled("delay")}` : ""}`}
                />
              ) : (
                <Select<DelayBand | "">
                  id="ck-delay"
                  label="How late did you reach your destination? (required)"
                  value={
                    chosenUnsure["delay"] || input.delay !== "unsure"
                      ? input.delay
                      : ""
                  }
                  error={fieldErrors["delay"]}
                  onChange={(v) => {
                    if (v) set("delay", v);
                  }}
                  options={[
                    { value: "", label: "Choose how late you arrived" },
                    { value: "unsure", label: "Not sure" },
                    { value: "under3", label: "Under 3 hours late" },
                    { value: "3to6", label: "3 to under 6 hours late" },
                    { value: "6to9", label: "6 to under 9 hours late" },
                    { value: "9plus", label: "9 hours or more late" },
                  ]}
                />
              )}
              {showDistance ? (
                <Select<Distance | "">
                  id="ck-distance"
                  label="Flight distance (required)"
                  value={
                    chosenUnsure["distance"] || input.distance !== "unsure"
                      ? input.distance
                      : ""
                  }
                  error={fieldErrors["distance"]}
                  onChange={(v) => {
                    if (v) set("distance", v);
                  }}
                  options={[
                    { value: "", label: "Choose the flight distance" },
                    { value: "unsure", label: "Not sure" },
                    { value: "short", label: "Up to 1,500 km" },
                    { value: "medium", label: "1,500 to 3,500 km" },
                    { value: "long", label: "Over 3,500 km" },
                  ]}
                  hint={`EU and UK amounts depend on distance. Examples: London to Paris is up to 1,500 km, London to Athens is 1,500 to 3,500 km, London to New York is over 3,500 km.${prefilled("distance") ? ` Worked out from ${identity.origin ?? "your departure airport"} to ${identity.destination ?? "your destination"}. Change it if it is wrong.` : ""}`}
                />
              ) : null}
              {showSize ? (
                <Select<AirlineSize>
                  id="ck-size"
                  label="Airline size in Canada"
                  value={input.size}
                  onChange={(v) => set("size", v)}
                  options={[
                    { value: "unsure", label: "Not sure, show both amounts" },
                    { value: "large", label: "Large airline" },
                    { value: "small", label: "Small airline" },
                  ]}
                  hint="Large includes Air Canada and WestJet. Most other Canadian airlines are small. Not sure? Choose Not sure and we show both amounts."
                />
              ) : null}
              {showNotice ? (
                <Select<Notice | "">
                  id="ck-notice"
                  label={
                    input.issue === "cancel"
                      ? "How much notice did the airline give you? (required)"
                      : "How much notice did the airline give you?"
                  }
                  value={
                    chosenUnsure["notice"] || input.notice !== "unsure"
                      ? input.notice
                      : ""
                  }
                  error={fieldErrors["notice"]}
                  onChange={(v) => {
                    if (v) set("notice", v);
                  }}
                  options={[
                    { value: "", label: "Choose how much notice you got" },
                    { value: "unsure", label: "Not sure" },
                    {
                      value: "atAirport",
                      label: "At the airport / under 1 hour before",
                    },
                    { value: "under7", label: "Under 7 days" },
                    input.country === "ca"
                      ? {
                          value: "7to14" as const,
                          label: "7 to 14 days (exactly 14 counts here)",
                        }
                      : {
                          value: "7to14" as const,
                          label: "7 days to under 14 days",
                        },
                    input.country === "ca"
                      ? { value: "over14" as const, label: "More than 14 days" }
                      : { value: "over14" as const, label: "14 days or more" },
                  ]}
                  hint={
                    input.country === "ca"
                      ? "Told at the airport counts as under 7 days. Canada pays when you were informed 14 days or less before departure, so exactly 14 days still counts."
                      : "Told at the airport counts as under 7 days. Europe and the UK pay only with less than 14 days notice, so exactly 14 days is 14 days or more."
                  }
                />
              ) : null}
              {input.country === "ca" ? (
                <Select<Cause>
                  id="ck-cause"
                  label="What cause category did the airline give?"
                  error={fieldErrors["cause"]}
                  value={input.cause ?? "unsure"}
                  onChange={(v) => set("cause", v)}
                  options={[
                    { value: "unsure", label: "Not sure / no category given" },
                    {
                      value: "within",
                      label:
                        "Within airline control, not safety (for example crew or maintenance)",
                    },
                    {
                      value: "safety",
                      label: "Within control but required for safety",
                    },
                    {
                      value: "outside",
                      label: "Outside airline control (for example weather)",
                    },
                  ]}
                  hint="APPR compensation depends on this category."
                />
              ) : null}
              {input.country === "ca" && input.issue === "cancel" ? (
                <Select<string>
                  id="ck-carefund"
                  label="What happened after the cancellation? (required)"
                  error={fieldErrors["delay"]}
                  value={
                    input.delay === "notravel"
                      ? "refund"
                      : input.acceptedRebooking && input.delay !== "unsure"
                        ? input.delay
                        : chosenUnsure["delay"]
                          ? "unsure"
                          : ""
                  }
                  onChange={(v) => {
                    if (v === "refund") {
                      set("acceptedRebooking", false);
                      set("delay", "notravel");
                    } else if (v === "unsure") {
                      set("acceptedRebooking", null);
                      set("delay", "unsure");
                    } else if (v) {
                      set("acceptedRebooking", true);
                      set("delay", v as DelayBand);
                    }
                  }}
                  options={[
                    { value: "", label: "Choose one" },
                    {
                      value: "refund",
                      label: "I chose a refund / did not travel",
                    },
                    {
                      value: "under3",
                      label: "Rebooked, arrived under 3 hours late",
                    },
                    {
                      value: "4to6",
                      label: "Rebooked, arrived 3 to under 6 hours late",
                    },
                    {
                      value: "6to9",
                      label: "Rebooked, arrived 6 to under 9 hours late",
                    },
                    {
                      value: "9plus",
                      label: "Rebooked, arrived 9 hours or more late",
                    },
                    { value: "unsure", label: "Not sure / not decided" },
                  ]}
                  hint="A qualifying refund case pays a flat $400 large / $125 small minimum. If you were rebooked, the amount depends on how late you arrived."
                />
              ) : input.country === "ca" && input.issue === "delay" ? (
                <Select<string>
                  id="ck-carefund"
                  label="Did you accept rebooking, or choose a refund?"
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
                    { value: "", label: "Not sure / not decided" },
                    { value: "yes", label: "Accepted rebooking" },
                    { value: "no", label: "Chose a refund instead" },
                  ]}
                  hint="A qualifying refund case pays a flat $400 large / $125 small minimum."
                />
              ) : null}
              {input.country === "eu" && input.distance === "long" ? (
                <Select<string>
                  id="ck-intra"
                  label="Were both airports inside the EU?"
                  error={fieldErrors["intraRegion"]}
                  value={
                    input.intraRegion === null ||
                    input.intraRegion === undefined
                      ? ""
                      : input.intraRegion
                        ? "yes"
                        : "no"
                  }
                  onChange={(v) =>
                    set("intraRegion", v === "" ? null : v === "yes")
                  }
                  options={[
                    { value: "", label: "Not sure" },
                    { value: "yes", label: "Yes, both inside" },
                    { value: "no", label: "No" },
                  ]}
                  hint="Over 3,500 km wholly inside pays the middle amount, not the top amount."
                />
              ) : null}
              {(input.country === "eu" || input.country === "uk") &&
              input.issue === "cancel" &&
              input.notice !== "over14" ? (
                <Select<string>
                  id="ck-reroute"
                  label="Were you put on another flight? (required)"
                  error={fieldErrors["reroute"]}
                  value={
                    input.reroute === "exception"
                      ? "exception"
                      : input.reroute === "none" && input.delay === "3to4"
                        ? "half"
                        : input.reroute === "none"
                          ? "none"
                          : chosenUnsure["reroute"]
                            ? "unsure"
                            : ""
                  }
                  onChange={(v) => {
                    if (v === "exception") {
                      set("reroute", "exception");
                      set("delay", "unsure");
                    } else if (v === "half") {
                      set("reroute", "none");
                      set("delay", "3to4");
                    } else if (v === "none") {
                      set("reroute", "none");
                      set("delay", "notravel");
                    } else if (v === "unsure") {
                      set("reroute", "unsure");
                      set("delay", "unsure");
                    }
                  }}
                  options={[
                    { value: "", label: "Choose one" },
                    {
                      value: "none",
                      label:
                        "No, or I was put on another flight and arrived 4+ hours late",
                    },
                    ...(input.distance === "long"
                      ? [
                          {
                            value: "half",
                            label: "Yes, and I arrived 3 to under 4 hours late",
                          },
                        ]
                      : []),
                    {
                      value: "exception",
                      label:
                        "Yes, and it left and arrived close to the original times",
                    },
                    { value: "unsure", label: "Not sure" },
                  ]}
                  hint={`Close to the original times means: ${input.notice === "7to14" ? "with 7 days to under 14 days notice, the new flight left no more than 2 hours early and arrived under 4 hours late" : "with under 7 days notice (including at the airport), the new flight left no more than 1 hour early and arrived under 2 hours late"}. If that happened, cancellation compensation is generally not payable. No arrival-time question for a cancelled flight.`}
                />
              ) : null}
              {input.country === "us" && input.issue === "bumped" ? (
                <>
                  <Select<UsTrip>
                    id="ck-ustrip"
                    label="Domestic or international flight?"
                    error={fieldErrors["usTrip"]}
                    value={input.usTrip ?? "unsure"}
                    onChange={(v) => set("usTrip", v)}
                    options={[
                      { value: "unsure", label: "Not sure" },
                      { value: "domestic", label: "Domestic (inside USA)" },
                      { value: "international", label: "International" },
                    ]}
                  />
                  <Select<DeniedDelay>
                    id="ck-denieddelay"
                    label="How late did substitute transport get you there?"
                    value={input.deniedDelay ?? "unsure"}
                    onChange={(v) => set("deniedDelay", v)}
                    options={[
                      { value: "unsure", label: "Not sure" },
                      { value: "under1", label: "1 hour late or less" },
                      { value: "1to2", label: "Over 1 to under 2 hours late" },
                      { value: "2to4", label: "2 to under 4 hours late" },
                      { value: "4plus", label: "4 hours or more late" },
                    ]}
                  />
                </>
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
                    error={fieldErrors["acceptedRebooking"]}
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
            {staleNotice ? (
              <p className="note" role="status">
                Answers changed. Press Check compensation again for a new
                result.
              </p>
            ) : null}
            {!issueChosen ? (
              <p className="hint">Choose what happened to your flight first.</p>
            ) : null}
            <div className="btns">
              <button className="btn solid" type="submit">
                Check compensation
              </button>
              <button
                className="btn"
                type="button"
                onClick={() => {
                  setInput({ ...DEFAULT_INPUT, country: input.country });
                  setIssueChosen(false);
                  setStaleNotice(false);
                  setFieldErrors({});
                  setChosenUnsure({});
                  setResult(null);
                }}
              >
                Reset
              </button>
            </div>
            <p className="hint">
              Nothing you type is sent or saved. It runs in your browser. The
              email reminder opens your own email app; we do not collect your
              email address.
            </p>
          </form>
          {result ? (
            <div className="result" ref={resultRef}>
              <CheckerResultCard
                result={result}
                input={input}
                identity={identity}
                onChangeCountry={changeCountry}
                onFocusMissing={focusMissing}
                onPassengersChange={onPassengersChange}
              />
            </div>
          ) : null}
        </div>
      ) : null}
      <div className="card">
        <p className="checker-step">Optional, recent flights only</p>
        <h2>Find a recent flight in our records</h2>
        <p className="hint">
          Our board is a verified sample, not every flight, and older flights
          are not in this search. The checker above works for any flight, with
          your own answers. Your flight number is matched in your browser and is
          not sent or saved.
        </p>
        <div className="fgrid">
          <div className="field">
            <label htmlFor="ck-lookup-flight">Flight number</label>
            <input
              id="ck-lookup-flight"
              type="text"
              autoComplete="off"
              placeholder="for example AC123"
              value={lookupFlight}
              onChange={(e) => setLookupFlight(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="ck-lookup-date">Flight date</label>
            <input
              id="ck-lookup-date"
              type="date"
              min={ARCHIVE_START}
              value={lookupDate}
              onChange={(e) => setLookupDate(e.target.value)}
            />
          </div>
        </div>
        <div className="btns">
          <button
            className="btn"
            type="button"
            onClick={onLookup}
            disabled={lookupBusy}
          >
            {lookupBusy ? "Searching our records" : "Search our records"}
          </button>
        </div>
        {lookupMsg ? (
          <p className="note" role="status">
            {lookupMsg}
          </p>
        ) : null}
        {lookupContinue ? (
          <div className="btns">
            <button
              className="btn solid"
              type="button"
              onClick={continueFromLookup}
            >
              Continue to the checker
            </button>
          </div>
        ) : null}
        {lookupMatches.map((f) => (
          <p
            className="note"
            key={`${f.flight}-${f.origin}-${f.destination}-${f.date}`}
          >
            <strong>{f.flight}</strong>, {f.origin} to {f.destination}, {f.date}
            :{" "}
            {f.status === "cancelled"
              ? "verified cancelled in our records."
              : `verified delayed${f.delayMinutes != null ? `, ${Math.floor(f.delayMinutes / 60)}h ${String(f.delayMinutes % 60).padStart(2, "0")}m late` : ""} in our records.`}{" "}
            <button
              className="btn"
              type="button"
              onClick={() => useArchivedFlight(f)}
            >
              Use this flight
            </button>
          </p>
        ))}
      </div>
    </div>
  );
}
