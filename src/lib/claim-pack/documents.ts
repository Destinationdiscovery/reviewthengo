// Claim Pack document content.
//
// Every amount, deadline and rule statement below comes from the checker
// result (src/lib/checker.ts) or the region facts in rules.ts, which are
// copied from the free guide. Letters use conditional wording throughout:
// the buyer is asking the airline to decide, and no amount is promised.
// Canadian English, no em dashes.

import { DISCLAIMER_LINE, type CheckerResult } from "../checker";
import { REGION_RULES, type RegionRules } from "./rules";
import {
  AIRLINE_CLAIM_ROUTES,
  AIRLINE_DIRECTORY_CHECKED,
  matchAirlineClaimRoute,
} from "./airlines";
import type {
  ClaimPackInput,
  PackBlock,
  PackDocument,
  PackDocumentId,
} from "./types";

export interface PackContext {
  input: ClaimPackInput;
  result: CheckerResult;
  rules: RegionRules;
  amountLabel: string;
  deadlineLabel: string;
  passengerNames: string[];
  passengerCount: number;
  /** Party total wording, when the checker gave a single numeric amount. */
  totalLabel: string | null;
  flightDateLabel: string;
  letterDateLabel: string;
  issueLabel: string;
}

const h1 = (text: string): PackBlock => ({ kind: "heading", level: 1, text });
const h2 = (text: string): PackBlock => ({ kind: "heading", level: 2, text });
const p = (text: string): PackBlock => ({ kind: "paragraph", text });
const bullets = (items: string[]): PackBlock => ({ kind: "bullets", items });
const checklist = (items: string[]): PackBlock => ({
  kind: "checklist",
  items,
});

function plainText(blocks: PackBlock[]): string {
  return blocks
    .map((block) => {
      switch (block.kind) {
        case "heading":
        case "paragraph":
          return block.text;
        case "bullets":
          return block.items.map((item) => `- ${item}`).join("\n");
        case "checklist":
          return block.items.map((item) => `[ ] ${item}`).join("\n");
      }
    })
    .join("\n\n");
}

function makeDoc(
  id: PackDocumentId,
  title: string,
  fileStem: string,
  blocks: PackBlock[],
): PackDocument {
  const withFooter: PackBlock[] = [
    ...blocks,
    h2("About this pack"),
    p(
      `${DISCLAIMER_LINE} This pack is general information, not legal advice, ` +
        "and it does not create a lawyer client relationship. ReviewThenGo is " +
        "not a law firm, not a claims company, and not a travel agency, and it " +
        "does not file your claim for you. No amount in this pack is promised. " +
        "Rules change, so check the official regulation and your airline tariff " +
        "before you file.",
    ),
  ];
  return {
    id,
    title,
    fileStem,
    blocks: withFooter,
    plainText: plainText(withFooter),
  };
}

function senderBlock(ctx: PackContext): PackBlock[] {
  const { passenger } = ctx.input;
  const lines = [passenger.fullName];
  if (passenger.address) lines.push(passenger.address);
  const contact = [passenger.email, passenger.phone]
    .filter(Boolean)
    .join(" · ");
  if (contact) lines.push(contact);
  lines.push(ctx.letterDateLabel);
  return lines.map((line) => p(line));
}

function flightLine(ctx: PackContext): string {
  const { input } = ctx;
  const parts = [
    `flight ${input.flightNumber}`,
    `from ${input.departure} to ${input.arrival}`,
    `on ${ctx.flightDateLabel}`,
  ];
  if (input.bookingReference)
    parts.push(`booking reference ${input.bookingReference}`);
  if (input.ticketNumber) parts.push(`ticket number ${input.ticketNumber}`);
  return parts.join(", ");
}

function whatHappened(ctx: PackContext): string {
  const { input } = ctx;
  let text = `What happened: ${ctx.issueLabel}.`;
  if (input.scheduledArrival && input.actualArrival) {
    text +=
      ` I was scheduled to arrive at ${input.arrival} at ${input.scheduledArrival} ` +
      `and actually arrived at ${input.actualArrival}.`;
  } else if (input.actualArrival) {
    text += ` I actually arrived at ${input.arrival} at ${input.actualArrival}.`;
  }
  text += input.airlineReason
    ? ` The reason given by the airline at the time was: "${input.airlineReason}"`
    : " No reason was given by the airline at the time.";
  return text;
}

