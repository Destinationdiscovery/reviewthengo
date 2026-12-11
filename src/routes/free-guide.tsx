import { createFileRoute } from "@tanstack/react-router";
import { ComparisonTable } from "@/components/site/CheckerTables";
import { pageHead } from "@/lib/seo";

const TITLE =
  "Free guide: how to claim flight compensation yourself | ReviewThenGo";
const DESCRIPTION =
  "A free guide to filing a flight compensation claim yourself under Canada APPR, Europe EU261, UK UK261 and US DOT rules. The steps, the evidence, the amounts, the deadlines, and what to do if the airline refuses.";

export const Route = createFileRoute("/free-guide")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/free-guide",
      modified: "2026-12-10",
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Free guide", path: "/free-guide" },
      ],
    }),
  component: FreeGuide,
});

function FreeGuide() {
  return (
    <main className="plain">
      <h1>How to claim flight compensation yourself</h1>
      <p className="when">Free guide. Rules checked 9 Dec 2026.</p>

      <p>
        This guide shows you how to file a flight compensation claim yourself,
        step by step, under the rule that covers your flight. It is free, and
        it stays on this site. It is general information, not legal advice. No
        amount in this guide is a promise you will get it. The airline decides
        your claim.
      </p>
      <p>
        Not sure which rule covers your flight?{" "}
        <a href="/claim-checker">Run the free checker first</a>, it names the
        rule, the amount and your deadline as a calendar date where the rule
        sets one; for EU261 it shows the national time limit for the country
        you claim in.
      </p>

      <h2>1. The steps, in order</h2>
      <ol>
        <li>
          Work out which rule covers your flight: Canada APPR, Europe EU261,
          UK UK261, or US DOT. The free checker does this for you.
        </li>
        <li>
          Gather your evidence before you write anything. See the checklist
          below. Do this first, so you write from your records and not from
          memory.
        </li>
        <li>
          Check your deadline for your country and write it down. Do not rely
          on the airline to tell you the deadline. If the deadline is close,
          send the claim first and gather remaining evidence after. A late
          claim can be refused for lateness alone.
        </li>
        <li>
          Write to the airline. See what to put in your letter below.
        </li>
        <li>
          Send it in writing and keep proof you sent it: the date and time,
          the confirmation page or sent email, and any reference number the
          airline gives you.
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
          Keep copies of everything. Never send your only original of
          anything. If a document is missing, say so in the letter and say
          why. Do not invent it.
        </li>
      </ol>

      <h2>2. What to put in your letter</h2>
      <p>
        Keep it short and factual: what happened, when it happened, and what
        you are asking for. Do not add arguments about the airline&apos;s
        motives.
      </p>
      <ul>
        <li>Your full name, mailing address, email address, phone number, date</li>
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

      <h2>3. Evidence checklist</h2>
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
          telling you about the delay or cancellation, with the date and time
          it was sent
        </li>
        <li>
          Your record of the actual arrival time at your final destination,
          and the source of that time
        </li>
        <li>
          The airline&apos;s stated reason for the disruption, in its own
          words, with the date and time
        </li>
        <li>
          Receipts for every out of pocket expense: food and drink,
          accommodation, transport, communication. One receipt per expense,
          with the date and amount visible
        </li>
        <li>
          For denied boarding: written confirmation of what the airline
          offered you, and a note made at the time that you checked in, arrived
          at the gate on time, and did not volunteer to give up your seat
        </li>
        <li>
          For a claim for other passengers on the same booking: each
          person&apos;s full name and written consent to be included
        </li>
      </ul>

      <h2 id="ca">4. Canada, APPR</h2>
      <p>
        <strong>Amounts.</strong> Delay or cancellation: $400, $700 or $1,000
        on a large airline, $125, $250 or $500 on a small airline, for arrival
        delays of 3, 6 and 9 hours. Denied boarding: $900, $1,800 or $2,400.
      </p>
      <p>
        <strong>Deadline.</strong> Claim in writing within 1 year of your
        flight date.
      </p>
      <p>
        <strong>After you file.</strong> The airline must pay or give you a
        written explanation within 30 days of receiving your written request.
        If 30 days pass with no payment and no explanation, you can complain
        to the Canadian Transportation Agency (CTA). CTA help line:
        1-888-222-2592, Monday to Friday, 8:00 a.m. to 8:00 p.m. Eastern Time.
      </p>
      <p>
        <strong>Vouchers.</strong> Compensation must be paid in money unless
        the alternative is worth more, its value is given in writing, it never
        expires, and you confirm in writing that you choose it. You do not
        have to accept a voucher.
      </p>

      <h2 id="eu">5. Europe, EU261</h2>
      <p>
        <strong>Amounts.</strong> 250, 400 or 600 euros by flight distance:
        up to 1,500 km, 1,500 to 3,500 km, over 3,500 km. On a flight over
        3,500 km where you arrived 3 to 4 hours late, the amount may be 300
        euros, not 600.
      </p>
      <p>
        <strong>Deadline.</strong> There is no single EU wide deadline. The
        time limit is set by the national law of the country, often 2 to 6
        years from your flight date. Do not guess it, check the limit for the
        country you claim in.
      </p>
      <p>
        <strong>After you file.</strong> Complain to the airline first, in
        writing. If you have had no reply within 2 months, or you are not
        satisfied with the reply, complain to the national enforcement body
        (NEB) of the country the flight departed from. For a flight from
        outside the EU to the EU on an EU carrier, complain to the NEB of the
        country of arrival. Find the right body on the European
        Commission&apos;s official list of National Enforcement Bodies, and
        check the body&apos;s own website before you send anything.{" "}
        <a href="https://transport.ec.europa.eu/transport-themes/passenger-rights/air_en">
          European Commission passenger rights pages
        </a>
        .
      </p>
      <p>
        <strong>Cancellation.</strong> If the airline told you 14 days or more
        before the cancellation, compensation is generally not payable.
      </p>

      <h2 id="uk">6. UK, UK261</h2>
      <p>
        <strong>Amounts.</strong> 220, 350 or 520 pounds by flight distance:
        up to 1,500 km, 1,500 to 3,500 km, over 3,500 km. On a flight over
        3,500 km where you arrived 3 to 4 hours late, the amount may be 260
        pounds, not 520.
      </p>
      <p>
        <strong>Deadline.</strong> UK261 itself sets no fixed deadline for
        writing to the airline, so file as soon as possible. The court time
        limit is 6 years from the incident in England, Wales and Northern
        Ireland, and 5 years in Scotland.
      </p>
      <p>
        <strong>After you file.</strong> Complain to the airline first, in
        writing. Escalate when the airline gives a final response you disagree
        with, or when 8 weeks have passed with no reply. If the airline is a
        member of an approved ADR scheme (AviationADR or CEDR), use that
        scheme within 12 months of the airline&apos;s final response. If the
        airline has no ADR provider, use the CAA Passenger Advice and
        Complaints Team (PACT) through the CAA online form. PACT gives an
        opinion, it cannot order the airline to pay. Check the CAA website
        for which route applies to your airline.
      </p>
      <p>
        <strong>Cancellation.</strong> If the airline told you 14 days or more
        before the cancellation, compensation is generally not payable.
      </p>

      <h2 id="us">7. USA, US DOT</h2>
      <p>
        <strong>Delays.</strong> The USA has no fixed cash payment for a
        delay alone. You may be eligible for a refund only if the flight was
        cancelled or significantly changed and you chose not to travel.
      </p>
      <p>
        <strong>Refunds.</strong> If your flight was cancelled or
        significantly changed and you did not accept a rebooking, credit or
        voucher, the airline must refund the price of the unused part of your
        ticket to your original payment method: within 7 business days if you
        paid by card, within 20 calendar days if you paid another way.
      </p>
      <p>
        <strong>Denied boarding.</strong> If you were involuntarily denied
        boarding on an oversold flight, compensation is 200% of your one way
        fare, up to $1,075, or 400% of your one way fare, up to $2,150,
        depending on how late you arrived. The airline must pay it at the
        airport on the same day, or within 24 hours if substitute transport
        leaves before payment can be made.
      </p>
      <p>
        <strong>After you file.</strong> Complain to the airline first. Then
        file a complaint with the US Department of Transportation, Office of
        Aviation Consumer Protection, through its online system (ACERS) at{" "}
        <a href="https://airconsumer.dot.gov/consumer/s/">
          airconsumer.dot.gov
        </a>
        , or by mail to 1200 New Jersey Avenue, SE, Washington, DC 20590. The
        airline must acknowledge your complaint within 30 days and send a
        written response within 60 days. A DOT complaint creates a regulatory
        record and requires the airline to respond to you, it does not by
        itself order the airline to pay you.
      </p>
      <p>
        <strong>Baggage.</strong> For international flights, report damage in
        writing within 7 days of receiving your bag, and delay within 21 days
        of the bag being placed at your disposal. Court action must be brought
        within 2 years. For domestic baggage, file as soon as possible and
        check the airline&apos;s contract of carriage, which may set its own
        deadline.
      </p>

      <h2>Claim it yourself, or use a claims company</h2>
      <p>
        A claims company takes a share of your compensation. Claim it yourself
        and you keep the full amount the airline pays.
      </p>
      <ComparisonTable />

      <h2>8. If the airline refuses or does not reply</h2>
      <p>
        Always complain to the airline first, in writing, and keep the
        reference number. Do not skip to the regulator before the airline has
        had its chance to answer, unless the guide for your country says
        otherwise.
      </p>
      <ul>
        <li>
          If the airline refuses, quote its reason back to it in its own
          words, and ask for the specific evidence behind that reason. A
          general statement is not evidence.
        </li>
        <li>
          If the airline offers less than the rule sets, or a voucher instead
          of money, say so in writing and restate the amount the rule sets.
        </li>
        <li>
          If the airline does not reply, check the reply time for your
          country above, then send a written follow up and keep proof of the
          date, then escalate to the regulator.
        </li>
        <li>
          Keep every reply, every reference number, and every date. The
          regulator will ask for them.
        </li>
      </ul>

      <h2>9. Common replies from airlines</h2>
      <p>
        <strong>“It was weather, or a safety issue, or outside our
        control.”</strong>{" "}
        Ask the airline to state the specific cause, the category it relies
        on, and the evidence for it. The category decides the claim, and a
        general statement is not enough.
      </p>
      <p>
        <strong>“Your delay was under 3 hours.”</strong> Delay is measured at
        your final destination, on arrival, not at departure. Check your
        arrival time against the schedule.
      </p>
      <p>
        <strong>“We already gave you care, a meal, a hotel, or a
        voucher.”</strong>{" "}
        Care and compensation are separate. A meal or a hotel does not replace
        the compensation the rule sets, and a voucher is not the same as money.
      </p>

      <h2>10. What this guide is not</h2>
      <p>
        This guide is general information. It is not legal advice, and it does
        not create a lawyer client relationship. ReviewThenGo is not a law
        firm. We are not a claims company. We are not a travel agency. We do
        not file your claim for you. We do not review your specific case.
      </p>
      <p>
        We do not guarantee that you will get any payment, refund, or reply
        from an airline. Any amount shown is only what the rule may allow for
        the details you entered. It is not a promise you will get that amount.
      </p>
      <p>
        Rules change. Check the official regulation and your airline tariff
        before you file. The version date on this page shows when it was last
        checked. If your claim is high value, disputed, or complicated,
        consider getting independent legal advice. Read the full{" "}
        <a href="/disclaimer">disclaimer</a>.
      </p>
    </main>
  );
}
