// Server entry for Claim Pack generation after a paid order.
//
// The Stripe edge functions cannot import the app source directly, so this
// file is bundled into supabase/functions/_shared/claimPackBundle.js with
// `bun run build:pack-bundle`. Re-run that after any change in this folder
// or in src/lib/checker.ts; claim-pack-bundle.test.ts fails when the bundle
// is out of date.
//
// It turns the answers stored on an order (orders.pack_inputs) into one zip
// holding the complete pack as PDF and DOCX plus every document on its own.
// Untrusted input: every field is coerced and length-limited here. No
// payout is promised; the generator refuses flights the checker does not
// show as possibly eligible.

import type {
  AirlineSize,
  Country,
  DelayBand,
  Distance,
  Issue,
  Notice,
  Cause,
  Reroute,
  UsTrip,
  DeniedDelay,
} from "../checker";
import { zipStored } from "./docx";
import { generateClaimPack } from "./index";
import type { ClaimPackInput } from "./types";

export type PackCheckoutTier = "claim-pack" | "claim-pack-premium";

export type PackInputsCheck =
  | { ok: true }
  | { ok: false; reason: "pack_details_invalid" | "pack_not_eligible" };

type Raw = Record<string, unknown>;

function asRecord(value: unknown): Raw {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Raw)
    : {};
}

function text(value: unknown, max = 300): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function oneOf<T extends string>(
  value: unknown,
  allowed: readonly T[],
  field: string,
): T {
  if (
    typeof value === "string" &&
    (allowed as readonly string[]).includes(value)
  ) {
    return value as T;
  }
  throw new Error(`Claim Pack: ${field} is required.`);
}

const COUNTRIES: readonly Country[] = ["ca", "eu", "uk", "us"];
const ISSUES: readonly Issue[] = ["delay", "cancel", "bumped"];
const DELAYS: readonly DelayBand[] = [
  "notravel",
  "under3",
  "3to4",
  "4to6",
  "3to6",
  "6to9",
  "9plus",
];
const DISTANCES: readonly Distance[] = ["short", "medium", "long"];
const SIZES: readonly AirlineSize[] = ["large", "small", "unsure"];
const NOTICES: readonly Notice[] = [
  "atAirport",
  "under7",
  "7to14",
  "over14",
  "unsure",
];
const CAUSES: readonly Cause[] = ["within", "safety", "outside", "unsure"];
const REROUTES: readonly Reroute[] = ["exception", "none", "unsure"];
const US_TRIPS: readonly UsTrip[] = ["domestic", "international", "unsure"];
const DENIED_DELAYS: readonly DeniedDelay[] = [
  "under1",
  "1to2",
  "2to4",
  "4plus",
  "unsure",
];
function optionalOneOf<T extends string>(
  value: unknown,
  allowed: readonly T[],
  fallback: T,
): T {
  return typeof value === "string" &&
    (allowed as readonly string[]).includes(value)
    ? (value as T)
    : fallback;
}