function amountSentence(ctx: PackContext): string {
  const perPassenger =
    ctx.passengerCount > 1
      ? `${ctx.amountLabel} per passenger, for ${ctx.passengerCount} passengers`
      : ctx.amountLabel;
  const total = ctx.totalLabel ? `, a total of ${ctx.totalLabel}` : "";
  return (
    `Based on the information above, I believe I may be eligible under ` +
    `${ctx.rules.ruleName}. The amount the rule sets for this flight is ` +
    `${perPassenger}${total}. My deadline to submit this claim is ` +
    `${ctx.deadlineLabel}.`
  );
}

function enclosures(ctx: PackContext): string {
  const docs = [
    "booking confirmation",
    "boarding passes",
    "the disruption notice",
    "my record of the actual arrival time",
  ];
  if (ctx.input.expenses?.length) {
    const list = ctx.input.expenses
      .map((expense) => `${expense.description} (${expense.amount})`)
      .join(", ");
    docs.push(`receipts for out of pocket expenses: ${list}`);
  }
  return `I am enclosing copies of: ${docs.join(", ")}. Delete anything in this list that you are not enclosing, and add anything else you are sending. Never send your only original of anything.`;
}


function whereToSend(ctx: PackContext): PackBlock[] {
  const route = matchAirlineClaimRoute(ctx.input.airline, ctx.input.flightNumber);
  if (route) {
    return [
      h2("Where to send it"),
      p(
        `Send this claim to ${route.name} through its official page: ` +
          `${route.url} ${route.note} Paste or upload this letter there ` +
          "and keep the same facts and amounts in both. If the form gives " +
          "you a reference number, write it on the deadline sheet in this pack.",
      ),
      ...(route.postal
        ? [p(`By post instead: ${route.postal}. Keep proof of posting and a copy of everything you send.`)]
        : []),
      p(
        `Link checked ${AIRLINE_DIRECTORY_CHECKED} on the airline's own ` +
          "website. Before you type anything, check the address bar shows " +
          "the airline's own site, not a claims company lookalike. Filing " +
          "direct with the airline is free. The full airline directory is " +
          "at the end of the deadline sheet in this pack.",
      ),
    ];
  }
  return [
    h2("Where to send it"),
    p(
      `We could not match "${ctx.input.airline}" to an airline in our ` +
        "directory, so send this letter to the airline that operated your " +
        "flight through the customer relations or claims page on its own " +
        "official website, by email, or by post to its customer relations " +
        "address. If the airline gives you its own claim form, use that " +
        "form as well or instead, and keep the same facts and amounts in both.",
    ),
    p(
      "The full airline directory, with official claim pages checked " +
        `${AIRLINE_DIRECTORY_CHECKED}, is at the end of the deadline sheet ` +
        "in this pack. Filing direct with the airline is free; check the " +
        "address bar shows the airline's own site before you type anything.",
    ),
  ];
}

function airlineDirectory(): PackBlock[] {
  return [
    h2("Appendix: airline claims directory"),
    p(
      "Official customer relations and compensation claim pages on each " +
        `airline's own website, checked ${AIRLINE_DIRECTORY_CHECKED}. Use ` +
        "the page for the airline that operated your flight. If a link has " +
        "moved, search the airline's own site for claims, compensation, " +
        "passenger rights or customer relations. Never pay a third party " +
        "to file for you, and check the address bar before typing bank or " +
        "booking details.",
    ),
    bullets(
      AIRLINE_CLAIM_ROUTES.map(
        (route) =>
          `${route.name} (${route.code}): ${route.url}` +
          (route.postal ? ` Postal: ${route.postal}.` : ""),
      ),
    ),
  ];
}

