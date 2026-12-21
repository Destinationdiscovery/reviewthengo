// Airline claims directory for the Claim Pack.
//
// Official airline customer relations / compensation claim pages only,
// checked Dec 20, 2026 by fetching each airline's own domain (Delta and
// Jet2 could not be fetch-verified that day due to rate limits / fetch
// policy; their official pages below were corroborated by search results
// citing the airline domain and, for Jet2, the sister Jet2holidays page).
// Postal addresses are included only where an official airline page showed
// a customer relations / claims address. Links change: the pack tells the
// buyer to check the address bar is the airline's own site before typing
// anything, and never to pay a third party to file.

export const AIRLINE_DIRECTORY_CHECKED = "December 20, 2026";

export interface AirlineClaimRoute {
  name: string;
  /** IATA designator, also matched from the flight number prefix. */
  code: string;
  aliases: string[];
  /** Official claim / customer relations page on the airline's own domain. */
  url: string;
  /** What the page is, in plain words. */
  note: string;
  /** Customer relations postal address, only where officially shown. */
  postal?: string;
}

export const AIRLINE_CLAIM_ROUTES: AirlineClaimRoute[] = [
  // Canada and USA
  { name: "Air Canada", code: "AC", aliases: ["aircanada"], url: "https://www.aircanada.com/pa/en/aco/home/fly/flight-information/flight-disruptions.html", note: "Flight disruptions page: check eligibility and submit a claim for long delays, cancellations and denied boarding.", postal: "Air Canada - Customer Relations, P.O. Box 64239, RPO Thorncliffe, Calgary, AB, Canada T2K 6J7" },
  { name: "WestJet", code: "WS", aliases: ["west jet"], url: "https://www.westjet.com/en-ca/interruptions", note: "Flight interruptions and passenger rights hub: submit a claim for delayed or cancelled flights, and expense reimbursement." },
  { name: "Porter Airlines", code: "PD", aliases: ["porter"], url: "https://www.flyporter.com/en-ca/customer-service/help-contact/claims", note: "Compensation and reimbursement: check eligibility and submit a claim for delay compensation, expenses or a refund.", postal: "Customer Relations, Porter Airlines Inc., Billy Bishop Toronto City Airport, Toronto, Ontario, Canada M5V 1A1" },
  { name: "Air Transat", code: "TS", aliases: ["transat"], url: "https://www.airtransat.com/en-US/forms/claim-for-flight-delay", note: "Claim for flight disruption form." },
  { name: "American Airlines", code: "AA", aliases: ["american"], url: "https://www.aa.com/web/i18n/customer-service/contact-american/customer-relations.html?locale=en_FR", note: "Customer Relations form for past travel concerns and claims." },
  { name: "Delta Air Lines", code: "DL", aliases: ["delta"], url: "https://www.delta.com/us/en/need-help/overview", note: "Help Center: use the Comment and Complaint form for post-travel complaints and compensation claims." },
  { name: "United Airlines", code: "UA", aliases: ["united"], url: "https://www.united.com/en/US/customer-care", note: "United Customer Care form for a recent trip complaint or claim." },
  { name: "Southwest Airlines", code: "WN", aliases: ["southwest"], url: "https://support.southwest.com/helpcenter/request-reimbursement-or-voucher", note: "Request reimbursement or voucher for controllable cancellations, long delays and expenses.", postal: "Southwest Airlines, P.O. Box 36647-1CR, Dallas, Texas 75235, USA" },
  { name: "JetBlue", code: "B6", aliases: ["jet blue"], url: "https://www.jetblue.com/customer-assurance/customer-service-plan", note: "Customer Service Plan page with flight disruption compensation and Canada APPR / Europe EC261 claim links." },
  { name: "Alaska Airlines", code: "AS", aliases: ["alaska"], url: "https://www.alaskaair.com/feedback/general-comments", note: "Guest feedback and comments form; choose the complaint or refund category and upload documents.", postal: "Alaska Airlines Customer Care, P.O. Box 68900 - SEAGT, Seattle, WA 98168-0900, USA" },
  // UK and Ireland
  { name: "British Airways", code: "BA", aliases: ["british airways", "ba"], url: "https://www.britishairways.com/travel/feedbackclaims/public/en_gb/case?caseType=eu261-cancelled-compensation", note: "Feedback and Claims Portal for EU261 / UK261 compensation; start with your booking reference.", postal: "British Airways, Customer Relations (S506), PO Box 1126, Uxbridge, UB8 9XS, United Kingdom" },
  { name: "Virgin Atlantic", code: "VS", aliases: ["virgin"], url: "https://help.virginatlantic.com/content/dam/documents/Compensation_booklet_FEB2025.pdf", note: "Official compensation and assistance booklet; it directs you to Virgin Atlantic's online compensation claim form." },
  { name: "Ryanair", code: "FR", aliases: [], url: "https://help.ryanair.com/hc/en-ie/sections/12488602662545", note: "EU261 passenger rights help section, linking to the compensation and expenses forms." },
  { name: "easyJet", code: "U2", aliases: ["easy jet"], url: "https://www.easyjet.com/claim/en/eu261", note: "Compensation claims portal for delayed or cancelled flights and denied boarding." },
  { name: "Aer Lingus", code: "EI", aliases: [], url: "https://www.aerlingus.com/app/support/forms/flight-disruption-compensation-form", note: "Flight disruption compensation claim form for cancellations and delays over 3 hours on arrival." },
  { name: "Norwegian", code: "DY", aliases: ["norwegian air"], url: "https://www.norwegian.com/en/help-contact/claims/", note: "Claims hub: choose delay or cancellation, then submit and track your claim." },
  { name: "Wizz Air", code: "W6", aliases: ["wizz"], url: "https://www.wizzair.com/en-gb/information-and-services/compliments-and-complaints", note: "Compliments and complaints page leading to the claim form; sign-in may be required." },
  { name: "Jet2", code: "LS", aliases: ["jet 2"], url: "https://www.jet2holidays.com/eu261-customer-information", note: "EU261 customer information page linking to the Jet2 delays and disruptions claim form." },
  { name: "TUI Airways", code: "BY", aliases: ["tui", "thomson"], url: "https://www.tui.co.uk/destinations/contact-us/flight-delays", note: "Flight delay claim form for TUI flights." },
  { name: "Loganair", code: "LM", aliases: [], url: "https://www.loganair.co.uk/compensation/", note: "Flight compensation and baggage claims page with the online claim form." },
  // Europe
  { name: "Lufthansa", code: "LH", aliases: [], url: "https://www.lufthansa.com/de/en/fast-compensation", note: "Compensation page for flight delay and cancellation.", postal: "Lufthansa Customer Relations, 1400 RXR Plaza, West Tower, Uniondale, NY 11556, USA (North America mail)" },
  { name: "Air France", code: "AF", aliases: [], url: "https://wwws.airfrance.fr/en/information/legal/reclamation", note: "Claims hub: submit a claim or track an existing claim for an Air France flight." },
  { name: "KLM", code: "KL", aliases: ["klm royal dutch"], url: "https://rwanda.klm.com/information/refund-compensation/compensation", note: "Compensation and reimbursement for cancelled, delayed or rebooked flights, with the request compensation link.", postal: "Air France - KLM, PO Box 105, New York, NY 10018-9998, USA" },
  { name: "Iberia", code: "IB", aliases: [], url: "https://www.iberia.com/es/claims-receipts/", note: "Claims and receipts hub with cancelled-flight and delayed-flight forms." },
  { name: "TAP Air Portugal", code: "TP", aliases: ["tap", "tap portugal"], url: "https://www.flytap.com/en-fr/help/delays-cancellations", note: "Delays and cancellations page linking to the complaints form for compensation." },
  { name: "SWISS", code: "LX", aliases: ["swiss international", "swiss air"], url: "https://www.swiss.com/us/en/customer-support/feedback", note: "Customer support feedback: flight disruption compensation and expense reimbursement." },
  { name: "Austrian Airlines", code: "OS", aliases: ["austrian"], url: "https://www.austrian.com/xx/en/footer-pages/help-and-contact/application-for-compensation-in-the-event-of-flight-irregularities.html", note: "Direct compensation application form for delays, cancellations, missed connections and denied boarding." },
  { name: "Brussels Airlines", code: "SN", aliases: ["brussels"], url: "https://www.brusselsairlines.com/gb/en/contact/feedback", note: "Feedback hub: choose delay, cancellation or denied boarding to reach the right form." },
  { name: "SAS Scandinavian Airlines", code: "SK", aliases: ["sas", "scandinavian"], url: "https://www.flysas.com/en/support-information/claims", note: "Claims selector for EU261 compensation and flight disruption expenses." },
  { name: "Finnair", code: "AY", aliases: [], url: "https://www.finnair.com/ca-en/customer-care-and-contact-information/contact-and-request-forms/feedback-and-compensation", note: "Feedback and compensation form for flight disruption claims." },
  // Wider network
  { name: "Aeromexico", code: "AM", aliases: ["aero mexico"], url: "https://aeromexico.com/en-us/contact-us", note: "Official contact hub; use the Customer Service section for a compensation claim or complaint." },
  { name: "Turkish Airlines", code: "TK", aliases: ["turkish"], url: "https://feedback.turkishairlines.com/en/feedback-form", note: "Feedback and complaints form, with tracking for previous feedback." },
  { name: "Emirates", code: "EK", aliases: [], url: "https://www.emirates.com/english/help/forms/complaint/", note: "Feedback and complaints form for a flight already taken.", postal: "Customer Affairs Department, Emirates, P.O. Box 686, Dubai, United Arab Emirates" },
  { name: "Qatar Airways", code: "QR", aliases: ["qatar"], url: "https://www.qatarairways.com/en/help.html#feedback", note: "Help page: use Feedback and Concerns for a claim or complaint.", postal: "Qatar Airways Customer Care, P.O. Box 22550, Doha, Qatar" },
  { name: "Etihad Airways", code: "EY", aliases: ["etihad"], url: "https://www.etihad.com/en-bh/help/share-feedback", note: "Complaints and feedback hub: raise a complaint and check its status.", postal: "Attn. Manager Guest Relations, Etihad Airways, PO Box 35566, Khalifa City, Abu Dhabi, United Arab Emirates" },
  { name: "LOT Polish Airlines", code: "LO", aliases: ["lot", "lot polish"], url: "https://www.lot.com/gb/en/help-center/contact/forms/form-claim-after-departure", note: "Claim after departure form; attachments allowed." },
  { name: "Air Europa", code: "UX", aliases: [], url: "https://customerservice.aireuropa.com/complaints/ot/en/complaints-compliments", note: "Claims and compliments portal: make a claim and check its status." },
  { name: "Vueling", code: "VY", aliases: [], url: "https://www.vueling.com/en/customer-services/assistants/compensation", note: "Compensation assistant for overbooking, delay or cancellation." },
  { name: "Eurowings", code: "EW", aliases: [], url: "https://www.eurowings.com/en/4u/online-service-for-the-right-to-compensation.html", note: "Claim tool to request compensation under EU Regulation 261/2004.", postal: "Eurowings Customer Relations, Waldstraße 249, 51147 Cologne, Germany" },
  { name: "Icelandair", code: "FI", aliases: [], url: "https://www.icelandair.com/support/flight-disruptions/", note: "Compensation and claims page with the claim submission form." },
  { name: "Aegean Airlines", code: "A3", aliases: ["aegean"], url: "https://en.aegeanair.com/contact/", note: "Contact center: use Help and Feedback / the contact form for a compensation claim." },
];

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/**
 * Match the airline the buyer entered, by name, alias, IATA code typed as
 * the airline, or the flight number prefix (AM4 matches Aeromexico).
 * Returns null when nothing matches; the pack then gives generic
 * instructions plus the full directory.
 */
export function matchAirlineClaimRoute(
  airline: string,
  flightNumber: string,
): AirlineClaimRoute | null {
  const entered = normalize(airline);
  const enteredCompact = entered.replace(/ /g, "");
  const flightPrefix = flightNumber
    .trim()
    .toUpperCase()
    .match(/^[A-Z0-9]{2}/)?.[0];

  for (const route of AIRLINE_CLAIM_ROUTES) {
    const names = [route.name, ...route.aliases].map(normalize);
    if (
      names.some(
        (name) =>
          name === entered ||
          name.replace(/ /g, "") === enteredCompact ||
          (name.length >= 4 && entered.includes(name)),
      )
    ) {
      return route;
    }
    if (enteredCompact === route.code.toLowerCase()) return route;
  }
  if (flightPrefix) {
    const byCode = AIRLINE_CLAIM_ROUTES.find(
      (route) => route.code === flightPrefix,
    );
    if (byCode) return byCode;
  }
  return null;
}
