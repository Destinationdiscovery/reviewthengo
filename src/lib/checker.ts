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
// Europe: no single deadline, the national limit, often 2 to 6 years, so no
// date is invented. USA refund: no claim deadline. USA denied boarding: no
// submit deadline, the airline must pay at the airport.

export type Country = "ca" | "eu" | "uk" | "us";
export type Issue = "delay" | "cancel" | "bumped";
// "3to6" is a legacy band from older shared links. The form now asks
// "3to4" and "4to6" separately, because EU261 and UK261 half-pay on a
// flight over 3,500 km applies only when you arrived 3 to 4 hours late.
// Arriving 4 hours or more late on that distance may be eligible for the
// full amount, so the two cases must not share one band.
export type DelayBand = "under3" | "3to4" | "4to6" | "3to6" | "6to9" | "9plus";
export type Distance = "short" | "medium" | "long";
export type AirlineSize = "large" | "small" | "unsure";
export type Notice = "under7" | "7to14" | "over14" | "unsure";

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
};

export const DEFAULT_INPUT: CheckerInput = {
  country: "ca",
  issue: "delay",
  flightDate: "",
  delay: "4to6",
  distance: "long",
  size: "unsure",
  notice: "unsure",
  ticketPrice: "",
  acceptedRebooking: null,
  passengers: 1,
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
): CheckerResult {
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
  };
}

const CA_AMOUNTS: Record<Exclude<DelayBand, "under3">, [string, string]> = {
  "3to4": ["$400", "$125"],
  "4to6": ["$400", "$125"],
  "3to6": ["$400", "$125"],
  "6to9": ["$700", "$250"],
  "9plus": ["$1,000", "$500"],
};

// Numeric mirrors of the string amounts above, for party totals only.
const CA_AMOUNTS_NUM: Record<Exclude<DelayBand, "under3">, [number, number]> = {
  "3to4": [400, 125],
  "4to6": [400, 125],
  "3to6": [400, 125],
  "6to9": [700, 250],
  "9plus": [1000, 500],
};

const CA_DENIED: Record<DelayBand, string> = {
  under3: "$900",
  "3to4": "$900",
  "4to6": "$900",
  "3to6": "$900",
  "6to9": "$1,800",
  "9plus": "$2,400",
};

const CA_DENIED_NUM: Record<DelayBand, number> = {
  under3: 900,
  "3to4": 900,
  "4to6": 900,
  "3to6": 900,
  "6to9": 1800,
  "9plus": 2400,
};

const EU_AMOUNTS: Record<Distance, string> = {
  short: "250 euros",
  medium: "400 euros",
  long: "600 euros",
};
const EU_AMOUNTS_NUM: Record<Distance, number> = {
  short: 250,
  medium: 400,
  long: 600,
};
const UK_AMOUNTS: Record<Distance, string> = {
  short: "220 pounds",
  medium: "350 pounds",
  long: "520 pounds",
};
const UK_AMOUNTS_NUM: Record<Distance, number> = {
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
  if (input.issue === "bumped") {
    return eligibleResult(
      input,
      CA_DENIED[input.delay],
      deadline,
      "You were denied boarding, you checked in on time, and the airline could not get you to your destination on time.",
      nextStep,
      CA_DENIED_NUM[input.delay],
      "CAD",
    );
  }
  if (input.delay === "under3") {
    return notEligibleResult(
      input,
      "Your flight arrived less than 3 hours late.",
      rerun,
    );
  }
  const [large, small] = CA_AMOUNTS[input.delay];
  const [largeNum, smallNum] = CA_AMOUNTS_NUM[input.delay];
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

function europe(input: CheckerInput): CheckerResult {
  // No single EU deadline, so no date is invented. The deadline slot carries
  // the national limit instead.
  const deadline =
    "the national limit in your country, often 2 to 6 years from your flight date";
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
  // Over 3,500 km, arriving 3 to 4 hours late may pay 300 euros, not 600.
  const halfPay =
    input.distance === "long" &&
    (input.delay === "3to4" || input.delay === "3to6");
  const amount = halfPay ? "300 euros" : EU_AMOUNTS[input.distance];
  const amountValue = halfPay ? 300 : EU_AMOUNTS_NUM[input.distance];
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
  const deadline = `${formatDate(deadlineDate)}, 6 years from your flight date in England, Wales, and Northern Ireland, 5 years in Scotland`;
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
  // Over 3,500 km, arriving 3 to 4 hours late may pay 260 pounds, not 520.
  const halfPay =
    input.distance === "long" &&
    (input.delay === "3to4" || input.delay === "3to6");
  const amount = halfPay ? "260 pounds" : UK_AMOUNTS[input.distance];
  const amountValue = halfPay ? 260 : UK_AMOUNTS_NUM[input.distance];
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
    const amount =
      input.delay === "9plus" || input.delay === "6to9"
        ? "400% of your one-way fare, up to $2,150"
        : "200% of your one-way fare, up to $1,075";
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
            ? "If you may be eligible, the deadline depends on the country, often 2 to 6 years. Do not wait."
            : "If you may be eligible, the refund is automatic and due within 7 business days by card, or 20 calendar days by another payment method. Do not wait.";
    return unclearResult(
      input,
      "Your flight date, so we can work out the deadline.",
      deadline,
    );
  }
  switch (input.country) {
    case "ca":
      return canada(input, today);
    case "eu":
      return europe(input);
    case "uk":
      return uk(input, today);
    case "us":
      return usa(input);
  }
}