function claimLetter(ctx: PackContext): PackDocument {
  const { input } = ctx;
  return makeDoc(
    "claim-letter",
    "Personalised claim letter",
    "01-claim-letter",
    [
      h1("Personalised claim letter"),
      p(
        "Send this letter to the airline that operated your flight, in writing, " +
          "through its customer relations or claims page, by email, or by post. " +
          "Check every detail against your booking before you send it, and delete " +
          "any sentence that does not fit your flight. If the airline gives you " +
          "its own claim form, use that form as well or instead, and keep the " +
          "same facts and amounts in both.",
      ),
      ...whereToSend(ctx),
      ...senderBlock(ctx),
      p(`To: ${input.airline}, Customer Relations / Claims Department`),
      p(`Subject: Claim for flight compensation, ${flightLine(ctx)}`),
      p(`Dear ${input.airline} team,`),
      p(
        `I am writing about ${flightLine(ctx)}. The passengers on this booking ` +
          `claiming are ${ctx.passengerNames.join(", ")}.`,
      ),
      p(whatHappened(ctx)),
      p(amountSentence(ctx)),
      ...(input.expenses?.length ? [p(`I also claim my out of pocket expenses listed in the enclosures (${input.expenses.map((e) => `${e.description}: ${e.amount}`).join("; ")}), to the extent the rule and receipts support them. Please itemise any expense you refuse.`)] : []),
      p(
        `Please pay this amount in money to ${input.paymentMethod ?? "the original payment method"}, ` +
          "or reply in writing explaining why you believe compensation does not " +
          "apply, including the specific cause, the category you rely on, and " +
          "the evidence for it.",
      ),
      p(enclosures(ctx)),
      p(
        "Please confirm receipt of this claim and give me a reference number. " +
          "I understand the airline decides the claim, and I am asking for a " +
          "written decision.",
      ),
      p("Yours faithfully,"),
      p(input.passenger.fullName),
    ],
  );
}

function escalationLetter1(ctx: PackContext): PackDocument {
  const { input, rules } = ctx;
  return makeDoc(
    "escalation-letter-1",
    "Escalation letter 1: no reply or first follow-up",
    "02-escalation-letter-1",
    [
      h1("Escalation letter 1: no reply or first follow-up"),
      p(
        `Use this letter if the airline has not replied within the time for ` +
          `your rule (${rules.airlineReplyWait}), or if its first reply does ` +
          "not answer your claim. Fill in the dates and reference number in " +
          "square brackets before you send it, and keep proof of the date " +
          "you sent it.",
      ),
      ...senderBlock(ctx),
      p(`To: ${input.airline}, Customer Relations / Claims Department`),
      p(
        `Subject: Follow-up on claim for flight compensation, ${flightLine(ctx)}, ` +
          "your reference [reference number, if you were given one]",
      ),
      p(`Dear ${input.airline} team,`),
      p(
        `I sent a written claim on [date you sent the claim letter] about ` +
          `${flightLine(ctx)}. ${whatHappened(ctx)}`,
      ),
      p(amountSentence(ctx)),
      p(
        "I have not received a payment or a written explanation that answers " +
          "the claim. [Delete this sentence and describe the reply instead if " +
          "the airline did reply: quote its reason back in its own words.]",
      ),
      p(
        "Please pay the amount above in money, or reply in writing with the " +
          "specific cause, the category you rely on, and the evidence for it. " +
          "A general statement is not evidence.",
      ),
      p(
        `If I do not hear from you by [date you choose, for example 14 days ` +
          `after this letter], I will take the next step for my rule, which ` +
          `is a complaint to ${rules.regulatorName}.`,
      ),
      p("Yours faithfully,"),
      p(input.passenger.fullName),
    ],
  );
}