/** Build generator input from the answers stored on the order. */
export function packInputFromOrder(
  tier: PackCheckoutTier,
  rawInputs: unknown,
  today?: string,
): ClaimPackInput {
  const raw = asRecord(rawInputs);
  const rawPassenger = asRecord(raw["passenger"]);
  const rawChecker = asRecord(raw["checker"]);

  const additionalPassengers = (
    Array.isArray(raw["additionalPassengers"])
      ? raw["additionalPassengers"]
      : []
  )
    .map((name) => text(name, 120))
    .filter(Boolean)
    .slice(0, 8);

  const email = text(rawPassenger["email"], 200);
  const address = text(rawPassenger["address"], 300);
  const phone = text(rawPassenger["phone"], 60);
  const optional = (key: string, max = 300) => {
    const value = text(raw[key], max);
    return value ? { [key]: value } : {};
  };
  const accepted = rawChecker["acceptedRebooking"];

  return {
    tier: tier === "claim-pack-premium" ? "premium" : "standard",
    passenger: {
      fullName: text(rawPassenger["fullName"], 120),
      ...(email ? { email } : {}),
      ...(address ? { address } : {}),
      ...(phone ? { phone } : {}),
    },
    ...(additionalPassengers.length ? { additionalPassengers } : {}),
    airline: text(raw["airline"], 120),
    flightNumber: text(raw["flightNumber"], 20),
    flightDate: text(raw["flightDate"], 10),
    departure: text(raw["departure"], 120),
    arrival: text(raw["arrival"], 120),
    ...optional("bookingReference", 40),
    ...optional("ticketNumber", 40),
    ...optional("scheduledArrival", 60),
    ...optional("actualArrival", 60),
    ...optional("airlineReason", 600),
    denial: (() => {
      const d = asRecord(raw["denial"]);
      return {
        reasonWording: text(d["reasonWording"], 600),
        claimSentDate: text(d["claimSentDate"], 10),
        denialDate: text(d["denialDate"], 10),
        acknowledged: d["acknowledged"] === true,
      };
    })(),
    ...optional("paymentMethod", 120),
    ...(Array.isArray(raw["expenses"])
      ? {
          expenses: raw["expenses"]
            .slice(0, 20)
            .map((e) => {
              const r = asRecord(e);
              return {
                description: text(r["description"], 120),
                amount: text(r["amount"], 40),
              };
            })
            .filter((e) => e.description),
        }
      : {}),
    ...(today ? { today, letterDate: today } : {}),
    checker: {
      country: oneOf(rawChecker["country"], COUNTRIES, "checker.country"),
      issue: oneOf(rawChecker["issue"], ISSUES, "checker.issue"),
      delay: oneOf(rawChecker["delay"], DELAYS, "checker.delay"),
      distance: oneOf(rawChecker["distance"], DISTANCES, "checker.distance"),
      size: oneOf(rawChecker["size"], SIZES, "checker.size"),
      notice: oneOf(rawChecker["notice"], NOTICES, "checker.notice"),
      ticketPrice: text(rawChecker["ticketPrice"], 12).replace(/[^0-9.]/g, ""),
      acceptedRebooking: typeof accepted === "boolean" ? accepted : null,
      passengers: 1 + additionalPassengers.length,
      cause: optionalOneOf(rawChecker["cause"], CAUSES, "unsure"),
      intraRegion:
        typeof rawChecker["intraRegion"] === "boolean"
          ? rawChecker["intraRegion"]
          : null,
      reroute: optionalOneOf(rawChecker["reroute"], REROUTES, "unsure"),
      usTrip: optionalOneOf(rawChecker["usTrip"], US_TRIPS, "unsure"),
      deniedDelay: optionalOneOf(
        rawChecker["deniedDelay"],
        DENIED_DELAYS,
        "unsure",
      ),
    },
  };
}

/** One zip with the complete pack (PDF and DOCX) and each document. */
export function buildPackArchive(
  tier: PackCheckoutTier,
  rawInputs: unknown,
  today?: string,
): { bytes: Uint8Array; fileNames: string[] } {
  const pack = generateClaimPack(packInputFromOrder(tier, rawInputs, today));
  return {
    bytes: zipStored(
      pack.files.map((file) => ({ name: file.fileName, data: file.bytes })),
    ),
    fileNames: pack.files.map((file) => file.fileName),
  };
}

/**
 * Run before a checkout session is created, so nobody pays for a pack that
 * cannot be generated or for a flight the checker does not show as
 * possibly eligible.
 */
export function checkPackInputs(
  tier: PackCheckoutTier,
  rawInputs: unknown,
  today?: string,
): PackInputsCheck {
  try {
    generateClaimPack(packInputFromOrder(tier, rawInputs, today));
    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "";
    return {
      ok: false,
      reason: message.includes("does not say this flight may be eligible")
        ? "pack_not_eligible"
        : "pack_details_invalid",
    };
  }
}
