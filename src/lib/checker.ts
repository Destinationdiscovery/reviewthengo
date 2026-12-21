// Free flight checker logic for ReviewThenGo.
//
// Pure functions only, no network, no storage. Every result uses the exact
// wording Tommy approved on 9 Dec 2026:
//   Eligible: "Based on the information you entered, you may be eligible for
//   [amount], with a deadline of [date] to submit."
//   Not eligible: "Sorry, it appears you are not eligible based on the
//   information you entered. Reason: [specific reason]."
// Never "you are owed", never "you will get", never a guarantee.
// Disclaimer line with every result: "General information only, not legal
// advice. The airline decides your claim."
//
// Amounts verified 9 Dec 2026, do not change them without re-verifying
// against the official source: Canada large $400/$700/$1,000, small
// $125/$250/$500, denied boarding $900/$1,800/$2,400; Europe EUR 250/400/600;
// UK GBP 220/350/520; USA no fixed delay payment, only refund, DBC
// $1,075/$2,150 caps.
//
// Deadlines are computed from the flight date where the rule gives one.
// Canada: 1 year. UK: 6 years (5 years in Scotland, noted in the detail).
// Europe: no single deadline, the national limit, often 2 to 6 years, so
// the actionable date given is the safest earliest one, flight date plus
// 2 years. USA refund: no claim deadline. USA denied boarding: no
// submit deadline, the airline must pay at the airport.

export type Country = "ca" | "eu" | "uk" | "us";
export type Issue = "delay" | "cancel" | "bumped";
// "3to6" is a legacy band from older shared links. The form now asks
// "3to4" and "4to6" separately, because EU261 and UK261 half-pay on a
// flight over 3,500 km applies only when you arrived 3 to 4 hours late.
// Arriving 4 hours or more late on that distance may be eligible for the
// full amount, so the two cases must not share one band.
// "unsure" is the starting value, never a guessed band: no generic
// defaults. When an unsure answer decides the outcome or the amount,
// the checker returns "unclear" instead of inventing an answer.
// "notravel" is a cancellation where the traveller was not rerouted or
// chose a refund: there is no arrival time to ask about. EU/UK pay the
// full cancellation amount; Canada pays the flat refund minimum.
export type DelayBand = "unsure" | "notravel" | "under3" | "3to4" | "4to6" | "3to6" | "6to9" | "9plus";
export type Distance = "unsure" | "short" | "medium" | "long";
export type AirlineSize = "large" | "small" | "unsure";
// "atAirport" (told at the airport / under 1 hour before) sits inside
// the under-7-days band for every rule: under 14 days, and the EU/UK
// rerouting exception uses the under-7-days timing for it.
// Exactly 14 days sits in different bands by rule, and the form labels
// say so per rule: Canada APPR pays when informed 14 days or less
// before departure, so exactly 14 is "7to14" and "over14" means more
// than 14. EU261/UK261 pay only with less than 14 days notice, so
// exactly 14 is "over14" (14 days or more) and "7to14" means 7 days
// to under 14 days. The band names are kept for shared-link compatibility.
export type Notice = "atAirport" | "under7" | "7to14" | "over14" | "unsure";
export type Cause = "within" | "safety" | "outside" | "unsure";
export type Reroute = "exception" | "none" | "unsure";
export type UsTrip = "domestic" | "international" | "unsure";
export type DeniedDelay = "under1" | "1to2" | "2to4" | "4plus" | "unsure";

export type CheckerInput = {
  country: Country;
  issue: Issue;
  flightDate: string; // YYYY-MM-DD, required to work out the deadline
  delay: DelayBand;
  distance: Distance;
  size: AirlineSize;
  notice: Notice;
  ticketPrice: string; // USA refund amount entered by the visitor, optional
  acceptedRebooking: boolean | null; // USA cancel, null means not answered
  passengers: number; // 1 to 9, default 1, used only to show the party total
  cause?: Cause; // Canada APPR category
  intraRegion?: boolean | null; // EU/UK flight wholly inside EU/UK, long distance
  reroute?: Reroute; // EU/UK cancellation rerouting exception timing
  usTrip?: UsTrip; // US denied boarding domestic vs international
  deniedDelay?: DeniedDelay; // US denied boarding arrival delay band
};