function escalationLetter2(ctx: PackContext): PackDocument {
  const { input, rules } = ctx;
  return makeDoc(
    "escalation-letter-2",
    "Escalation letter 2: final letter before the regulator",
    "03-escalation-letter-2",
    [
      h1("Escalation letter 2: final letter before the regulator"),
      p(
        "Use this letter after escalation letter 1, when the airline has " +
          "refused, offered less than the rule sets, offered a voucher " +
          "instead of money, or still has not replied. Quote the airline's " +
          "reason back to it in its own words. Then send the regulator " +
          "complaint pack if the answer does not change.",
      ),
      ...senderBlock(ctx),
      p(`To: ${input.airline}, Customer Relations / Claims Department`),
      p(
        `Subject: Final letter before regulator complaint, ${flightLine(ctx)}, ` +
          "your reference [reference number]",
      ),
      p(`Dear ${input.airline} team,`),
      p(
        `I claimed in writing on [date of claim letter] and followed up on ` +
          `[date of escalation letter 1] about ${flightLine(ctx)}.`,
      ),
      p(
        "Your reply said: \"[quote the airline's reason in its own words, " +
          'with the date of its reply, or write: you have not replied]".',
      ),
      p(amountSentence(ctx)),
      p(
        "That reply does not settle the claim. [Keep the sentence that fits " +
          "and delete the rest: It does not state the specific cause or the " +
          "evidence for it. / It offers less than the amount the rule sets. / " +
          "It offers a voucher instead of money, and I am asking for payment " +
          "in money. / The delay is measured at my final destination, on " +
          "arrival, not at departure, and my arrival time is in my first letter.]",
      ),
      p(
        `Please reconsider and pay the amount above in money by [date you ` +
          `choose, for example 14 days after this letter], or confirm in ` +
          `writing that this is your final response. After that date I will ` +
          `complain to ${rules.regulatorName} and enclose this correspondence.`,
      ),
      p("Yours faithfully,"),
      p(input.passenger.fullName),
    ],
  );
}

function regulatorComplaint(ctx: PackContext): PackDocument {
  const { input, rules } = ctx;
  return makeDoc(
    "regulator-complaint",
    `Regulator complaint pack: ${rules.regulatorShort}`,
    "04-regulator-complaint",
    [
      h1(`Regulator complaint pack: ${rules.regulatorShort}`),
      p(
        "Always complain to the airline first, in writing, and keep the " +
          "reference number. Use this pack only after the airline has had " +
          "its chance to answer, unless your deadline is close. If the " +
          "regulator has its own complaint form, put these same facts and " +
          "amounts into that form, and read any statement on the form " +
          "before you sign it.",
      ),
      h2("Where to file"),
      bullets(rules.regulatorFiling),
      p(rules.regulatorLimit),
      h2("Complaint letter"),
      ...senderBlock(ctx),
      p(`To: ${rules.regulatorName}`),
      p(`Subject: Complaint about ${input.airline}, ${flightLine(ctx)}`),
      p("Dear Sir or Madam,"),
      p(
        `I am complaining about ${input.airline} and ${flightLine(ctx)}. ` +
          `The passengers claiming are ${ctx.passengerNames.join(", ")}.`,
      ),
      p(whatHappened(ctx)),
      p(amountSentence(ctx)),
      p(
        "What I have done so far: I claimed with the airline in writing on " +
          "[date of claim letter], reference [reference number]. I followed " +
          "up on [date of escalation letter 1] and sent a final letter on " +
          '[date of escalation letter 2]. The airline replied: "[quote the ' +
          "airline's reason in its own words, with the date, or write: the " +
          'airline has not replied]".',
      ),
      p(
        "I am asking you to review this complaint and the enclosed " +
          "correspondence. I understand the airline decides the claim in " +
          "the first instance, and I am asking for the regulator's help " +
          "because the airline's answer does not settle it.",
      ),
      p(enclosures(ctx)),
      p(
        "I also enclose copies of my claim letter, my escalation letters, " +
          "and every reply from the airline, with dates.",
      ),
      p("Yours faithfully,"),
      p(input.passenger.fullName),
      h2("Before you send it"),
      checklist([
        "Airline claim sent first, in writing, with proof of the date",
        "Airline reference number included",
        "Every airline reply enclosed, or the lack of a reply stated with dates",
        "Booking confirmation, boarding passes and disruption notice enclosed",
        "Amount and deadline in this letter match the deadline sheet in this pack",
        "Copies kept of everything, no originals sent",
      ]),
    ],
  );
}

