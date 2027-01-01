import { useState } from "react";
import { PAGE_DATES } from "@/lib/page-dates";
import { RULES_LAST_CHECKED } from "@/lib/rule-dates";
import { createFileRoute } from "@tanstack/react-router";
import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import AirlineGuidePicker from "@/components/site/AirlineGuidePicker";
import { ComparisonTable } from "@/components/site/CheckerTables";
import { pageHead } from "@/lib/seo";

const TITLE = "Free Flight Claim Guide by Airline | ReviewThenGo";
const DESCRIPTION =
  "Free flight claim guide: find your airline in North America, Europe or the UK, file on the official airline claim page, and keep every dollar. Amounts, deadlines and model letter.";

const FAQ = [
  {
    q: "How much compensation can I claim for a delayed flight?",
    a: "It depends on where your flight started and how late you arrived. Europe EU261 sets EUR 250, EUR 400 or EUR 600 by distance. UK UK261 sets GBP 220, GBP 350 or GBP 520 by distance. Canada APPR sets CAD 400, CAD 700 or CAD 1,000 on a large airline for arrival delays of 3, 6 and 9 hours. The USA has no fixed delay payment. Any amount shown is only what the rule may allow. The airline decides your claim.",
  },
  {
    q: "How long do I have to claim flight compensation?",
    a: "It depends on where your flight started. EU261 has no single EU-wide deadline, the time limit is set by the national law of the country you claim in, often 2 to 6 years. UK261 sets no fixed deadline for writing to the airline, so file as soon as possible, and the court time limit is 6 years in England, Wales and Northern Ireland and 5 years in Scotland. Canada APPR gives 1 year from your flight date to claim in writing. In the USA there is no claim deadline for refunds, and denied boarding compensation is payable at the airport.",
  },
  {
    q: "What if the airline refuses my claim?",
    a: "Quote the airline's reason back to it in its own words and ask for the specific evidence behind that reason. If it offers less than the rule sets, or a voucher instead of money, say so in writing and restate the amount the rule sets. Then follow the escalation steps for your country in the free guide.",
  },
];

const HOWTO = {
  name: "How to claim flight compensation yourself",
  description:
    "File your flight delayed compensation claim yourself. Where to file by country in Europe, the UK, Canada and the USA, with steps, evidence, amounts, deadlines, and what to do if refused.",
  steps: [
    {
      name: "The steps, in order",
      text: "Work out which rule covers your flight, gather your evidence before you write anything, check your deadline and write it down, write to the airline, send it in writing and keep proof you sent it, log every reply and deadline, follow the escalation steps if the airline refuses, and keep copies of everything.",
    },
    {
      name: "What to put in your letter",
      text: "Keep it short and factual: what happened, when it happened, and what you are asking for. Include your details, the airline, flight number, date, route and booking reference, the rule that covers your flight and the amount you are claiming per passenger, and a list of the documents you are enclosing.",
    },
    {
      name: "Evidence checklist",
      text: "Gather your booking confirmation or e-ticket, ticket number, boarding pass, the airline's disruption notice, your record of the actual arrival time, the airline's stated reason, receipts for every out of pocket expense, and denied boarding confirmation where it applies, before you send the claim.",
    },
    {
      name: "Europe, EU261",
      text: "EUR 250, EUR 400 or EUR 600 by flight distance: up to 1,500 km, 1,500 to 3,500 km, over 3,500 km. There is no single EU wide deadline. The time limit is set by the national law of the country, often 2 to 6 years from your flight date.",
    },
    {
      name: "UK, UK261",
      text: "GBP 220, GBP 350 or GBP 520 by flight distance: up to 1,500 km, 1,500 to 3,500 km, over 3,500 km. UK261 itself sets no fixed deadline for writing to the airline, so file as soon as possible. The court time limit is 6 years from the incident in England, Wales and Northern Ireland, and 5 years in Scotland.",
    },
    {
      name: "Canada, APPR",
      text: "Delay or cancellation: CAD 400, CAD 700 or CAD 1,000 on a large airline, CAD 125, CAD 250 or CAD 500 on a small airline, for arrival delays of 3, 6 and 9 hours. Denied boarding: CAD 900, CAD 1,800 or CAD 2,400. Claim in writing within 1 year of your flight date.",
    },
    {
      name: "USA, US DOT",
      text: "The USA has no fixed cash payment for a delay alone. If your flight was cancelled or significantly changed and you chose not to travel, you may be eligible for a refund. Denied boarding compensation is 200% of your one way fare, up to USD 1,075, or 400% of your one way fare, up to USD 2,150.",
    },
    {
      name: "If the airline refuses or does not reply",
      text: "Always complain to the airline first, in writing, and keep the reference number. If the airline refuses, quote its reason back to it in its own words and ask for the specific evidence behind that reason. If it offers less than the rule sets, or a voucher instead of money, say so in writing. If it does not reply, check the reply time for your country, send a written follow up, then escalate to the regulator.",
    },
    {
      name: "Common replies from airlines",
      text: "Ask the airline to state the specific cause, the category it relies on, and the evidence for it. Delay is measured at your final destination, on arrival, not at departure. Care and compensation are separate. A meal or a hotel does not replace the compensation the rule sets, and a voucher is not the same as money.",
    },
    {
      name: "What this guide is not",
      text: "This guide is general information. It is not legal advice, and it does not create a lawyer client relationship. ReviewThenGo is not a law firm, not a claims company, and not a travel agency. We do not guarantee that you will get any payment, refund, or reply from an airline.",
    },
  ],
};

