import AirlineCompensationPage, { type AirlinePageConfig } from "@/components/site/AirlineCompensationPage";
import { createFileRoute } from "@tanstack/react-router";
import { PAGE_DATES } from "@/lib/page-dates";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";
const TITLE = "American Flight Compensation And Refunds | ReviewThenGo";
const DESCRIPTION = "American Airlines delayed or cancelled? USA refunds, denied boarding up to US$2,150, Europe and UK amounts. Check if you are owed money for free.";
const CONFIG: AirlinePageConfig = {
  "name": "American Airlines",
  "slug": "american-airlines-flight-compensation",
  "eyebrow": "American compensation",
  "h1": "American Airlines Delayed Or Cancelled Your Flight?",
  "lede": "Was your American Airlines flight delayed or cancelled? A USA departure means refund rights and denied boarding money up to US$2,150, not fixed delay compensation. A Europe or UK departure can mean \u20ac600 or \u00a3520 per passenger. Check where your flight started.",
  "primaryRegion": "us",
  "claimUrl": "https://www.aa.com/web/i18n/customer-service/contact-american/customer-relations.html",
  "claimLabel": "Customer Relations form",
  "claimNote": "Use it for the passenger named on the booking and keep the case reference American Airlines returns.",
  "scopeNote": "American Airlines is a USA airline, but departure country controls the rule. USA departures follow USA refund and denied boarding rules. Europe departures follow Europe amounts, UK departures follow UK amounts, and Canada departures follow Canada amounts, even on American Airlines.",
  "deadlineNote": "File as soon as possible. USA refunds owed to a credit card are due within 7 business days and other payment within 20 calendar days. Canada gives 1 year from the flight date to claim in writing. Europe deadlines are national, often years, and UK court limits are 6 years in England, Wales and Northern Ireland and 5 years in Scotland.",
  "faq": [
    {
      "q": "Does American Airlines pay compensation for a delayed flight?",
      "a": "For a USA departure, no fixed cash compensation is set for delay alone. For a American Airlines flight departing Europe or the UK, arriving 3 hours or more late may set \u20ac250 to \u20ac600 or \u00a3220 to \u00a3520 per passenger. Canada departures may set CAD 400, 700 or 1,000 on a large airline. Where the flight started decides."
    },
    {
      "q": "American Airlines cancelled my flight. Do I get a refund or compensation?",
      "a": "For a USA departure, if you choose not to travel on a rebooking, an automatic refund to your original payment method is the main right. For Europe or UK departures, refund or rerouting is separate from fixed compensation that may also apply. Do not accept a voucher before checking which right it replaces."
    },
    {
      "q": "How much does American Airlines pay if I was bumped?",
      "a": "For USA denied boarding, 200% of your one-way fare up to US$1,075, or 400% up to US$2,150, depending on how late alternate transportation arrives. Europe, UK and Canada set their own fixed denied boarding amounts for departures there."
    },
    {
      "q": "How do I file a American Airlines claim?",
      "a": "Check the flight first, then submit through the official American Airlines route linked on this page with booking reference, flight details, disruption notice and actual arrival time. Claim for every passenger and save the case reference."
    },
    {
      "q": "I only got a meal voucher from American Airlines. Is that all I get?",
      "a": "A meal voucher is care while you wait, not a refund and not fixed compensation. Check where your flight started: Europe, UK and Canada departures may carry separate money per passenger."
    }
  ]
};
export const Route = createFileRoute("/american-airlines-flight-compensation")({
  head: () => pageHead({ title: TITLE, description: DESCRIPTION, path: "/american-airlines-flight-compensation", modified: PAGE_DATES["/american-airlines-flight-compensation"], css: toolsCss, crumbs: [{name:"Home",path:"/"},{name:"American compensation",path:"/american-airlines-flight-compensation"}], faq: CONFIG.faq }),
  component: AmericanAirlinesFlightCompensation,
});
function AmericanAirlinesFlightCompensation() { return <AirlineCompensationPage c={CONFIG} />; }