function deadlineSheet(ctx: PackContext): PackDocument {
  const { input, rules } = ctx;
  const rows = [
    `Flight: ${input.airline} ${input.flightNumber}, ${input.departure} to ${input.arrival}, ${ctx.flightDateLabel}`,
    `Rule: ${rules.ruleName}`,
    `Amount the rule sets: ${ctx.amountLabel} per passenger${ctx.totalLabel ? `, ${ctx.totalLabel} for ${ctx.passengerCount} passengers` : ""}. No amount is promised. The airline decides your claim.`,
    `Deadline to submit your claim: ${ctx.deadlineLabel}`,
    `Give the airline this long to reply before you escalate: ${rules.airlineReplyWait}`,
    `Regulator after the airline: ${rules.regulatorName}`,
  ];
  if (rules.region === "uk") {
    rows.push(
      "ADR schemes: use the airline's approved ADR scheme within 12 months of the airline's final response, where it has one.",
    );
  }
  if (rules.region === "us") {
    rows.push(
      "Refund timing: within 7 business days if you paid by card, within 20 calendar days if you paid another way.",
      "Denied boarding: the airline must pay at the airport on the same day, or within 24 hours if substitute transport leaves before payment can be made.",
      "DOT complaint: the airline must acknowledge it within 30 days and send a written response within 60 days.",
    );
  }
  return makeDoc("deadline-sheet", "Deadline sheet", "05-deadline-sheet", [
    h1("Deadline sheet"),
    p(
      "Write these dates in your calendar now. Do not rely on the airline " +
        "to tell you the deadline. If a deadline is close, send the claim " +
        "first and gather remaining evidence after. A late claim can be " +
        "refused for lateness alone.",
    ),
    bullets(rows),
    h2("Log every step"),
    checklist([
      "Date claim letter sent, and how (form, email or post)",
      "Airline reference number",
      "Date of every airline reply, and what it said",
      "Date escalation letter 1 sent",
      "Date escalation letter 2 sent",
      "Date regulator complaint sent, and its reference number",
      "Date and amount of any payment received",
    ]),
    p(
      "Log every reply and every deadline. Do not rely on memory. If the " +
        "airline asks for more information, reply in writing and keep a copy.",
    ),
    ...airlineDirectory(),
  ]);
}

function evidenceChecklist(ctx: PackContext): PackDocument {
  const { input } = ctx;
  const items = [
    "Booking confirmation or e-ticket, showing passenger names, flight numbers, dates, times and route",
    "Ticket number for each passenger, and booking reference",
    "Boarding pass for each flight, including any rebooked flight. If you only have a mobile boarding pass, save a screenshot or PDF of it",
    "The airline's disruption notice, the email, text or app message telling you about the delay or cancellation, with the date and time it was sent",
    "Your record of the actual arrival time at your final destination, and the source of that time",
    "The airline's stated reason for the disruption, in its own words, with the date and time",
    "Receipts for every out of pocket expense: food and drink, accommodation, transport, communication. One receipt per expense, with the date and amount visible",
  ];
  if (input.checker.issue === "bumped") {
    items.push(
      "Denied boarding: written confirmation of what the airline offered you, and a note made at the time that you checked in, arrived at the gate on time, and did not volunteer to give up your seat",
    );
  }
  if (ctx.rules.region === "us" && input.checker.issue === "cancel") {
    items.push(
      "Refund claim: proof of what you paid for the unused part of your ticket, and your written refusal of any rebooking, credit or voucher",
    );
  }
  if (ctx.passengerCount > 1) {
    items.push(
      "For other passengers on the same booking: each person's full name and written consent to be included",
    );
  }
  items.push(
    "Proof you sent the claim: the date and time, the confirmation page or sent email, and any reference number",
    "Copies of everything. Never send your only original of anything",
  );
  return makeDoc(
    "evidence-checklist",
    "Evidence checklist",
    "06-evidence-checklist",
    [
      h1("Evidence checklist"),
      p(
        `Gather these before you send the claim for ${flightLine(ctx)}. ` +
          "Tick each one off. If a document is missing, say so in the letter " +
          "and say why. Do not invent it.",
      ),
      checklist(items),
    ],
  );
}

