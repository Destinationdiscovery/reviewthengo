import AirlineCompensationPage, { type AirlinePageConfig } from "@/components/site/AirlineCompensationPage";
import { createFileRoute } from "@tanstack/react-router";
import { PAGE_DATES } from "@/lib/page-dates";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "Ryanair Flight Compensation: How To Claim | ReviewThenGo";
const DESCRIPTION = "Ryanair delayed or cancelled your flight? Europe and UK compensation amounts, filing steps and deadlines. Check your flight free.";

const CONFIG: AirlinePageConfig = {
  name: "Ryanair",
  slug: "ryanair-flight-compensation",
  eyebrow: "Ryanair compensation",
  h1: "Ryanair Delayed Or Cancelled Your Flight?",
  lede: "Ryanair flights from Europe can carry fixed compensation of \u20ac250, \u20ac400 or \u20ac600 per passenger, and UK departures can carry \u00a3220, \u00a3350 or \u00a3520. Here is when the money may be owed and how to claim it yourself.",
  primaryRegion: "eu",
  claimUrl: "https://help.ryanair.com/hc/en-ie/sections/12488602662545",
  claimLabel: "passenger rights help section",
  claimNote: "Use the compensation or expenses form linked from that help section for the passenger named on the booking, and keep the case reference Ryanair returns.",
  scopeNote: "Ryanair is an Irish airline, so Europe rules cover flights departing Europe and flights arriving in Europe on Ryanair. UK rules cover flights departing the UK, including Ryanair UK services, and arrivals into the UK on a UK or Europe airline. Use the departure country to pick the right checker path.",
  deadlineNote: "There is no single Europe-wide filing deadline. The time limit is set by national law in the country where you claim, often measured in years, so check that limit instead of assuming one date fits every Ryanair flight. For a UK departure, file with Ryanair first as soon as possible; the court limit is 6 years in England, Wales and Northern Ireland and 5 years in Scotland, and that court limit is not a reason to wait.",
  faq: [
  {
    "q": "How much compensation does Ryanair pay for a delayed flight?",
    "a": "For a qualifying arrival delay of 3 hours or more, the fixed amount is \u20ac250, \u20ac400 or \u20ac600 for a Europe departure, or \u00a3220, \u00a3350 or \u00a3520 for a UK departure, by flight distance and per passenger. Extraordinary circumstances can remove it, and rerouting on a flight over 3,500 km can halve the top amount."
  },
  {
    "q": "Ryanair cancelled my flight. Do I get compensation or a refund?",
    "a": "Both can be in play, and they are different things. After a cancellation you choose rerouting or a refund of the unused ticket. Fixed compensation is separate and generally applies where you were told less than 14 days before departure and no extraordinary circumstance or protected rerouting removes it. Read refund vs compensation before you accept a voucher."
  },
  {
    "q": "How do I file a Ryanair compensation claim?",
    "a": "Check the flight first, then submit through the official Ryanair claim route linked on this page with your booking reference, flight details and actual arrival time. Claim for every passenger, screenshot the submission and save the reference number."
  },
  {
    "q": "Ryanair offered me a voucher instead of money. Do I have to accept?",
    "a": "No. Fixed compensation is a money amount. A voucher may be a refund substitute or a goodwill offer, so check what it is for, its value and expiry before accepting. Do not accept a voucher as compensation without seeing the money amount it replaces."
  },
  {
    "q": "Can I claim expenses as well as Ryanair compensation?",
    "a": "Yes, they are separate. Meals, a hotel and airport transfers you paid for during a qualifying wait are care expenses claimed with itemized receipts. Fixed compensation is the set amount for the delay, cancellation or denied boarding itself."
  }
],
};

export const Route = createFileRoute("/ryanair-flight-compensation")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/ryanair-flight-compensation",
      modified: PAGE_DATES["/ryanair-flight-compensation"],
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Ryanair compensation", path: "/ryanair-flight-compensation" },
      ],
      faq: CONFIG.faq,
    }),
  component: RyanairFlightCompensation,
});

function RyanairFlightCompensation() {
  return <AirlineCompensationPage c={CONFIG} />;
}
