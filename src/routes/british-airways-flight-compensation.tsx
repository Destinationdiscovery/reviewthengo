import AirlineCompensationPage, { type AirlinePageConfig } from "@/components/site/AirlineCompensationPage";
import { PAGE_DATES } from "@/lib/page-dates";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "British Airways Flight Compensation | ReviewThenGo";
const DESCRIPTION = "British Airways delayed or cancelled your flight? UK and Europe compensation amounts, filing steps and deadlines. Check free.";

const CONFIG: AirlinePageConfig = {
  name: "British Airways",
  slug: "british-airways-flight-compensation",
  eyebrow: "British Airways compensation",
  h1: "British Airways Delayed Or Cancelled Your Flight?",
  lede: "British Airways flights from the UK can carry fixed compensation of \u00a3220, \u00a3350 or \u00a3520 per passenger, and Europe departures can carry \u20ac250, \u20ac400 or \u20ac600. Here is when the money may be owed and how to claim it yourself.",
  primaryRegion: "uk",
  claimUrl: "https://www.britishairways.com/travel/feedbackclaims/public/en_gb/case?caseType=eu261-cancelled-compensation",
  claimLabel: "Feedback and Claims portal",
  claimNote: "Start with your booking reference in the portal and choose the compensation case type that matches a cancellation, delay or denied boarding.",
  scopeNote: "British Airways is a UK airline, so UK rules cover flights departing the UK and flights arriving in the UK on British Airways. Europe rules cover flights departing Europe. Long-haul flights over 3,500 km sit in the top band, subject to the rerouting reduction where you arrive 3 to under 4 hours late.",
  deadlineNote: "For a UK departure, file with British Airways first as soon as possible. If the final response does not settle it, or 8 weeks pass without a reply, use the approved dispute route named in the free guide. The court limit is 6 years in England, Wales and Northern Ireland and 5 years in Scotland. For a Europe departure, national law in the claim country sets the deadline.",
  faq: [
  {
    "q": "How much compensation does British Airways pay for a delayed flight?",
    "a": "For a qualifying arrival delay of 3 hours or more, the fixed amount is \u20ac250, \u20ac400 or \u20ac600 for a Europe departure, or \u00a3220, \u00a3350 or \u00a3520 for a UK departure, by flight distance and per passenger. Extraordinary circumstances can remove it, and rerouting on a flight over 3,500 km can halve the top amount."
  },
  {
    "q": "British Airways cancelled my flight. Do I get compensation or a refund?",
    "a": "Both can be in play, and they are different things. After a cancellation you choose rerouting or a refund of the unused ticket. Fixed compensation is separate and generally applies where you were told less than 14 days before departure and no extraordinary circumstance or protected rerouting removes it. Read refund vs compensation before you accept a voucher."
  },
  {
    "q": "How do I file a British Airways compensation claim?",
    "a": "Check the flight first, then submit through the official British Airways claim route linked on this page with your booking reference, flight details and actual arrival time. Claim for every passenger, screenshot the submission and save the reference number."
  },
  {
    "q": "British Airways offered me a voucher instead of money. Do I have to accept?",
    "a": "No. Fixed compensation is a money amount. A voucher may be a refund substitute or a goodwill offer, so check what it is for, its value and expiry before accepting. Do not accept a voucher as compensation without seeing the money amount it replaces."
  },
  {
    "q": "Can I claim expenses as well as British Airways compensation?",
    "a": "Yes, they are separate. Meals, a hotel and airport transfers you paid for during a qualifying wait are care expenses claimed with itemized receipts. Fixed compensation is the set amount for the delay, cancellation or denied boarding itself."
  }
],
};

export const Route = createFileRoute("/british-airways-flight-compensation")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/british-airways-flight-compensation",
      modified: PAGE_DATES["/british-airways-flight-compensation"],
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "British Airways compensation", path: "/british-airways-flight-compensation" },
      ],
      faq: CONFIG.faq,
    }),
  component: BritishAirwaysFlightCompensation,
});

function BritishAirwaysFlightCompensation() {
  return <AirlineCompensationPage c={CONFIG} />;
}
