import AirlineCompensationPage, { type AirlinePageConfig } from "@/components/site/AirlineCompensationPage";
import { createFileRoute } from "@tanstack/react-router";
import { PAGE_DATES } from "@/lib/page-dates";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "Lufthansa Flight Compensation: How To Claim | ReviewThenGo";
const DESCRIPTION = "Lufthansa delayed or cancelled your flight? Europe and UK compensation amounts, filing steps and deadlines. Check your flight free.";

const CONFIG: AirlinePageConfig = {
  name: "Lufthansa",
  slug: "lufthansa-flight-compensation",
  eyebrow: "Lufthansa compensation",
  h1: "Lufthansa Delayed Or Cancelled Your Flight?",
  lede: "Lufthansa flights from Europe can carry fixed compensation of \u20ac250, \u20ac400 or \u20ac600 per passenger, and UK departures can carry \u00a3220, \u00a3350 or \u00a3520. Here is when the money may be owed and how to claim it yourself, including missed connections.",
  primaryRegion: "eu",
  claimUrl: "https://www.lufthansa.com/de/en/fast-compensation",
  claimLabel: "compensation page",
  claimNote: "Use the compensation route for delay or cancellation and attach the booking confirmation for every passenger claiming.",
  scopeNote: "Lufthansa is a German airline, so Europe rules cover flights departing Europe and flights arriving in Europe on Lufthansa. UK rules cover flights departing the UK. On a connecting booking, arrival delay is measured at your final destination, not at the hub where you missed the connection.",
  deadlineNote: "There is no single Europe-wide filing deadline. National law in the country where you claim sets the time limit, often measured in years, so do not assume a German deadline covers every Lufthansa departure. For a UK departure, file first as soon as possible; the court limit is 6 years in England, Wales and Northern Ireland and 5 years in Scotland.",
  faq: [
  {
    "q": "How much compensation does Lufthansa pay for a delayed flight?",
    "a": "For a qualifying arrival delay of 3 hours or more, the fixed amount is \u20ac250, \u20ac400 or \u20ac600 for a Europe departure, or \u00a3220, \u00a3350 or \u00a3520 for a UK departure, by flight distance and per passenger. Extraordinary circumstances can remove it, and rerouting on a flight over 3,500 km can halve the top amount."
  },
  {
    "q": "Lufthansa cancelled my flight. Do I get compensation or a refund?",
    "a": "Both can be in play, and they are different things. After a cancellation you choose rerouting or a refund of the unused ticket. Fixed compensation is separate and generally applies where you were told less than 14 days before departure and no extraordinary circumstance or protected rerouting removes it. Read refund vs compensation before you accept a voucher."
  },
  {
    "q": "How do I file a Lufthansa compensation claim?",
    "a": "Check the flight first, then submit through the official Lufthansa claim route linked on this page with your booking reference, flight details and actual arrival time. Claim for every passenger, screenshot the submission and save the reference number."
  },
  {
    "q": "Lufthansa offered me a voucher instead of money. Do I have to accept?",
    "a": "No. Fixed compensation is a money amount. A voucher may be a refund substitute or a goodwill offer, so check what it is for, its value and expiry before accepting. Do not accept a voucher as compensation without seeing the money amount it replaces."
  },
  {
    "q": "Can I claim expenses as well as Lufthansa compensation?",
    "a": "Yes, they are separate. Meals, a hotel and airport transfers you paid for during a qualifying wait are care expenses claimed with itemized receipts. Fixed compensation is the set amount for the delay, cancellation or denied boarding itself."
  }
],
};

export const Route = createFileRoute("/lufthansa-flight-compensation")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/lufthansa-flight-compensation",
      modified: PAGE_DATES["/lufthansa-flight-compensation"],
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Lufthansa compensation", path: "/lufthansa-flight-compensation" },
      ],
      faq: CONFIG.faq,
    }),
  component: LufthansaFlightCompensation,
});

function LufthansaFlightCompensation() {
  return <AirlineCompensationPage c={CONFIG} />;
}