function commonRefusalReplies(ctx: PackContext): PackDocument {
  const { rules } = ctx;
  const sections: PackBlock[] = [
    h1("Common refusal replies, and how to answer them"),
    p(
      "Quote the airline's reason back to it in its own words and ask for " +
        "the specific evidence behind that reason. A general statement is " +
        "not evidence. Keep your reply short and factual, and restate the " +
        `amount the rule sets for your flight: ${ctx.amountLabel} per passenger.`,
    ),
    h2('"It was weather, or a safety issue, or outside our control."'),
    p(
      "Ask the airline to state the specific cause, the category it relies " +
        "on, and the evidence for it. The category decides the claim, and a " +
        "general statement is not enough.",
    ),
    p(
      'Reply you can copy: "Your reply of [date] says the cause was ' +
        "[quote the reason]. Please state the specific cause, the category " +
        "you rely on under " +
        rules.ruleName +
        ', and the evidence for it, so I can understand the decision."',
    ),
    h2('"Your delay was under 3 hours."'),
    p(
      "Delay is measured at your final destination, on arrival, not at " +
        "departure. Check your arrival time against the schedule and send " +
        "your record of the actual arrival time.",
    ),
    p(
      'Reply you can copy: "Delay is measured on arrival at the final ' +
        "destination. I was scheduled to arrive at [scheduled arrival time] " +
        "and actually arrived at [actual arrival time]. Please review the " +
        'claim on the arrival time."',
    ),
    h2('"We already gave you care, a meal, a hotel, or a voucher."'),
    p(
      "Care and compensation are separate. A meal or a hotel does not " +
        "replace the compensation the rule sets, and a voucher is not the " +
        "same as money.",
    ),
    p(
      'Reply you can copy: "Care while I waited is separate from ' +
        "compensation. I am asking for payment in money of " +
        `${ctx.amountLabel} per passenger under ${rules.ruleName}. ` +
        "Please confirm whether you will pay it, or give your written " +
        'reasons with the evidence for them."',
    ),
    h2('"Here is a smaller amount, or a voucher, take it or leave it."'),
    p(
      "If the airline offers less than the rule sets, or a voucher instead " +
        "of money, say so in writing and restate the amount the rule sets. " +
        "Do not sign anything that says you accept an offer in full " +
        "settlement unless you mean to.",
    ),
  ];
  if (rules.region === "ca") {
    sections.push(
      h2("Canada: voucher conditions"),
      p(
        "Under the APPR, compensation must be paid in money unless the " +
          "alternative is worth more, its value is given in writing, it " +
          "never expires, and you confirm in writing that you choose it. " +
          "You do not have to accept a voucher.",
      ),
    );
  }
  if (rules.region === "eu" || rules.region === "uk") {
    sections.push(
      h2('"It was an extraordinary circumstance."'),
      p(
        "Ask which extraordinary circumstance the airline relies on, such " +
          "as severe weather or an air traffic control strike, and what " +
          "evidence shows it caused your flight's delay or cancellation. " +
          "Then use escalation letter 2 and the regulator complaint pack.",
      ),
    );
  }
  if (rules.region === "us") {
    sections.push(
      h2('USA: "We gave you a credit or voucher instead of a refund."'),
      p(
        "If your flight was cancelled or significantly changed and you " +
          "chose not to travel, tell the airline in writing that you do " +
          "not accept the rebooking, credit or voucher and want a refund " +
          "to your original payment method, within 7 business days if you " +
          "paid by card, or 20 calendar days if you paid another way.",
      ),
      h2('USA: "You volunteered to give up your seat."'),
      p(
        "Denied boarding compensation is for involuntary denied boarding " +
          "on an oversold flight. Send your note made at the time that " +
          "you checked in, arrived at the gate on time, and did not " +
          "volunteer, and ask for the written statement of your rights.",
      ),
    );
  }
  sections.push(
    h2("No reply at all"),
    p(
      `Check the reply time for your rule (${rules.airlineReplyWait}), ` +
        "send escalation letter 1, then escalation letter 2, then the " +
        "regulator complaint pack. Keep proof of every date.",
    ),
  );
  return makeDoc(
    "common-refusal-replies",
    "Common refusal replies",
    "07-common-refusal-replies",
    sections,
  );
}