export const DEFAULT_INPUT: CheckerInput = {
  country: "ca",
  issue: "delay",
  flightDate: "",
  delay: "unsure",
  distance: "unsure",
  size: "unsure",
  notice: "unsure",
  ticketPrice: "",
  acceptedRebooking: null,
  passengers: 1,
  cause: "unsure",
  intraRegion: null,
  reroute: "unsure",
  usTrip: "unsure",
  deniedDelay: "unsure",
};

export type AmountCurrency = "CAD" | "EUR" | "GBP" | "USD";

export type CheckerResult = {
  eligible: boolean | "unclear";
  headline: string;
  sentence: string;
  rule: string;
  condition: string;
  deadline: string;
  nextStep: string;
  pack: Country;
  // Numeric per-passenger amount, presentational only, so the component can
  // show a party total and a CAD approximate. Null for variable cases: US
  // denied boarding percentage, US refund, Canada "unsure" size which gives
  // two amounts. Never changes eligibility, amounts, or deadlines.
  amountValue: number | null;
  amountCurrency: AmountCurrency | null;
  // Unclear results only: the amount that could apply per passenger if
  // the missing answer turns out in the traveller's favour, so a
  // "not sure" is a conditional range, not a dead end. Null when no
  // honest conditional amount can be stated.
  conditionalAmount?: string | null;
  // Unclear results only: which checker question is missing, so the
  // component can highlight and focus that field for recovery.
  missingField?: string | null;
};

export const DISCLAIMER_LINE =
  "General information only, not legal advice. The airline decides your claim.";

export const COUNTRY_LABEL: Record<Country, string> = {
  ca: "Canada, APPR",
  eu: "Europe, EU261",
  uk: "United Kingdom, UK261",
  us: "USA, US DOT",
};

const RULE_NAME: Record<Country, string> = {
  ca: "Canada Air Passenger Protection Regulations (APPR)",
  eu: "EU Regulation 261/2004 (EU261)",
  uk: "UK Regulation 261/2004 as retained in UK law (UK261)",
  us: "US Department of Transportation (DOT) Automatic Refund Rule",
};

