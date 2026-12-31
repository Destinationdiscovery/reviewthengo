// ReviewThenGo Claim Pack generator.
//
// generateClaimPack takes the checker answers plus the personalised flight
// details and returns the pack documents with PDF and editable DOCX files
// for each one, plus a combined complete pack in both formats. Amounts and
// deadlines come from checkFlight in src/lib/checker.ts, never from this
// folder, so the pack always matches the free checker and free guide.
//
// Standard tier: personalised claim letter, escalation letters 1 and 2,
// regulator complaint pack, deadline sheet, evidence checklist, common
// refusal replies, one-page rule summary.
// Premium tier adds: airline reply review templates, second escalation
// and regulator follow-up letters, priority support note.
//
// No payout is promised anywhere in the pack. General information only,
// not legal advice. The airline decides the claim.

import {
  checkFlight,
  formatDate,
  type CheckerInput,
  type CheckerResult,
} from "../checker";
import { buildDocuments, type PackContext } from "./documents";
import { renderDocx } from "./docx";
import { renderPdf } from "./pdf";
import { REGION_RULES } from "./rules";
import type {
  ClaimPack,
  ClaimPackInput,
  PackDocument,
  PackFile,
} from "./types";

export type {
  ClaimPack,
  ClaimPackExpense,
  ClaimPackInput,
  ClaimPackPassenger,
  ClaimPackRegion,
  ClaimPackTier,
  PackBlock,
  PackDocument,
  PackDocumentId,
  PackFile,
} from "./types";
export { REGION_RULES } from "./rules";
export { renderDocx } from "./docx";
export { renderPdf } from "./pdf";

const ISSUE_LABEL: Record<CheckerInput["issue"], string> = {
  delay: "the flight was delayed",
  cancel: "the flight was cancelled",
  bumped: "I was denied boarding",
};

/**
 * Amount wording from the checker sentence, for example "600 euros",
 * "$400 (large airline)", "400% of your one-way fare, up to $2,150" or
 * "a refund of $412". Extracting it keeps the pack word for word with the
 * checker, including the cases with no single numeric amount.
 */
function amountFromResult(result: CheckerResult): string {
  const match = result.sentence.match(
    /you may be eligible for (.+), with a deadline of /,
  );
  if (match?.[1]) return match[1];
  if (result.amountValue !== null && result.amountCurrency) {
    return `${result.amountCurrency} ${result.amountValue.toLocaleString("en-CA")}`;
  }
  throw new Error(
    "Claim Pack: could not read the amount from the checker result. " +
      `Checker sentence was: ${result.sentence}`,
  );
}

function totalLabel(
  result: CheckerResult,
  passengerCount: number,
): string | null {
  if (passengerCount < 2) return null;
  if (result.amountValue === null || !result.amountCurrency) return null;
  const total = result.amountValue * passengerCount;
  return `${result.amountCurrency} ${total.toLocaleString("en-CA")}`;
}

function todayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function validate(input: ClaimPackInput): void {
  const required: Array<[string, string]> = [
    ["passenger.fullName", input.passenger.fullName],
    ["airline", input.airline],
    ["flightNumber", input.flightNumber],
    ["flightDate", input.flightDate],
    ["departure", input.departure],
    ["arrival", input.arrival],
  ];
  for (const [field, value] of required) {
    if (!value?.trim()) {
      throw new Error(`Claim Pack: ${field} is required.`);
    }
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.flightDate)) {
    throw new Error("Claim Pack: flightDate must be YYYY-MM-DD.");
  }
  if (
    input.checker.flightDate &&
    input.checker.flightDate !== input.flightDate
  ) {
    throw new Error(
      "Claim Pack: checker.flightDate must match flightDate, so the amount " +
        "and deadline are worked out for the flight in the letters.",
    );
  }
}

function filesFor(documents: PackDocument[], tierLabel: string): PackFile[] {
  const files: PackFile[] = [];
  const docxMime =
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document" as const;
  for (const doc of documents) {
    files.push({
      fileName: `${doc.fileStem}.pdf`,
      mimeType: "application/pdf",
      format: "pdf",
      documentId: doc.id,
      bytes: renderPdf([doc]),
    });
    files.push({
      fileName: `${doc.fileStem}.docx`,
      mimeType: docxMime,
      format: "docx",
      documentId: doc.id,
      bytes: renderDocx([doc], doc.title),
    });
  }
  files.push({
    fileName: "00-complete-claim-pack.pdf",
    mimeType: "application/pdf",
    format: "pdf",
    documentId: "complete-pack",
    bytes: renderPdf(documents),
  });
  files.push({
    fileName: "00-complete-claim-pack.docx",
    mimeType: docxMime,
    format: "docx",
    documentId: "complete-pack",
    bytes: renderDocx(documents, `ReviewThenGo ${tierLabel}`),
  });
  return files;
}

/**
 * Generate a Claim Pack. Throws when the checker does not say the buyer may
 * be eligible, so a pack with a claim amount in it is never generated for a
 * flight the checker ruled out or could not assess.
 */
export function generateClaimPack(input: ClaimPackInput): ClaimPack {
  validate(input);
  const checkerInput: CheckerInput = {
    ...input.checker,
    flightDate: input.flightDate,
  };
  let result =
    input.result ?? checkFlight(checkerInput, input.today ?? todayIso());
  const denialMode = Boolean(
    input.denial?.acknowledged &&
    (input.denial.reasonWording || input.denial.claimSentDate),
  );
  if (result.eligible !== true && denialMode) {
    const qualifyingDelay = [
      "3to4",
      "4to6",
      "3to6",
      "6to9",
      "9plus",
      "notravel",
    ].includes(checkerInput.delay);
    if (qualifyingDelay || checkerInput.issue === "cancel") {
      const hypothetical = checkFlight(
        { ...checkerInput, cause: "within" },
        input.today ?? todayIso(),
      );
      if (hypothetical.eligible === true) result = hypothetical;
    }
  }
  if (result.eligible !== true) {
    throw new Error(
      "Claim Pack: the checker does not say this flight may be eligible, " +
        `so no pack was generated. Checker result: ${result.sentence}`,
    );
  }
  if (result.pack !== checkerInput.country) {
    throw new Error(
      "Claim Pack: the checker result region does not match checker.country.",
    );
  }

  const rules = REGION_RULES[checkerInput.country];
  const passengerNames = [
    input.passenger.fullName,
    ...(input.additionalPassengers ?? []),
  ];
  const ctx: PackContext = {
    input,
    result,
    rules,
    amountLabel: amountFromResult(result),
    deadlineLabel: result.deadline,
    passengerNames,
    passengerCount: passengerNames.length,
    totalLabel: totalLabel(result, passengerNames.length),
    flightDateLabel: formatDate(input.flightDate),
    letterDateLabel: formatDate(input.letterDate ?? input.today ?? todayIso()),
    issueLabel: ISSUE_LABEL[checkerInput.issue],
  };

  const documents = buildDocuments(ctx);
  const tierLabel =
    input.tier === "premium" ? "Claim Pack Premium" : "Claim Pack";
  return {
    tier: input.tier,
    region: checkerInput.country,
    result,
    amountLabel: ctx.amountLabel,
    deadlineLabel: ctx.deadlineLabel,
    documents,
    files: filesFor(documents, tierLabel),
  };
}