function ruleSummary(ctx: PackContext): PackDocument {
  const { rules } = ctx;
  return makeDoc(
    "rule-summary",
    `One-page rule summary: ${rules.label}`,
    "08-rule-summary",
    [
      h1(`One-page rule summary: ${rules.label}`),
      p(
        `Your flight: ${flightLine(ctx)}. What happened: ${ctx.issueLabel}. ` +
          `Based on the information you entered, you may be eligible for ` +
          `${ctx.amountLabel} per passenger, with a deadline of ` +
          `${ctx.deadlineLabel} to submit.`,
      ),
      p(`Why this rule may apply: ${ctx.result.condition}`),
      bullets(rules.summaryLines),
      p(
        "Any amount shown is only what the rule may allow for the details " +
          "you entered. It is not a promise of that amount.",
      ),
    ],
  );
}

function replyReviewTemplates(ctx: PackContext): PackDocument {
  const { rules } = ctx;
  return makeDoc(
    "airline-reply-review-templates",
    "Premium: airline reply review templates",
    "09-airline-reply-review-templates",
    [
      h1("Premium: airline reply review templates"),
      p(
        "Use this worksheet on every reply the airline sends. It helps you " +
          "sort the reply and answer it with the right template. It is a " +
          "set of templates for using your pack, not a review of your " +
          "specific case and not legal advice.",
      ),
      h2("Step 1: record the reply"),
      checklist([
        "Date of the reply, and who sent it",
        "Airline reference number on the reply",
        "The airline's reason, quoted in its own words",
        "Any amount offered, and whether it is money, credit or a voucher",
        "Any date the airline gives you to respond by",
        "Whether the reply says it is a final response",
      ]),
      h2("Step 2: sort the reply"),
      bullets([
        "Refusal with a reason: answer with the matching template in common refusal replies, then escalation letter 2.",
        "Refusal with no specific cause or evidence: ask for the specific cause, the category relied on, and the evidence for it.",
        `Offer below ${ctx.amountLabel} per passenger: say so in writing and restate the amount the rule sets.`,
        "Voucher or credit instead of money: say in writing that you are asking for payment in money.",
        "Request for more information: send copies, in writing, and keep proof of the date. Check it does not push you past your deadline.",
        "No reply: check the reply time on your deadline sheet, then escalation letter 1.",
      ]),
      h2("Step 3: reply templates"),
      p(
        'Asking for evidence: "Your reply of [date] says [quote the ' +
          "reason]. Please state the specific cause, the category you rely " +
          `on under ${rules.ruleName}, and the evidence for it."`,
      ),
      p(
        'Answering a low offer: "Your offer of [amount offered] is less ' +
          `than the ${ctx.amountLabel} per passenger the rule sets for this ` +
          "flight. I am asking for the full amount in money. Please confirm " +
          'whether you will pay it, or confirm this is your final response."',
      ),
      p(
        'Answering a voucher offer: "I do not accept a voucher or credit ' +
          "instead of money for this claim. Please pay " +
          `${ctx.amountLabel} per passenger in money to ` +
          `${ctx.input.paymentMethod ?? "the original payment method"}, or ` +
          'give your written reasons with the evidence for them."',
      ),
      p(
        'Closing the loop: "Please confirm in writing whether this is ' +
          "your final response, so I can take the next step with " +
          `${rules.regulatorName} if needed."`,
      ),
    ],
  );
}