export function formatDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function addYears(iso: string, years: number): string {
  const d = new Date(`${iso}T12:00:00`);
  d.setFullYear(d.getFullYear() + years);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function isPast(iso: string, today: string): boolean {
  return iso < today;
}

function todayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function eligibleResult(
  input: CheckerInput,
  amount: string,
  deadline: string,
  condition: string,
  nextStep: string,
  amountValue: number | null = null,
  amountCurrency: AmountCurrency | null = null,
): CheckerResult {
  return {
    eligible: true,
    headline: "You may be eligible",
    sentence: `Based on the information you entered, you may be eligible for ${amount}, with a deadline of ${deadline} to submit.`,
    rule: RULE_NAME[input.country],
    condition,
    deadline,
    nextStep,
    pack: input.country,
    amountValue,
    amountCurrency,
  };
}

function notEligibleResult(
  input: CheckerInput,
  reason: string,
  nextStep: string,
): CheckerResult {
  return {
    eligible: false,
    headline: "Sorry, it appears you are not eligible",
    sentence: `Sorry, it appears you are not eligible based on the information you entered. Reason: ${reason}`,
    rule: RULE_NAME[input.country],
    condition: reason,
    deadline: "No deadline applies if you do not appear to be eligible.",
    nextStep,
    pack: input.country,
    amountValue: null,
    amountCurrency: null,
  };
}

function unclearResult(
  input: CheckerInput,
  missing: string,
  deadline: string,
  missingField: string | null = null,
): CheckerResult {
  const conditional = conditionalAmountFor(input);
  return {
    eligible: "unclear",
    headline: "Need more information",
    sentence:
      "We cannot tell yet if you may be eligible based on the information you entered.",
    rule: RULE_NAME[input.country],
    condition: `What we still need: ${missing}`,
    deadline,
    nextStep: "Add the missing information and run the checker again.",
    pack: input.country,
    amountValue: null,
    amountCurrency: null,
    conditionalAmount: conditional,
    missingField,
  };
}

// The per-passenger amount that could apply if the missing answer
// turns out in the traveller's favour, from the answers already
// given. A range when the missing answer sets the amount. Never a
// promise: the component labels it conditional and the airline decides.
function conditionalAmountFor(input: CheckerInput): string | null {
  if (input.country === "ca") {
    // More than 14 days notice ends APPR compensation whatever the
    // missing answer is, so no conditional amount is honest there.
    if (input.issue !== "bumped" && input.notice === "over14") return null;
    if (input.issue === "bumped") {
      return input.delay === "unsure" || input.delay === "notravel"
        ? "$900 to $2,400, depending on how late you arrived"
        : CA_DENIED[input.delay as Exclude<DelayBand, "unsure" | "notravel">];
    }
    if (input.acceptedRebooking === false || input.delay === "notravel") {
      return input.size === "large"
        ? "$400 (large airline)"
        : input.size === "small"
          ? "$125 (small airline)"
          : "$400 for a large airline, $125 for a small airline";
    }
    if (input.delay === "under3") return null;
    if (input.delay === "unsure") {
      return input.size === "large"
        ? "$400 to $1,000 (large airline), depending on how late you arrived"
        : input.size === "small"
          ? "$125 to $500 (small airline), depending on how late you arrived"
          : "$125 to $1,000, depending on airline size and how late you arrived";
    }
    const [large, small] =
      CA_AMOUNTS[input.delay as Exclude<DelayBand, "under3" | "unsure" | "notravel">];
    return input.size === "large"
      ? `${large} (large airline)`
      : input.size === "small"
        ? `${small} (small airline)`
        : `${large} for a large airline, ${small} for a small airline`;
  }
  if (input.country === "eu" || input.country === "uk") {
    if (input.issue === "cancel" && input.notice === "over14") return null;
    if (input.issue === "delay" && input.delay === "under3") return null;
    const amounts = input.country === "eu" ? EU_AMOUNTS : UK_AMOUNTS;
    if (input.distance === "unsure") {
      return input.country === "eu"
        ? "250 to 600 euros, depending on flight distance"
        : "220 to 520 pounds, depending on flight distance";
    }
    if (input.country === "eu" && input.distance === "long") {
      if (input.intraRegion === true) return "400 euros";
      if (input.intraRegion === null || input.intraRegion === undefined)
        return "400 euros if both airports were inside the EU, otherwise 600 euros (300 euros if you arrived 3 to 4 hours late)";
      if (input.delay === "3to4" || input.delay === "3to6") return "300 euros";
      if (input.delay === "unsure")
        return "300 euros if you arrived 3 to 4 hours late, 600 euros if later";
    }
    if (input.country === "uk" && input.distance === "long") {
      if (input.delay === "3to4" || input.delay === "3to6") return "260 pounds";
      if (input.delay === "unsure")
        return "260 pounds if you arrived 3 to 4 hours late, 520 pounds if later";
    }
    return amounts[input.distance as Exclude<Distance, "unsure">];
  }
  // USA
  if (input.issue === "bumped")
    return "200% of your one-way fare, up to $1,075, or 400% up to $2,150, depending on the flight and how late substitute transport got you there";
  if (input.issue === "cancel") {
    const price = input.ticketPrice.trim();
    return price
      ? `a refund of $${price}`
      : "a refund of the price of the unused part of your ticket";
  }
  return null;
}

const CA_AMOUNTS: Record<Exclude<DelayBand, "under3" | "unsure" | "notravel">, [string, string]> = {
  "3to4": ["$400", "$125"],
  "4to6": ["$400", "$125"],
  "3to6": ["$400", "$125"],
  "6to9": ["$700", "$250"],
  "9plus": ["$1,000", "$500"],
};

// Numeric mirrors of the string amounts above, for party totals only.
const CA_AMOUNTS_NUM: Record<Exclude<DelayBand, "under3" | "unsure" | "notravel">, [number, number]> = {
  "3to4": [400, 125],
  "4to6": [400, 125],
  "3to6": [400, 125],
  "6to9": [700, 250],
  "9plus": [1000, 500],
};

const CA_DENIED: Record<Exclude<DelayBand, "unsure" | "notravel">, string> = {
  under3: "$900",
  "3to4": "$900",
  "4to6": "$900",
  "3to6": "$900",
  "6to9": "$1,800",
  "9plus": "$2,400",
};

const CA_DENIED_NUM: Record<Exclude<DelayBand, "unsure" | "notravel">, number> = {
  under3: 900,
  "3to4": 900,
  "4to6": 900,
  "3to6": 900,
  "6to9": 1800,
  "9plus": 2400,
};

const EU_AMOUNTS: Record<Exclude<Distance, "unsure">, string> = {
  short: "250 euros",
  medium: "400 euros",
  long: "600 euros",
};
const EU_AMOUNTS_NUM: Record<Exclude<Distance, "unsure">, number> = {
  short: 250,
  medium: 400,
  long: 600,
};
const UK_AMOUNTS: Record<Exclude<Distance, "unsure">, string> = {
  short: "220 pounds",
  medium: "350 pounds",
  long: "520 pounds",
};
const UK_AMOUNTS_NUM: Record<Exclude<Distance, "unsure">, number> = {
  short: 220,
  medium: 350,
  long: 520,
};

function canada(input: CheckerInput, today: string): CheckerResult {
  const deadlineDate = addYears(input.flightDate, 1);
  const deadline = `${formatDate(deadlineDate)} (1 year from your flight date, the airline has 30 days to reply)`;
  const nextStep =
    "Send a written claim to the airline that operated your flight. Read the free guide to file it yourself.";
  const rerun =
    "Check your arrival time and the reason the airline gave. If that information changes, run the checker again.";

  if (isPast(deadlineDate, today)) {
    return notEligibleResult(
      input,
      `The 1 year deadline to claim passed on ${formatDate(deadlineDate)}.`,
      rerun,
    );
  }
  if (input.issue !== "bumped" && input.delay === "under3" && input.acceptedRebooking !== false) {
    return notEligibleResult(input, "Your flight arrived less than 3 hours late.", rerun);
  }
  if (input.cause === "outside" || input.cause === "safety") {
    return notEligibleResult(
      input,
      input.cause === "outside"
        ? "The cause was outside the airline's control, such as weather. APPR compensation is not payable for that category, although rebooking, care, or a refund may still apply."
        : "The cause was within the airline's control but required for safety. APPR compensation is not payable for that category, although rebooking and care may still apply.",
      rerun,
    );
  }
  if (input.cause === "unsure" || input.cause === undefined) {
    return unclearResult(
      input,
      "The APPR cause category the airline gave: within its control, within its control but required for safety, or outside its control such as weather. Compensation depends on that category.",
      deadline,
      "cause",
    );
  }
  if (input.delay === "unsure" && input.acceptedRebooking !== false && !(input.issue !== "bumped" && input.notice === "over14")) {
    // Arrival delay decides both eligibility (3 hour line) and the
    // amount band, and the denied boarding amount too. The one case
    // that does not need it is the flat refund minimum below.
    return unclearResult(
      input,
      "How late you arrived at your final destination. APPR compensation starts at 3 hours late, and the amount depends on the delay band.",
      deadline,
      "delay",
    );
  }
  if (input.issue === "bumped") {
    return eligibleResult(
      input,
      CA_DENIED[input.delay as Exclude<DelayBand, "unsure" | "notravel">],
      deadline,
      "You were denied boarding, you checked in on time, and the airline could not get you to your destination on time.",
      nextStep,
      CA_DENIED_NUM[input.delay as Exclude<DelayBand, "unsure" | "notravel">],
      "CAD",
    );
  }
  if (input.notice === "over14") {
    return notEligibleResult(input, "You were informed more than 14 days before departure, so APPR inconvenience compensation is not payable. Rebooking or a refund may still apply.", rerun);
  }
  if (input.notice === "unsure" || input.notice === undefined) {
    return unclearResult(input, "When the airline informed you of the delay or cancellation. APPR compensation requires notice 14 days or less before departure, so exactly 14 days still counts.", deadline, "notice");
  }
  if (input.acceptedRebooking === false || input.delay === "notravel") {
    const flat = input.size === "small" ? "$125 (small airline)" : input.size === "large" ? "$400 (large airline)" : "$400 for a large airline, $125 for a small airline";
    return eligibleResult(input, flat, deadline, "The disruption was within the airline's control and not required for safety, you were informed 14 days or less before departure, and you chose a refund instead of rebooking. APPR sets this flat minimum instead of the arrival delay band.", nextStep, input.size === "large" ? 400 : input.size === "small" ? 125 : null, input.size === "unsure" ? null : "CAD");
  }
  if (input.delay === "under3") {
    return notEligibleResult(
      input,
      "Your flight arrived less than 3 hours late.",
      rerun,
    );
  }
  const [large, small] = CA_AMOUNTS[input.delay as Exclude<DelayBand, "under3" | "unsure" | "notravel">];
  const [largeNum, smallNum] = CA_AMOUNTS_NUM[input.delay as Exclude<DelayBand, "under3" | "unsure" | "notravel">];
  const amount =
    input.size === "large"
      ? `${large} (large airline)`
      : input.size === "small"
        ? `${small} (small airline)`
        : `${large} for a large airline, ${small} for a small airline`;
  // "Unsure" size gives two amounts, so there is no single numeric value.
  const amountValue =
    input.size === "large"
      ? largeNum
      : input.size === "small"
        ? smallNum
        : null;
  return eligibleResult(
    input,
    amount,
    deadline,
    "Your flight was 3 hours or more late at your final destination, and the delay or cancellation was within the airline's control and not needed for safety.",
    nextStep,
    amountValue,
    amountValue === null ? null : "CAD",
  );
}

function europe(input: CheckerInput, today: string): CheckerResult {
  // No single EU deadline: the national limit is often 2 to 6 years.
  // The actionable date is the safest earliest one, flight date plus
  // 2 years, so nobody waits on a longer limit their country may not
  // give. The 9 month request rule from October 23, 2027 is not a
  // reason to wait and does not extend that date.
  const safestDate = addYears(input.flightDate, 2);
  const deadline = isPast(safestDate, today)
    ? `${formatDate(safestDate)} was the safest earliest date (2 years from your flight date, the earliest national limit in the usual 2 to 6 year range) and it has passed, so file with the airline immediately in case your country allows longer; the 9 month request rule from October 23, 2027 does not mean you should wait and does not extend any deadline`
    : `${formatDate(safestDate)} (the safest earliest date: 2 years from your flight date, the earliest national limit in the usual 2 to 6 year range, so act by then even if your country may allow longer; file with the airline now, and the 9 month request rule from October 23, 2027 does not mean you should wait and does not extend this date)`;
  const nextStep =
    "Send a written claim to the airline. Read the free guide to file it yourself.";
  const rerun =
    "Check your arrival time, notice period, and the reason the airline gave. If that information changes, run the checker again.";

  if (input.issue === "cancel" && input.notice === "over14") {
    return notEligibleResult(
      input,
      "You were told 14 days or more before the cancellation.",
      rerun,
    );
  }
  if (input.issue === "delay" && input.delay === "under3") {
    return notEligibleResult(
      input,
      "Your flight arrived less than 3 hours late.",
      rerun,
    );
  }
  if (input.issue === "cancel" && input.reroute === "exception") {
    return notEligibleResult(input, "The rerouting offered met the EU261 timing exception for the notice you were given, so cancellation compensation is generally not payable. Care, rebooking, or a refund may still apply.", rerun);
  }
  if (input.issue === "cancel" && input.notice !== "over14" && (input.reroute === "unsure" || input.reroute === undefined)) {
    return unclearResult(input, "Whether any rerouting departed and arrived inside the EU261 exception times for your notice period. That timing can remove cancellation compensation.", deadline, "reroute");
  }
  if (input.distance === "unsure") {
    return unclearResult(input, "Your flight distance: up to 1,500 km, 1,500 to 3,500 km, or over 3,500 km. The EU261 amount depends on distance.", deadline, "distance");
  }
  if (input.delay === "unsure" && (input.issue === "delay" || input.distance === "long")) {
    // Delay decides the 3 hour line, and on a flight over 3,500 km it
    // also decides half pay versus the full amount.
    return unclearResult(input, "How late you arrived at your final destination. EU261 compensation starts at 3 hours late, and on a flight over 3,500 km the amount depends on whether you arrived 3 to 4 hours late or later.", deadline, "delay");
  }
  if (input.distance === "long" && (input.intraRegion === null || input.intraRegion === undefined)) {
    return unclearResult(input, "Whether both airports were inside the EU. A flight over 3,500 km wholly inside the EU pays 400 euros, not 600.", deadline, "intraRegion");
  }
  const intraLong = input.distance === "long" && input.intraRegion === true;
  const halfPay = !intraLong && input.distance === "long" && (input.delay === "3to4" || input.delay === "3to6");
  const amount = intraLong ? "400 euros" : halfPay ? "300 euros" : EU_AMOUNTS[input.distance as Exclude<Distance, "unsure">];
  const amountValue = intraLong ? 400 : halfPay ? 300 : EU_AMOUNTS_NUM[input.distance as Exclude<Distance, "unsure">];
  return eligibleResult(
    input,
    amount,
    deadline,
    "You arrived 3 hours or more late at your final destination, or your flight was cancelled with less than 14 days notice, or you were denied boarding, and it was not caused by an extraordinary circumstance such as severe weather or an air traffic control strike.",
    nextStep,
    amountValue,
    "EUR",
  );
}

function uk(input: CheckerInput, today: string): CheckerResult {
  const deadlineDate = addYears(input.flightDate, 6);
  const deadline = `file with the airline as soon as possible; ${formatDate(deadlineDate)} is only the 6 year court limit in England, Wales, and Northern Ireland (5 years in Scotland), not an airline filing deadline`;
  const nextStep =
    "Send a written claim to the airline. If it refuses or does not reply within 8 weeks, use its dispute scheme or contact the Civil Aviation Authority. Read the free guide to file it yourself.";
  const rerun =
    "Check your arrival time, notice period, and the reason the airline gave. If that information changes, run the checker again.";

  if (isPast(deadlineDate, today)) {
    return notEligibleResult(
      input,
      `The 6 year deadline to claim passed on ${formatDate(deadlineDate)}.`,
      rerun,
    );
  }
  if (input.issue === "cancel" && input.notice === "over14") {
    return notEligibleResult(
      input,
      "You were told 14 days or more before the cancellation.",
      rerun,
    );
  }
  if (input.issue === "delay" && input.delay === "under3") {
    return notEligibleResult(
      input,
      "Your flight arrived less than 3 hours late.",
      rerun,
    );
  }
  if (input.issue === "cancel" && input.reroute === "exception") {
    return notEligibleResult(input, "The rerouting offered met the UK261 timing exception for the notice you were given, so cancellation compensation is generally not payable. Care, rebooking, or a refund may still apply.", rerun);
  }
  if (input.issue === "cancel" && input.notice !== "over14" && (input.reroute === "unsure" || input.reroute === undefined)) {
    return unclearResult(input, "Whether any rerouting departed and arrived inside the UK261 exception times for your notice period. That timing can remove cancellation compensation.", deadline, "reroute");
  }
  if (input.distance === "unsure") {
    return unclearResult(input, "Your flight distance: up to 1,500 km, 1,500 to 3,500 km, or over 3,500 km. The UK261 amount depends on distance.", deadline, "distance");
  }
  if (input.delay === "unsure" && (input.issue === "delay" || input.distance === "long")) {
    return unclearResult(input, "How late you arrived at your final destination. UK261 compensation starts at 3 hours late, and on a flight over 3,500 km the amount depends on whether you arrived 3 to 4 hours late or later.", deadline, "delay");
  }
  // UK261 is distance only, no intra-UK middle band (SI 2019/278).
  const halfPay = input.distance === "long" && (input.delay === "3to4" || input.delay === "3to6");
  const amount = halfPay ? "260 pounds" : UK_AMOUNTS[input.distance as Exclude<Distance, "unsure">];
  const amountValue = halfPay ? 260 : UK_AMOUNTS_NUM[input.distance as Exclude<Distance, "unsure">];
  return eligibleResult(
    input,
    amount,
    deadline,
    "You arrived 3 hours or more late at your final destination, or your flight was cancelled with less than 14 days notice, or you were denied boarding, and it was not caused by an extraordinary circumstance such as severe weather or an air traffic control strike.",
    nextStep,
    amountValue,
    "GBP",
  );
}

function usa(input: CheckerInput): CheckerResult {
  const rerun =
    "Check whether you accepted a rebooking or voucher, and how big the change was. If that information changes, run the checker again.";
  const refundDeadline =
    "no claim deadline, the refund is automatic and due within 7 business days if you paid by card, and within 20 calendar days if you paid another way";

  if (input.issue === "bumped") {
    // DOT denied boarding compensation has no calendar submit deadline. The
    // airline must pay at the airport, so the deadline slot says that plainly
    // instead of inventing a date.
    if (!input.usTrip || input.usTrip === "unsure" || !input.deniedDelay || input.deniedDelay === "unsure") {
      return unclearResult(input, "Whether the flight was domestic or international, and how late substitute transport got you there: under 1 hour, 1 to 2, 2 to 4, or over 4 hours. DOT denied boarding pay depends on both.", "no separate submit deadline, the airline must pay denied boarding compensation at the airport", "usTrip");
    }
    if (input.deniedDelay === "under1") {
      return notEligibleResult(input, "Substitute transport got you there under 1 hour late, so DOT denied boarding compensation is not payable.", rerun);
    }
    const fourHundred = input.usTrip === "domestic" ? input.deniedDelay !== "1to2" : input.deniedDelay === "4plus";
    const amount = fourHundred ? "400% of your one-way fare, up to $2,150" : "200% of your one-way fare, up to $1,075";
    return eligibleResult(
      input,
      amount,
      "no separate submit deadline, the airline must pay denied boarding compensation at the airport",
      "You were involuntarily denied boarding on an oversold flight leaving the USA, and you checked in on time.",
      "Ask the airline in writing for the denied boarding compensation and the written statement of your rights. Read the free guide to file it yourself.",
    );
  }

  if (input.issue === "delay") {
    return notEligibleResult(
      input,
      "The USA has no fixed delay payment. You may be eligible for a refund only if the flight was cancelled or significantly changed and you chose not to travel.",
      rerun,
    );
  }

  // Cancellation: refund only if the visitor chose not to travel.
  if (input.acceptedRebooking === null) {
    return unclearResult(
      input,
      "Whether you accepted a rebooking, credit, or voucher, and the price of the unused part of your ticket.",
      refundDeadline,
      "acceptedRebooking",
    );
  }
  if (input.acceptedRebooking) {
    return notEligibleResult(
      input,
      "You accepted the rebooking, credit, or voucher.",
      rerun,
    );
  }
  const price = input.ticketPrice.trim();
  const amount = price
    ? `a refund of $${price}`
    : "a refund of the price of the unused part of your ticket";
  return eligibleResult(
    input,
    amount,
    refundDeadline,
    "Your flight was cancelled for any reason, or it was changed by a lot, and you chose not to travel and did not accept a rebooking, credit, or voucher. A big change means 3 hours or more early or late on a domestic flight, 6 hours or more on an international flight, a different airport, an added connection, or a downgrade.",
    "Tell the airline in writing that you do not accept the rebooking or voucher and want a refund to your original payment method. Read the free guide to file it yourself.",
  );
}

export function checkFlight(
  input: CheckerInput,
  today: string = todayIso(),
): CheckerResult {
  if (!input.flightDate) {
    const deadline =
      input.country === "ca"
        ? "If you may be eligible, claim with the airline within 1 year of your flight date. Do not wait."
        : input.country === "uk"
          ? "If you may be eligible, you have 6 years in England, Wales, and Northern Ireland, and 5 years in Scotland. Do not wait."
          : input.country === "eu"
            ? "If you may be eligible, act within 2 years of your flight date to be safe: that is the earliest national limit in the usual 2 to 6 year range. The 9 month request rule from October 23, 2027 does not mean you should wait and does not extend your deadline. Do not wait."
            : "If you may be eligible, the refund is automatic and due within 7 business days by card, or 20 calendar days by another payment method. Do not wait.";
    return unclearResult(
      input,
      "Your flight date, so we can work out the deadline.",
      deadline,
      "flightDate",
    );
  }
  switch (input.country) {
    case "ca":
      return canada(input, today);
    case "eu":
      return europe(input, today);
    case "uk":
      return uk(input, today);
    case "us":
      return usa(input);
  }
}