export const Route = createFileRoute("/free-guide")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/free-guide",
      modified: PAGE_DATES["/free-guide"],
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Free guide", path: "/free-guide" },
      ],
      faq: FAQ,
      howto: HOWTO,
    }),
  component: FreeGuide,
});

const MODEL_LETTER = `[Your full name]
[Your mailing address]
[Your email address] · [Your phone number]
[Date you are sending this]

To: [Airline name], Customer Relations / Claims Department

Subject: Claim for flight compensation, flight [flight number] on [flight date], booking reference [booking reference]

Dear [Airline name] team,

I am writing about flight [flight number] from [departure airport] to [arrival airport] on [flight date], booking reference [booking reference], ticket number [ticket number]. The passengers on this booking are [full name of each passenger claiming].

What happened: [the flight was delayed / cancelled / I was denied boarding]. I was scheduled to arrive at [final destination] at [scheduled arrival time] and actually arrived at [actual arrival time], which is [number] hours late. [If you were rebooked, add: I was rebooked on flight [flight number], which arrived at [actual arrival time].] The reason given by the airline at the time was: [quote the reason in the airline's own words, with the date and time it was given, or write: no reason was given].

Based on the information above, I believe I may be eligible for compensation under [EU Regulation 261/2004 (EU261) / UK Regulation 261/2004 (UK261) / Canada Air Passenger Protection Regulations (APPR) / US Department of Transportation rules]. The amount the rule sets for this flight is [amount and currency] per passenger, for [number] passenger(s), a total of [total amount and currency]. My deadline to submit this claim is [deadline date from the checker, or the national time limit for EU261].

Please pay this amount in money to [how you want to be paid, for example the original payment method], or reply in writing explaining why you believe compensation does not apply, including the specific cause, the category you rely on, and the evidence for it.

I am enclosing copies of: [list each document, for example booking confirmation, boarding passes, the disruption notice, my record of the actual arrival time, and receipts for out of pocket expenses of [total] with each receipt listed].

Please confirm receipt of this claim and give me a reference number. I understand the airline decides the claim, and I am asking for a written decision.

Yours faithfully,
[Your full name]`;