function regulatorFollowUp(ctx: PackContext): PackDocument {
  const { input, rules } = ctx;
  return makeDoc(
    "regulator-follow-up-letter",
    "Premium: second escalation and regulator follow-up",
    "10-regulator-follow-up-letter",
    [
      h1("Premium: second escalation and regulator follow-up"),
      p(
        "Use the first letter to chase the regulator if your complaint " +
          "has gone quiet, and the second letter to put the regulator's " +
          "response, or the lack of one, back to the airline. Fill in the " +
          "dates and reference numbers in square brackets.",
      ),
      h2("Letter A: follow up with the regulator"),
      ...senderBlock(ctx),
      p(`To: ${rules.regulatorName}`),
      p(
        `Subject: Follow-up on complaint about ${input.airline}, ` +
          `${flightLine(ctx)}, your reference [regulator reference number]`,
      ),
      p("Dear Sir or Madam,"),
      p(
        "I sent my complaint on [date of regulator complaint] about " +
          `${flightLine(ctx)}. The amount the rule sets for this flight is ` +
          `${ctx.amountLabel} per passenger under ${rules.ruleName}, and ` +
          `my deadline to submit the claim was ${ctx.deadlineLabel}.`,
      ),
      p(
        "Since then: [the airline has replied again on [date] saying " +
          '"[quote it]" / the airline has still not replied / I have not ' +
          "heard back on my complaint]. Please let me know the status of " +
          "my complaint and whether you need anything further from me.",
      ),
      p("Yours faithfully,"),
      p(input.passenger.fullName),
      h2("Letter B: second escalation to the airline"),
      ...senderBlock(ctx),
      p(`To: ${input.airline}, Customer Relations / Claims Department`),
      p(
        `Subject: Second escalation, ${flightLine(ctx)}, your reference ` +
          "[reference number]",
      ),
      p(`Dear ${input.airline} team,`),
      p(
        `I claimed on [date of claim letter], escalated on [dates of ` +
          `escalation letters], and complained to ${rules.regulatorName} ` +
          "on [date of regulator complaint]. [The regulator has responded " +
          'as follows: "[quote or summarize the response, with its date]". ' +
          "/ The complaint is still open.]",
      ),
      p(amountSentence(ctx)),
      p(
        "Please pay the amount above in money by [date you choose, for " +
          "example 14 days after this letter], or confirm in writing that " +
          "your position has not changed and this is your final response. " +
          "I will keep this correspondence with my regulator complaint.",
      ),
      p("Yours faithfully,"),
      p(input.passenger.fullName),
      p(rules.regulatorLimit),
    ],
  );
}

function prioritySupportNote(ctx: PackContext): PackDocument {
  return makeDoc(
    "priority-support-note",
    "Premium: priority support note",
    "11-priority-support-note",
    [
      h1("Premium: priority support note"),
      p(
        "Your Premium pack includes priority email support on using the " +
          "pack: which letter to send next, where a detail goes, and how " +
          "the deadline sheet and templates fit together.",
      ),
      bullets([
        "Email: support@reviewthengo.com",
        "Subject line: Premium Claim Pack, plus your order reference",
        "Include: your region and rule, your flight date, which document you are asking about, and the date of any airline reply",
        "Do not send: passport copies, payment card details, or your only original of any document",
      ]),
      p(
        "Priority support covers help using the pack and its templates. " +
          "It is not legal advice, it is not a filing service, and it is " +
          "not a review of your specific case beyond the templates and " +
          "pack-use support. ReviewThenGo does not file your claim for " +
          "you, and no amount is promised. The airline decides your claim.",
      ),
      p(
        `Your pack at a glance: ${ctx.rules.label}, ${flightLine(ctx)}, ` +
          `${ctx.amountLabel} per passenger, deadline ${ctx.deadlineLabel}.`,
      ),
    ],
  );
}

/** Build every document for the tier, in sending order. */
export function buildDocuments(ctx: PackContext): PackDocument[] {
  const documents = [
    claimLetter(ctx),
    escalationLetter1(ctx),
    escalationLetter2(ctx),
    regulatorComplaint(ctx),
    deadlineSheet(ctx),
    evidenceChecklist(ctx),
    commonRefusalReplies(ctx),
    ruleSummary(ctx),
  ];
  if (ctx.input.tier === "premium") {
    documents.push(
      replyReviewTemplates(ctx),
      regulatorFollowUp(ctx),
      prioritySupportNote(ctx),
    );
  }
  return documents;
}
