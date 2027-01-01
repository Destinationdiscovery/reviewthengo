import AirlineCompensationPage, { type AirlinePageConfig } from "@/components/site/AirlineCompensationPage";
import { createFileRoute } from "@tanstack/react-router";
import { PAGE_DATES } from "@/lib/page-dates";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "Air France Flight Compensation: How To Claim | ReviewThenGo";
const DESCRIPTION = "Air France delayed or cancelled your flight? Europe and UK compensation amounts, filing steps and deadlines. Check your flight free.";

const CONFIG: AirlinePageConfig = {
  name: "Air France",
  slug: "air-france-flight-compensation",
  eyebrow: "Air France compensation",
  h1: "Air France Delayed Or Cancelled Your Flight?",
  lede: "Air France flights from Europe can carry fixed compensation of \u20ac250, \u20ac400 or \u20ac600 per passenger, and UK departures can carry \u00a3220, \u00a3350 or \u00a3520. Here is when the money may be owed and how to claim it yourself, including missed connections.",
  primaryRegion: "eu",
  claimUrl: "https://wwws.airfrance.fr/en/information/legal/reclamation",
  claimLabel: "claims hub",
  claimNote: "Submit a new claim or track an existing one from the claims hub, and keep the claim reference for follow-up.",
  scopeNote: "Air France is a French airline, so Europe rules cover flights departing Europe and flights arriving in Europe on Air France. UK rules cover flights departing the UK. On a connecting booking through Paris, arrival delay is measured at your final destination.",
  deadlineNote: "There is no single Europe-wide filing deadline. National law in the country where you claim sets the time limit, often measured in years. For a UK departure, file with Air France first as soon as possible; the court limit is 6 years in England, Wales and Northern Ireland and 5 years in Scotland, which is not a reason to delay filing.",
  faq: [
  {
    "q": "How much compensation does Air France pay for a delayed flight?",
    "a": "For a qualifying arrival delay of 3 hours or more, the fixed amount is \u20ac250, \u20ac400 or \u20ac600 for a Europe departure, or \u00a3220, \u00a3350 or \u00a3520 for a UK departure, by flight distance and per passenger. Extraordinary circumstances can remove it, and rerouting on a flight over 3,500 km can halve the top amount."
  },
  {
    "q": "Air France cancelled my flight. Do I get compensation or a refund?",
    "a": "Both can be in play, and they are different things. After a cancellation you choose rerouting or a refund of the unused ticket. Fixed compensation is separate and generally applies where you were told less than 14 days before departure and no extraordinary circumstance or protected rerouting removes it. Read refund vs compensation before you accept a voucher."
  },
  {
    "q": "How do I file a Air France compensation claim?",
    "a": "Check the flight first, then submit through the official Air France claim route linked on this page with your booking reference, flight details and actual arrival time. Claim for every passenger, screenshot the submission and save the reference number."
  },
  {
    "q": "Air France offered me a voucher instead of money. Do I have to accept?",
    "a": "No. Fixed compensation is a money amount. A voucher may be a refund substitute or a goodwill offer, so check what it is for, its value and expiry before accepting. Do not accept a voucher as compensation without seeing the money amount it replaces."
  },
  {
    "q": "Can I claim expenses as well as Air France compensation?",
    "a": "Yes, they are separate. Meals, a hotel and airport transfers you paid for during a qualifying wait are care expenses claimed with itemized receipts. Fixed compensation is the set amount for the delay, cancellation or denied boarding itself."
  }
],
};

export const Route = createFileRoute("/air-france-flight-compensation")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/air-france-flight-compensation",
      modified: PAGE_DATES["/air-france-flight-compensation"],
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Air France compensation", path: "/air-france-flight-compensation" },
      ],
      faq: CONFIG.faq,
    }),
  component: AirFranceFlightCompensation,
});

function AirFranceFlightCompensation() {
  return <AirlineCompensationPage c={CONFIG} />;
}