function CopyModelLetter() {
  const [copied, setCopied] = useState(false);
  async function copyLetter() {
    try {
      await navigator.clipboard.writeText(MODEL_LETTER);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  }
  return (
    <div>
      <pre
        style={{
          whiteSpace: "pre-wrap",
          overflowX: "auto",
          border: "1.5px solid currentColor",
          padding: "16px",
          fontSize: "0.92em",
          lineHeight: 1.55,
        }}
      >
        {MODEL_LETTER}
      </pre>
      <div className="btns">
        <button className="btn solid" type="button" onClick={copyLetter}>
          {copied ? "Letter copied" : "Copy the model letter"}
        </button>
      </div>
      <p>
        If the copy button does not work in your browser, select the text above
        and copy it manually. Nothing you type into this page is sent or saved.
        You fill in the letter on your own device or in your own email.
      </p>
    </div>
  );
}

function FreeGuide() {
  return (
    <main className="plain">
      <h1>Free Flight Claim Guide: File It Yourself and Keep Every Dollar</h1>
      <p className="when">
        Free guide. Rules checked {RULES_LAST_CHECKED}. Model letter and airline filing
        links added Dec 12, 2026.
      </p>

      <p>
        A meal voucher is care while you wait, not compensation for a delayed
        or cancelled flight. This guide shows you how to file a flight delayed
        compensation claim yourself, step by step, under the rule for where
        your flight started: Europe, the UK, Canada or the USA. It is free,
        and it stays on this site. It is general information, not legal advice.
        No amount in this guide is a promise you will get it. The airline
        decides your claim.
      </p>
      <p>
        Still checking flight status or flight times? See{" "}
        <a href="/flight-status">delayed and cancelled flights today</a> on the
        disruption board. Ready to check compensation?{" "}
        <a href="/claim-checker">Run the free checker first</a>. It asks where
        your flight started and names the rule, the amount and your deadline
        as a calendar date where the rule sets one; for EU261 it shows the
        national time limit for the country you claim in.
      </p>

      <h2>Find your airline claim guide</h2>
      <AirlineGuidePicker source="free-guide" />
      <p>
        <strong>North America:</strong>{" "}
        <a href="/air-canada-compensation">Air Canada</a> ·{" "}
        <a href="/westjet-flight-compensation">WestJet</a> ·{" "}
        <a href="/porter-flight-compensation">Porter</a> ·{" "}
        <a href="/american-airlines-flight-compensation">American Airlines</a> ·{" "}
        <a href="/delta-flight-compensation">Delta</a> ·{" "}
        <a href="/united-flight-compensation">United</a>
      </p>
      <p>
        <strong>Europe and UK:</strong>{" "}
        <a href="/british-airways-flight-compensation">British Airways</a> ·{" "}
        <a href="/air-france-flight-compensation">Air France</a> ·{" "}
        <a href="/klm-flight-compensation">KLM</a> ·{" "}
        <a href="/lufthansa-flight-compensation">Lufthansa</a> ·{" "}
        <a href="/easyjet-flight-compensation">easyJet</a> ·{" "}
        <a href="/ryanair-flight-compensation">Ryanair</a>
      </p>
      <p>
        Each airline guide links to the official airline claim page. File the
        first claim free, screenshot the confirmation, and keep the reference
        number.
      </p>

      <nav className="guide-contents" aria-label="Guide contents">
        <span>Jump to:</span>
        <a href="#steps">1. Steps</a>
        <a href="#letter">2. Letter</a>
        <a href="#model-letter">Model letter</a>
        <a href="#filing-links">Where to file</a>
        <a href="#evidence">3. Evidence</a>
        <a href="#eu">4. Europe, EU261</a>
        <a href="#uk">5. UK, UK261</a>
        <a href="#ca">6. Canada, APPR</a>
        <a href="#us">7. USA, US DOT</a>
        <a href="#refusals">8. If the airline refuses</a>
        <a href="#replies">9. Common replies</a>
        <a href="#not">10. What this guide is not</a>
      </nav>

      <p className="guide-start-cue">
        <strong>Landed on your country first?</strong>{" "}
        <a href="#steps">Start at Step 1</a>, then come back to your country
        section for its amounts and deadline.
      </p>

      <ClaimPackCTA
        variant="compact"
        source="free-guide-top"
        showGuide={false}
        headline="Already denied, ignored, or paid less than the full entitlement?"
      />

      <h2 id="steps">1. The steps, in order</h2>
      <ol>
        <li>
          Work out which rule covers your flight, starting with where it took
          off: Europe EU Regulation 261/2004 (EU261), UK Regulation 261/2004
          as retained in UK law (UK261), Canada Air Passenger Protection
          Regulations (APPR), or US Department of Transportation (DOT) rules.
          The free checker does this for you.
        </li>
        <li>
          Gather your evidence before you write anything. See the checklist
          below. Do this first, so you write from your records and not from
          memory.
        </li>
        <li>
          Check your deadline for your country and write it down. Do not rely on
          the airline to tell you the deadline. If the deadline is close, send
          the claim first and gather remaining evidence after. A late claim can
          be refused for lateness alone.
        </li>
        <li>Write to the airline. See what to put in your letter below.</li>
        <li>
          Send it in writing and keep proof you sent it: the date and time, the
          confirmation page or sent email, and any reference number the airline
          gives you.
        </li>
        <li>
          Log every reply and every deadline. Do not rely on memory. If the
          airline asks for more information, reply in writing and keep a copy.
        </li>
        <li>
          If the airline refuses, pays less than the rule sets, or does not
          reply, follow the escalation steps for your country below.
        </li>
        <li>
          Keep copies of everything. Never send your only original of anything.
          If a document is missing, say so in the letter and say why. Do not
          invent it.
        </li>
      </ol>

      <h2 id="letter">2. What to put in your letter</h2>
      <p>
        Keep it short and factual: what happened, when it happened, and what you
        are asking for. Do not add arguments about the airline&apos;s motives.
      </p>
      <ul>
        <li>
          Your full name, mailing address, email address, phone number, date
        </li>
        <li>Airline name and its claims or customer relations department</li>
        <li>
          Flight number, date, route, booking reference, and ticket number for
          each passenger
        </li>
        <li>
          What happened, with the scheduled and actual arrival times at your
          final destination
        </li>
        <li>
          The rule that covers your flight and the amount you are claiming per
          passenger
        </li>
        <li>
          A list of the documents you are enclosing, copies, not originals
        </li>
        <li>
          Ask for payment in money, or a written explanation if the airline
          refuses
        </li>
      </ul>

      <h2 id="model-letter">Model claim letter you can copy</h2>
      <p>
        Copy this letter, replace every part in square brackets with your own
        details, and delete any sentence that does not fit your flight. It uses
        conditional wording on purpose: you are asking the airline to decide,
        not stating that payment is guaranteed. Keep it short and factual, and
        do not add arguments about the airline&apos;s motives. If the airline
        gives you its own claim form, use that form as well or instead, and keep
        the same facts and amounts in both. Do not change the wording of any
        official form you are asked to sign. That wording is your own statement
        on the form, so read it before you sign.
      </p>
      <CopyModelLetter />
      <p>
        Before you send it, run the <a href="/claim-checker">free checker</a> so
        the rule, the amount per passenger, and the deadline in your letter
        match your flight. Then send the letter in writing and keep proof of the
        date you sent it.
      </p>

      <ClaimPackCTA
        variant="compact"
        source="free-guide-model-letter"
        showGuide={false}
        headline="Airline denied it or offered less than the full entitlement?"
      />

      <h2 id="filing-links">Where to file by country</h2>
      <p>
        File with the airline that operated your flight first, in writing,
        wherever your flight started. Airline claim pages move, so if a link
        lands on a general page, look for the flight delay, cancellation, or
        compensation claim option there, and keep a screenshot or confirmation
        of what you submitted. The Canada airline links below were checked
        Dec 12, 2026.
      </p>
      <h3>Europe: file with the operating airline, then the national body</h3>
      <p>
        For an EU261 flight, write to the operating airline first. If you have
        had no reply within 2 months, or you are not satisfied with the reply,
        complain to the national enforcement body of the country the flight
        departed from, or of arrival for a flight from outside the EU to the
        EU on an EU carrier. Find the right body on the{" "}
        <a href="https://transport.ec.europa.eu/transport-themes/passenger-rights/air_en">
          European Commission list of National Enforcement Bodies
        </a>
        . Amounts, deadlines and the full steps are in section 4 below.
      </p>
      <h3>UK: file with the operating airline, then ADR or the CAA</h3>
      <p>
        For a UK261 flight, write to the operating airline first. Escalate
        when the airline gives a final response you disagree with, or when 8
        weeks have passed with no reply, through the airline&apos;s approved
        Alternative Dispute Resolution scheme where it has one, or the Civil
        Aviation Authority Passenger Advice and Complaints Team. Links and
        time limits are in section 5 below.
      </p>
      <h3>Canada: Air Canada, WestJet and Porter claim pages</h3>
      <p>
        For a Canada APPR flight, file in writing within 1 year of your flight
        date. These are the airlines&apos; own disruption and claim pages.
      </p>
      <ul>
        <li>
          <strong>Air Canada:</strong>{" "}
          <a href="https://www.aircanada.com/mx/en/aco/home/fly/flight-information/delayed-flights-and-cancellations.html">
            Air Canada flight disruptions and claim page
          </a>
          . Air Canada says its Compensation Eligibility Tool opens 72 hours
          after you reach your final destination, and that you have 1 year from
          the flight date to submit a compensation request.
        </li>
        <li>
          <strong>WestJet:</strong>{" "}
          <a href="https://www.westjet.com/en-cw/interruptions/compensation-claims">
            WestJet flight delay and cancellation claims form
          </a>
          . WestJet says claims can be submitted starting 72 hours after you
          arrive at your destination or after the interruption, that a submitted
          claim cannot be retrieved later, so screenshot it before you submit,
          and that you can expect a response within 30 days.
        </li>
        <li>
          <strong>Porter Airlines:</strong>{" "}
          <a href="https://www.flyporter.com/en-ca/travel-information/travel-disruptions/delayed-diverted-and-cancelled-flights">
            Porter delayed, diverted and cancelled flights page
          </a>
          . Porter says that once your trip is complete, you can check what you
          may be eligible for and submit a claim from that page. For a possible
          Porter strike disruption, read the{" "}
          <a href="/porter-flight-compensation">
            Porter flight compensation page
          </a>{" "}
          first, because a labour disruption is generally outside the
          airline&apos;s control for APPR cash compensation.
        </li>
      </ul>
      <h3>USA: file with the operating airline, then the US DOT</h3>
      <p>
        For a US flight, complain to the operating airline first, in writing.
        Then, if needed, file a complaint with the US Department of
        Transportation through{" "}
        <a href="https://airconsumer.dot.gov/consumer/s/">airconsumer.dot.gov</a>
        . Refund timing and denied boarding amounts are in section 7 below.
      </p>
      <p>
        For any other airline in any country, file through the operating
        airline&apos;s own customer relations or claims page, in writing, and
        keep the reference number. If the airline refuses or does not reply in
        time, follow the escalation steps for your country in this guide.
      </p>

      <h2 id="evidence">3. Evidence checklist</h2>
      <p>Gather these before you send the claim. Tick each one off.</p>
      <ul>
        <li>
          Booking confirmation or e-ticket, showing passenger names, flight
          numbers, dates, times and route
        </li>
        <li>Ticket number for each passenger, and booking reference</li>
        <li>
          Boarding pass for each flight, including any rebooked flight. If you
          only have a mobile boarding pass, save a screenshot or PDF of it
        </li>
        <li>
          The airline&apos;s disruption notice, the email, text or app message
          telling you about the delay or cancellation, with the date and time it
          was sent
        </li>
        <li>
          Your record of the actual arrival time at your final destination, and
          the source of that time
        </li>
        <li>
          The airline&apos;s stated reason for the disruption, in its own words,
          with the date and time
        </li>
        <li>
          Receipts for every out of pocket expense: food and drink,
          accommodation, transport, communication. One receipt per expense, with
          the date and amount visible
        </li>
        <li>
          For denied boarding: written confirmation of what the airline offered
          you, and a note made at the time that you checked in, arrived at the
          gate on time, and did not volunteer to give up your seat
        </li>
        <li>
          For a claim for other passengers on the same booking: each
          person&apos;s full name and written consent to be included
        </li>
      </ul>

      <h2 id="eu">4. Europe, EU261</h2>
      <p className="guide-start-cue"><strong>New here?</strong> <a href="#steps">Start at Step 1</a>, then return to this section.</p>
      <p><a className="btn solid" href="/claim-checker?country=eu">Check a Europe flight</a></p>
      <p>
        Flight compensation in Europe is set by EU Regulation 261/2004 (EU261).
        It covers flights departing from the EU, and flights to the EU on an EU
        airline.
      </p>
      <p>
        <strong>Amounts.</strong> EUR 250, EUR 400 or EUR 600 by flight distance: up
        to 1,500 km, 1,500 to 3,500 km, over 3,500 km. On a flight over 3,500 km
        where you arrived 3 to 4 hours late, the amount may be EUR 300, not
        EUR 600.
      </p>
      <p>
        Airline pages for Europe departures:{" "}
        <a href="/ryanair-flight-compensation">Ryanair compensation</a>,{" "}
        <a href="/lufthansa-flight-compensation">Lufthansa compensation</a>,{" "}
        <a href="/air-france-flight-compensation">Air France compensation</a>,{" "}
        <a href="/klm-flight-compensation">KLM compensation</a>,{" "}
        <a href="/easyjet-flight-compensation">easyJet compensation</a> and{" "}
        <a href="/british-airways-flight-compensation">British Airways compensation</a>.
      </p>
      <p>
        <strong>Deadline.</strong> There is no single EU wide deadline. The time
        limit is set by the national law of the country, often 2 to 6 years from
        your flight date. Do not guess it, check the limit for the country you
        claim in.
      </p>
      <p>
        <strong>After you file.</strong> Complain to the airline first, in
        writing. If you have had no reply within 2 months, or you are not
        satisfied with the reply, complain to the national enforcement body
        (NEB) of the country the flight departed from. For a flight from outside
        the EU to the EU on an EU carrier, complain to the NEB of the country of
        arrival. Find the right body on the{" "}
        <a href="https://transport.ec.europa.eu/transport-themes/passenger-rights/air_en">
          European Commission list of National Enforcement Bodies
        </a>
        , and check the body&apos;s own website before you send anything.
      </p>
      <p>
        <strong>Cancellation.</strong> If the airline told you 14 days or more
        before the cancellation, compensation is generally not payable.
      </p>

      <h2 id="uk">5. UK, UK261</h2>
      <p className="guide-start-cue"><strong>New here?</strong> <a href="#steps">Start at Step 1</a>, then return to this section.</p>
      <p><a className="btn solid" href="/claim-checker?country=uk">Check a UK flight</a></p>
      <p>
        Flight compensation in the UK is set by UK Regulation 261/2004 as
        retained in UK law (UK261). It covers flights departing from the UK, and
        flights arriving in the UK on a UK or EU airline.
      </p>
      <p>
        <strong>Amounts.</strong> GBP 220, GBP 350 or GBP 520 by flight distance: up
        to 1,500 km, 1,500 to 3,500 km, over 3,500 km. On a flight over 3,500 km
        where you arrived 3 to 4 hours late, the amount may be GBP 260, not
        GBP 520.
      </p>
      <p>
        Airline pages for UK departures:{" "}
        <a href="/easyjet-flight-compensation">easyJet compensation</a>,{" "}
        <a href="/british-airways-flight-compensation">British Airways compensation</a>,{" "}
        <a href="/ryanair-flight-compensation">Ryanair compensation</a>,{" "}
        <a href="/lufthansa-flight-compensation">Lufthansa compensation</a>,{" "}
        <a href="/air-france-flight-compensation">Air France compensation</a> and{" "}
        <a href="/klm-flight-compensation">KLM compensation</a>.
      </p>
      <p>
        <strong>Deadline.</strong> UK261 itself sets no fixed deadline for
        writing to the airline, so file as soon as possible. The court time
        limit is 6 years from the incident in England, Wales and Northern
        Ireland, and 5 years in Scotland. The court limit is not your filing
        deadline. File with the airline first, as soon as possible.
      </p>
      <p>
        <strong>After you file.</strong> Complain to the airline first, in
        writing. Escalate when the airline gives a final response you disagree
        with, or when 8 weeks have passed with no reply. If the airline is a
        member of an approved Alternative Dispute Resolution (ADR) scheme
        (AviationADR or CEDR), use that scheme within 12 months of the
        airline&apos;s final response. AviationADR:{" "}
        <a href="https://www.aviationadr.org.uk/">aviationadr.org.uk</a>. CEDR,
        the Centre for Effective Dispute Resolution:{" "}
        <a href="https://www.cedr.com/consumer/aviation/">cedr.com</a>. If the
        airline has no ADR provider, use the Civil Aviation Authority (CAA)
        Passenger Advice and Complaints Team (PACT) through the{" "}
        <a href="https://www.caa.co.uk/air-passengers/travel-problems-and-rights/travel-complaints/how-the-caa-can-help/">
          CAA PACT form
        </a>
        . PACT gives an opinion, it cannot order the airline to pay. Check the
        CAA website for which route applies to your airline.
      </p>
      <p>
        <strong>Cancellation.</strong> If the airline told you 14 days or more
        before the cancellation, compensation is generally not payable.
      </p>
      <p>
        Source:{" "}
        <a href="https://www.caa.co.uk/air-passengers/travel-problems-and-rights/travel-complaints/how-the-caa-can-help/">
          UK Civil Aviation Authority (CAA), how the CAA can help
        </a>
        .
      </p>

      <h2 id="ca">6. Canada, APPR</h2>
      <p className="guide-start-cue"><strong>New here?</strong> <a href="#steps">Start at Step 1</a>, then return to this section.</p>
      <p><a className="btn solid" href="/claim-checker?country=ca">Check a Canada flight</a></p>
      <p>
        Flight compensation in Canada is set by the Air Passenger Protection
        Regulations (APPR). It covers flights to, from and within Canada,
        including connecting flights.
      </p>
      <p>
        <strong>Amounts.</strong> Delay or cancellation: CAD 400, CAD 700 or CAD 1,000 on
        a large airline, CAD 125, CAD 250 or CAD 500 on a small airline, for arrival
        delays of 3, 6 and 9 hours. Denied boarding: CAD 900, CAD 1,800 or CAD 2,400.
      </p>
      <p>
        <strong>Applies when.</strong> Your flight arrived 3 hours or more late
        at your final destination, and the delay or cancellation was within the
        airline&apos;s control and not needed for safety.
      </p>
      <p>
        <strong>Does not apply when.</strong> The disruption was outside the
        airline&apos;s control, such as weather, or was needed for safety, or
        you arrived less than 3 hours late, or you were told more than 14 days
        before a cancellation.
      </p>
      <p>
        <strong>Example.</strong> A flight on a large airline arrived 4 hours
        late at its final destination. The rule sets CAD 400 for that flight, CAD 125
        on a small airline.
      </p>
      <p>
        <strong>Deadline.</strong> Claim in writing within 1 year of your flight
        date.
      </p>
      <p>
        <strong>After you file.</strong> The airline must pay or give you a
        written explanation within 30 days of receiving your written request. If
        30 days pass with no payment and no explanation, you can complain to the
        Canadian Transportation Agency (CTA). CTA help line: 1-888-222-2592,
        Monday to Friday, 8:00 a.m. to 8:00 p.m. Eastern Time. File the
        complaint on the{" "}
        <a href="https://forms-formulaires.cta-otc.gc.ca/en/air-travel-complaint">
          CTA complaint form
        </a>
        .
      </p>
      <p>
        <strong>Vouchers.</strong> Compensation must be paid in money unless the
        alternative is worth more, its value is given in writing, it never
        expires, and you confirm in writing that you choose it. You do not have
        to accept a voucher.
      </p>
      <p>
        Source:{" "}
        <a href="https://protection-passager-passenger.otc-cta.gc.ca/en/refunds-and-compensation/flight-delays-cancellations-rebooking-refunds-compensation">
          Canadian Transportation Agency (CTA) passenger page
        </a>
        .
      </p>

      <h2 id="us">7. USA, US DOT</h2>
      <p className="guide-start-cue"><strong>New here?</strong> <a href="#steps">Start at Step 1</a>, then return to this section.</p>
      <p><a className="btn solid" href="/claim-checker?country=us">Check a USA flight</a></p>
      <p>Airline pages for USA departures: <a href="/american-airlines-flight-compensation">American Airlines compensation</a>, <a href="/delta-flight-compensation">Delta compensation</a> and <a href="/united-flight-compensation">United compensation</a>. Departing Europe or the UK on those airlines? Fixed Europe or UK amounts may apply instead.</p>
      <p>
        Flight compensation in the USA is set by US Department of Transportation
        (DOT) rules. They work differently from the other three rules: there is
        no fixed payment for a delay alone.
      </p>
      <p>
        <strong>Delays.</strong> The USA has no fixed cash payment for a delay
        alone. You may be eligible for a refund only if the flight was cancelled
        or significantly changed and you chose not to travel.
      </p>
      <p>
        <strong>Refunds.</strong> If your flight was cancelled or significantly
        changed and you did not accept a rebooking, credit or voucher, the
        airline must refund the price of the unused part of your ticket to your
        original payment method: within 7 business days if you paid by card,
        within 20 calendar days if you paid another way. A refund and
        compensation are different rights; read the{" "}
        <a href="/refund-vs-compensation">
          refund versus compensation explainer
        </a>
        .
      </p>
      <p>
        <strong>Denied boarding.</strong> If you were involuntarily denied
        boarding on an oversold flight, compensation is 200% of your one way
        fare, up to USD 1,075, or 400% of your one way fare, up to USD 2,150,
        depending on how late you arrived. The airline must pay it at the
        airport on the same day, or within 24 hours if substitute transport
        leaves before payment can be made.
      </p>
      <p>
        <strong>After you file.</strong> Complain to the airline first. Then
        file a complaint with the US Department of Transportation, Office of
        Aviation Consumer Protection, through its online system, the Aviation
        Complaint, Enforcement, and Reporting System (ACERS), at{" "}
        <a href="https://airconsumer.dot.gov/consumer/s/">
          airconsumer.dot.gov
        </a>
        , or by mail to 1200 New Jersey Avenue, SE, Washington, DC 20590. The
        airline must acknowledge your complaint within 30 days and send a
        written response within 60 days. A DOT complaint creates a regulatory
        record and requires the airline to respond to you, it does not by itself
        order the airline to pay you.
      </p>
      <p>
        <strong>Baggage.</strong> For international flights, report damage in
        writing within 7 days of receiving your bag, and delay within 21 days of
        the bag being placed at your disposal. Court action must be brought
        within 2 years. For domestic baggage, file as soon as possible and check
        the airline&apos;s contract of carriage, which may set its own deadline.
      </p>

      <h2>Claim it yourself, or use a claims company</h2>
      <p>
        A claims company takes a share of any compensation it recovers. Claim it
        yourself and, if the airline pays, you keep the full amount it pays,
        before your own costs. No amount is promised either way.
      </p>
      <ComparisonTable />

      <h2 id="refusals">8. If the airline refuses or does not reply</h2>
      <p>
        Always complain to the airline first, in writing, and keep the reference
        number. Do not skip to the regulator before the airline has had its
        chance to answer, unless the guide for your country says otherwise.
      </p>
      <p>
        If the airline refuses, quote its reason back to it in its own words,
        and ask for the specific evidence behind that reason. A general
        statement is not evidence.
      </p>
      <ul>
        <li>
          If the airline offers less than the rule sets, or a voucher instead of
          money, say so in writing and restate the amount the rule sets.
        </li>
        <li>
          If the airline does not reply, check the reply time for your country
          above, then send a written follow up and keep proof of the date, then
          escalate to the regulator.
        </li>
        <li>
          Keep every reply, every reference number, and every date. The
          regulator will ask for them.
        </li>
      </ul>

      <h2 id="replies">9. Common replies from airlines</h2>
      <p>
        <strong>
          “It was weather, or a safety issue, or outside our control.”
        </strong>{" "}
        Ask the airline to state the specific cause, the category it relies on,
        and the evidence for it.
      </p>
      <p>
        The category decides the claim, and a general statement is not enough.
      </p>
      <p>
        <strong>“Your delay was under 3 hours.”</strong> Delay is measured at
        your final destination, on arrival, not at departure. Check your arrival
        time against the schedule.
      </p>
      <p>
        <strong>
          “We already gave you care, a meal, a hotel, or a voucher.”
        </strong>{" "}
        Care and compensation are separate.
      </p>
      <p>
        A meal or a hotel does not replace the compensation the rule sets, and a
        voucher is not the same as money.
      </p>


      <ClaimPackCTA variant="compact" source="free-guide-end" />
      <p>Denied? <a href="/westjet-claim-denied">WestJet claim denied free reply letter</a> · <a href="/air-canada-claim-denied">Air Canada claim denied</a>. · <a href="/bill-c-31-air-passenger-complaints">Bill C-31 complaints</a> · <a href="/flair-claim-denied">Flair claim denied</a> · <a href="/air-transat-claim-denied">Air Transat claim denied</a>.</p>

      <h2 id="not">10. What this guide is not</h2>
      <p>
        This guide is general information. It is not legal advice, and it does
        not create a lawyer client relationship. ReviewThenGo is not a law firm.
        We are not a claims company. We are not a travel agency. We do not file
        your claim for you. We do not review your specific case.
      </p>
      <p>
        We do not guarantee that you will get any payment, refund, or reply from
        an airline. Any amount shown is only what the rule may allow for the
        details you entered. It is not a promise you will get that amount.
      </p>
      <p>
        Rules change. Check the official regulation and your airline tariff
        before you file. The version date on this page shows when it was last
        checked. If your claim is high value, disputed, or complicated, consider
        getting independent legal advice. Read the full{" "}
        <a href="/disclaimer">disclaimer</a>.
      </p>
    </main>
  );
}
