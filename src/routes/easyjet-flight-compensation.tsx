import AirlineCompensationPage, { type AirlinePageConfig } from "@/components/site/AirlineCompensationPage";
import { createFileRoute } from "@tanstack/react-router";
import { PAGE_DATES } from "@/lib/page-dates";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "easyJet Flight Compensation: How To Claim | ReviewThenGo";
const DESCRIPTION = "easyJet delayed or cancelled your flight? UK and Europe compensation amounts, filing steps and deadlines. Check your flight free.";

const CONFIG: AirlinePageConfig = {
  name: "easyJet",
  slug: "easyjet-flight-compensation",
  eyebrow: "easyJet compensation",
  h1: "EasyJet Delayed Or Cancelled Your Flight?",
  lede: "easyJet flights from the UK can carry fixed compensation of \u00a3220, \u00a3350 or \u00a3520 per passenger, and Europe departures can carry \u20ac250, \u20ac400 or \u20ac600. Here is when the money may be owed and how to claim it yourself.",
  primaryRegion: "uk",
  claimUrl: "https://www.easyjet.com/claim/en/eu261",
  claimLabel: "compensation claims portal",
  claimNote: "The portal is for delayed or cancelled flights and denied boarding. Enter the booking details exactly as they appear on your confirmation.",
  scopeNote: "easyJet is a UK airline, so UK rules cover flights departing the UK and flights arriving in the UK on easyJet. Europe rules cover flights departing Europe on any airline. The same easyJet route can fall under different amounts depending on which direction you flew, so check the departure country first.",
  deadlineNote: "For a UK departure, file with easyJet first as soon as possible. If easyJet gives a final response you disagree with, or 8 weeks pass without a reply, the approved dispute route in the free guide is next. The court limit is 6 years in England, Wales and Northern Ireland and 5 years in Scotland. For a Europe departure, the deadline is set by national law in the claim country.",
  faq: [
  {
    "q": "How much compensation does easyJet pay for a delayed flight?",
    "a": "For a qualifying arrival delay of 3 hours or more, the fixed amount is \u20ac250, \u20ac400 or \u20ac600 for a Europe departure, or \u00a3220, \u00a3350 or \u00a3520 for a UK departure, by flight distance and per passenger. Extraordinary circumstances can remove it, and rerouting on a flight over 3,500 km can halve the top amount."
  },
  {
    "q": "easyJet cancelled my flight. Do I get compensation or a refund?",
    "a": "Both can be in play, and they are different things. After a cancellation you choose rerouting or a refund of the unused ticket. Fixed compensation is separate and generally applies where you were told less than 14 days before departure and no extraordinary circumstance or protected rerouting removes it. Read refund vs compensation before you accept a voucher."
  },
  {
    "q": "How do I file a easyJet compensation claim?",
    "a": "Check the flight first, then submit through the official easyJet claim route linked on this page with your booking reference, flight details and actual arrival time. Claim for every passenger, screenshot the submission and save the reference number."
  },
  {
    "q": "easyJet offered me a voucher instead of money. Do I have to accept?",
    "a": "No. Fixed compensation is a money amount. A voucher may be a refund substitute or a goodwill offer, so check what it is for, its value and expiry before accepting. Do not accept a voucher as compensation without seeing the money amount it replaces."
  },
  {
    "q": "Can I claim expenses as well as easyJet compensation?",
    "a": "Yes, they are separate. Meals, a hotel and airport transfers you paid for during a qualifying wait are care expenses claimed with itemized receipts. Fixed compensation is the set amount for the delay, cancellation or denied boarding itself."
  }
],
};

export const Route = createFileRoute("/easyjet-flight-compensation")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/easyjet-flight-compensation",
      modified: PAGE_DATES["/easyjet-flight-compensation"],
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "easyJet compensation", path: "/easyjet-flight-compensation" },
      ],
      faq: CONFIG.faq,
    }),
  component: EasyJetFlightCompensation,
});

function EasyJetFlightCompensation() {
  return <AirlineCompensationPage c={CONFIG} />;
}
