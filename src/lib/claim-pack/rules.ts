// Region facts for the Claim Pack, copied from the free guide
// (src/routes/free-guide.tsx, rules checked Dec 9, 2026) and the checker
// (src/lib/checker.ts). Do not add amounts, deadlines or regulator details
// here without re-verifying them against the official source first.

import type { ClaimPackRegion } from "./types";

export interface RegionRules {
  region: ClaimPackRegion;
  /** Short label, for example "Canada, APPR". */
  label: string;
  ruleName: string;
  /** Who the regulator complaint pack is addressed to. */
  regulatorName: string;
  regulatorShort: string;
  /** Where and how to file with the regulator, from the free guide. */
  regulatorFiling: string[];
  /** How long to give the airline before escalating, from the free guide. */
  airlineReplyWait: string;
  /** One-page rule summary lines: amounts, deadline, where to file. */
  summaryLines: string[];
  /** Honest limit of the regulator route, from the free guide. */
  regulatorLimit: string;
}

export const REGION_RULES: Record<ClaimPackRegion, RegionRules> = {
  eu: {
    region: "eu",
    label: "Europe, EU261",
    ruleName: "EU Regulation 261/2004 (EU261)",
    regulatorName:
      "the national enforcement body (NEB) of the country the flight departed from",
    regulatorShort: "national enforcement body (NEB)",
    regulatorFiling: [
      "Complain to the operating airline first, in writing.",
      "If you have had no reply within 2 months, or you are not satisfied with the reply, complain to the national enforcement body (NEB) of the country the flight departed from. For a flight from outside the EU to the EU on an EU carrier, complain to the NEB of the country of arrival.",
      "Find the right body on the European Commission list of National Enforcement Bodies: https://transport.ec.europa.eu/transport-themes/passenger-rights/air_en",
      "Check the body's own website before you send anything, and use its own complaint form if it has one.",
    ],
    airlineReplyWait:
      "2 months from the date you sent your claim to the airline, if it has not replied",
    summaryLines: [
      "Rule: EU Regulation 261/2004 (EU261). It covers flights departing from the EU, and flights to the EU on an EU airline.",
      "Amounts: EUR 250 up to 1,500 km; EUR 400 for intra-EU over 1,500 km (including over 3,500 km wholly inside the EU) and other flights 1,500 to 3,500 km; EUR 600 for other flights over 3,500 km.",
      "On a flight over 3,500 km where you arrived 3 to 4 hours late, the amount may be EUR 300, not EUR 600.",
      "Deadline: there is no single EU wide deadline. The time limit is set by the national law of the country, often 2 to 6 years from your flight date. Do not guess it, check the limit for the country you claim in.",
      "Cancellation: no compensation if told at least 14 days before, or rerouted inside the exception times: 7 to 14 days notice, depart no more than 2 hours early and arrive under 4 hours late; under 7 days, depart no more than 1 hour early and arrive under 2 hours late.",
      "Deadline note: no EU-wide deadline now, national court limits apply. A 9 month compensation request rule applies from October 23, 2027.",
      "Where to file: the operating airline first, in writing. Then the national enforcement body (NEB) of the country the flight departed from, or of arrival for a flight from outside the EU to the EU on an EU carrier.",
    ],
    regulatorLimit:
      "Check the national enforcement body's own website for what it can and cannot do before you send your complaint.",
  },
  uk: {
    region: "uk",
    label: "United Kingdom, UK261",
    ruleName: "UK Regulation 261/2004 as retained in UK law (UK261)",
    regulatorName:
      "the Civil Aviation Authority (CAA) Passenger Advice and Complaints Team (PACT), or the airline's approved Alternative Dispute Resolution (ADR) scheme where it has one",
    regulatorShort:
      "CAA Passenger Advice and Complaints Team (PACT) or ADR scheme",
    regulatorFiling: [
      "Complain to the operating airline first, in writing.",
      "Escalate when the airline gives a final response you disagree with, or when 8 weeks have passed with no reply.",
      "If the airline is a member of an approved Alternative Dispute Resolution (ADR) scheme (AviationADR or CEDR), use that scheme within 12 months of the airline's final response. AviationADR: https://www.aviationadr.org.uk/ CEDR, the Centre for Effective Dispute Resolution: https://www.cedr.com/consumer/aviation/",
      "If the airline has no ADR provider, use the Civil Aviation Authority (CAA) Passenger Advice and Complaints Team (PACT) through the CAA PACT form: https://www.caa.co.uk/air-passengers/travel-problems-and-rights/travel-complaints/how-the-caa-can-help/",
      "Check the CAA website for which route applies to your airline.",
    ],
    airlineReplyWait:
      "8 weeks from the date you sent your claim to the airline, if it has not replied, or sooner if it gives a final response you disagree with",
    summaryLines: [
      "Rule: UK Regulation 261/2004 as retained in UK law (UK261). It covers flights departing from the UK, and flights arriving in the UK on a UK or EU airline.",
      "Amounts: GBP 220, GBP 350 or GBP 520 by flight distance: up to 1,500 km, 1,500 to 3,500 km, over 3,500 km.",
      "On a flight over 3,500 km where you arrived 3 to 4 hours late, the amount may be GBP 260, not GBP 520.",
      "Deadline: UK261 itself sets no fixed deadline for writing to the airline, so file as soon as possible. The court time limit is 6 years from the incident in England, Wales and Northern Ireland, and 5 years in Scotland. The court limit is not your filing deadline.",
      "Cancellation: no compensation if told at least 14 days before, or rerouted inside the exception times: 7 to 14 days notice, depart no more than 2 hours early and arrive under 4 hours late; under 7 days, depart no more than 1 hour early and arrive under 2 hours late. UK261 amounts are distance only, no intra-UK middle band.",
      "Where to file: the operating airline first, in writing. Then its approved ADR scheme where it has one, within 12 months of the airline's final response, or the CAA Passenger Advice and Complaints Team (PACT).",
    ],
    regulatorLimit:
      "PACT gives an opinion, it cannot order the airline to pay.",
  },
  ca: {
    region: "ca",
    label: "Canada, APPR",
    ruleName: "Canada Air Passenger Protection Regulations (APPR)",
    regulatorName: "the Canadian Transportation Agency (CTA)",
    regulatorShort: "Canadian Transportation Agency (CTA)",
    regulatorFiling: [
      "Claim with the airline that operated your flight first, in writing, within 1 year of your flight date.",
      "The airline must pay or give you a written explanation within 30 days of receiving your written request.",
      "If 30 days pass with no payment and no explanation, you can complain to the Canadian Transportation Agency (CTA) on the CTA complaint form: https://forms-formulaires.cta-otc.gc.ca/en/air-travel-complaint",
      "CTA help line: 1-888-222-2592, Monday to Friday, 8:00 a.m. to 8:00 p.m. Eastern Time.",
    ],
    airlineReplyWait:
      "30 days from the date the airline received your written request, by which it must pay or give you a written explanation",
    summaryLines: [
      "Rule: Canada Air Passenger Protection Regulations (APPR). It covers flights to, from and within Canada, including connecting flights.",
      "Amounts for delay or cancellation: CAD 400, CAD 700 or CAD 1,000 on a large airline, CAD 125, CAD 250 or CAD 500 on a small airline, for arrival delays of 3, 6 and 9 hours.",
      "Amounts for denied boarding: CAD 900, CAD 1,800 or CAD 2,400.",
      "Compensation only when within the airline's control and not required for safety, you were informed 14 days or less before departure, and you arrived 3 hours or more late. Safety-required and outside-control cases, including weather making safe operation impossible, get rebooking, care, or refund rights but no inconvenience compensation. A qualifying refund instead of rebooking pays a flat CAD 400 large / CAD 125 small minimum.",
      "Deadline: claim in writing within 1 year of your flight date. The airline must pay or give you a written explanation within 30 days of receiving your written request.",
      "Vouchers: compensation must be paid in money unless the alternative is worth more, its value is given in writing, it never expires, and you confirm in writing that you choose it. You do not have to accept a voucher.",
      "Where to file: the airline that operated your flight first, in writing. Then the Canadian Transportation Agency (CTA) if 30 days pass with no payment and no explanation.",
    ],
    regulatorLimit:
      "Complain to the airline first and give it the 30 days the rule sets before you go to the CTA, unless your deadline is close.",
  },
  us: {
    region: "us",
    label: "USA, US DOT",
    ruleName: "US Department of Transportation (DOT) rules",
    regulatorName:
      "the US Department of Transportation (DOT), Office of Aviation Consumer Protection",
    regulatorShort: "US Department of Transportation (DOT)",
    regulatorFiling: [
      "Complain to the operating airline first, in writing.",
      "Then file a complaint with the US Department of Transportation, Office of Aviation Consumer Protection, through its online system, the Aviation Complaint, Enforcement, and Reporting System (ACERS), at https://airconsumer.dot.gov/consumer/s/ or by mail to 1200 New Jersey Avenue, SE, Washington, DC 20590.",
      "The airline must acknowledge your complaint within 30 days and send a written response within 60 days.",
    ],
    airlineReplyWait:
      "the refund timing in the rule summary below, and for a DOT complaint, acknowledgement within 30 days and a written response within 60 days",
    summaryLines: [
      "Rule: US Department of Transportation (DOT) rules. They work differently from the other three rules: there is no fixed payment for a delay alone.",
      "Delays: the USA has no fixed cash payment for a delay alone. You may be eligible for a refund only if the flight was cancelled or significantly changed and you chose not to travel.",
      "Refunds: if your flight was cancelled or significantly changed and you did not accept a rebooking, credit or voucher, the airline must refund the price of the unused part of your ticket to your original payment method: within 7 business days if you paid by card, within 20 calendar days if you paid another way.",
      "Denied boarding: substitute arrival 1 hour or less late pays nothing. Domestic over 1 to under 2 hours, or international over 1 to under 4 hours: 200% of one way fare up to USD 1,075. Domestic 2 hours or more, or international 4 hours or more, or no qualifying alternate: 400% up to USD 2,150. The airline must pay it at the airport on the same day, or within 24 hours if substitute transport leaves before payment can be made.",
      "Where to file: the operating airline first, in writing. Then the US Department of Transportation (DOT) through ACERS at https://airconsumer.dot.gov/consumer/s/",
    ],
    regulatorLimit:
      "A DOT complaint creates a regulatory record and requires the airline to respond to you, it does not by itself order the airline to pay you.",
  },
};
