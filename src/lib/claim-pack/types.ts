// Claim Pack types. The pack is generated from checker inputs plus the
// personalised flight details the buyer enters. Amounts, deadlines and rule
// wording come from src/lib/checker.ts and the free guide only. Nothing in
// this folder invents law, and no document promises a payout.

import type { CheckerInput, CheckerResult, Country } from "../checker";

export type ClaimPackTier = "standard" | "premium";

/** Region keys match the checker: ca APPR, eu EU261, uk UK261, us DOT. */
export type ClaimPackRegion = Country;

export interface ClaimPackPassenger {
  fullName: string;
  email?: string;
  address?: string;
  phone?: string;
}

export interface ClaimPackExpense {
  description: string;
  /** As entered by the buyer, for example "CAD 42.10". */
  amount: string;
}

export interface ClaimPackInput {
  tier: ClaimPackTier;
  passenger: ClaimPackPassenger;
  /** Full names of any other passengers claiming on the same booking. */
  additionalPassengers?: string[];
  airline: string;
  flightNumber: string;
  /** YYYY-MM-DD. Also used as the checker flight date. */
  flightDate: string;
  /** Departure airport or city, as entered, for example "Toronto Pearson (YYZ)". */
  departure: string;
  /** Final destination airport or city, as entered. */
  arrival: string;
  bookingReference?: string;
  ticketNumber?: string;
  scheduledArrival?: string;
  actualArrival?: string;
  /** The reason the airline gave, in its own words, if it gave one. */
  airlineReason?: string;
  denial?: {
    reasonWording?: string;
    claimSentDate?: string;
    denialDate?: string;
    acknowledged?: boolean;
  };
  expenses?: ClaimPackExpense[];
  /** How the buyer wants to be paid, for example "the original payment method". */
  paymentMethod?: string;
  /** YYYY-MM-DD date printed on the letters. Defaults to today. */
  letterDate?: string;
  /**
   * Checker answers for this flight. flightDate may be omitted here because
   * the top level flightDate is used; if both are given they must match.
   */
  checker: Omit<CheckerInput, "flightDate"> & { flightDate?: string };
  /** Precomputed checker result. Computed from checker when omitted. */
  result?: CheckerResult;
  /** YYYY-MM-DD override for "today", for tests and server generation. */
  today?: string;
}

export type PackBlock =
  | { kind: "heading"; level: 1 | 2; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "bullets"; items: string[] }
  | { kind: "checklist"; items: string[] };

export type PackDocumentId =
  | "claim-letter"
  | "escalation-letter-1"
  | "escalation-letter-2"
  | "regulator-complaint"
  | "deadline-sheet"
  | "evidence-checklist"
  | "common-refusal-replies"
  | "rule-summary"
  | "airline-reply-review-templates"
  | "regulator-follow-up-letter"
  | "priority-support-note";

export interface PackDocument {
  id: PackDocumentId;
  title: string;
  /** File name without extension, for example "01-claim-letter". */
  fileStem: string;
  blocks: PackBlock[];
  plainText: string;
}

export interface PackFile {
  fileName: string;
  mimeType:
    | "application/pdf"
    | "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  format: "pdf" | "docx";
  documentId: PackDocumentId | "complete-pack";
  bytes: Uint8Array;
}

export interface ClaimPack {
  tier: ClaimPackTier;
  region: ClaimPackRegion;
  result: CheckerResult;
  /** Amount wording taken from the checker result, per passenger. */
  amountLabel: string;
  /** Deadline wording taken from the checker result. */
  deadlineLabel: string;
  documents: PackDocument[];
  /** PDF and DOCX for every document, plus a combined complete pack. */
  files: PackFile[];
}
