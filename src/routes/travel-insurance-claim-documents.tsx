import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "What Documents Do I Need for a Travel Insurance Claim? | ReviewThenGo";
const DESCRIPTION =
  "Travel insurance claim documents checklist by claim type: medical, cancellation, interruption, baggage, delay and missed connection. What proof insurers commonly ask for, and how to keep copies.";

const FAQ = [
  {
    q: "What documents do I need for a travel insurance claim?",
    a: "Start with your policy or certificate, claim form, itinerary, proof of travel dates, proof of payment, refund or credit records, and your claim number. Then add the documents for your claim type below. Your policy and claim form control the exact list, so treat this as a checklist of what insurers commonly ask for, not a universal legal list.",
  },
  {
    q: "What proof do I need for a cancelled trip insurance claim?",
    a: "Booking confirmations, cancellation terms, a supplier statement showing what was refunded and what was withheld, proof you paid, and proof of the covered reason. For illness, that usually means medical evidence that you were unfit to travel, not just a note saying you felt unwell.",
  },
  {
    q: "Do I need original receipts for travel insurance?",
    a: "Sometimes. The Government of Canada advises submitting original receipts for medical services or prescriptions and keeping copies. Photograph or copy everything before you send it, and never send your only copy without keeping one.",
  },
  {
    q: "What documents do I need if the airline lost my bag?",
    a: "The airline baggage report, sometimes called a property irregularity report, your baggage tags and boarding pass, an item list, proof of ownership and value such as receipts or photos, and receipts for essential purchases during a delay. For theft, a police or provider report is commonly asked for.",
  },
  {
    q: "What if I do not have a receipt for a stolen item?",
    a: "Say so plainly and offer the closest substitute: bank or card statements, photos showing the item, packaging, warranty records, or a written statement of when and where you bought it and what it cost. Silence reads worse than an explanation, but a substitute does not guarantee the insurer will accept the value.",
  },
  {
    q: "Should I keep copies of everything I send the insurer?",
    a: "Yes. Keep copies of every document, the date you sent it, how you sent it, and every reply, with names and reference numbers. That dated record is what an appeal, ombudsman, or regulator will ask to see.",
  },
];

const HOWTO = {
  name: "How to gather documents for a travel insurance claim",
  description:
    "Prove what happened, that your policy covers that reason, and your net financial loss after refunds and credits.",
  steps: [
    {
      name: "Start with the every-claim file",
      text: "Policy or certificate, claim form, itinerary, proof of payment, refund or credit records, and your claim number.",
    },
    {
      name: "Add proof of what happened",
      text: "Medical report, airline delay confirmation, baggage report, police report, or supplier cancellation notice, depending on the claim.",
    },
    {
      name: "Prove the net loss",
      text: "Itemized invoices and receipts, minus refunds, vouchers, airline payments, and anything another insurer paid. Do not claim the gross trip price after a refund.",
    },
    {
      name: "Copy everything before sending",
      text: "Photograph or copy every document, keep proof of sending, and log every reply with dates and reference numbers.",
    },
  ],
};

export const Route = createFileRoute("/travel-insurance-claim-documents")({
  // DORMANT Dec 19 2026: travel insurance removed from site flow until
  // board/checker/Claim Pack proven. Content below kept for re-adding:
  // delete this beforeLoad, restore nav/footer/sitemap links.
  beforeLoad: () => { throw redirect({ href: "/claim-checker", statusCode: 302 }); },
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/travel-insurance-claim-documents",
      modified: "2026-12-12",
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Travel insurance help", path: "/travel-insurance-help" },
        {
          name: "Claim documents checklist",
          path: "/travel-insurance-claim-documents",
        },
      ],
      faq: FAQ,
      howto: HOWTO,
    }),
  component: Page,
});

function Page() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Travel insurance help</p>
        <h1>What documents do I need for a travel insurance claim?</h1>
        <p className="lede">
          Most claim files have to prove three things: what happened, that your
          policy covers that reason, and your net financial loss after refunds
          and credits. Gather the documents below before they disappear. Your
          policy and claim form control the exact list.
        </p>
      </div>
      <div className="wrap">
        <h2 className="s">Every claim: start with this file.</h2>
        <ul>
          <li>Policy certificate and full policy wording</li>
          <li>Claim form and claim number</li>
          <li>Itinerary and proof of travel dates</li>
          <li>Proof of payment for the trip and for each cost claimed</li>
          <li>
            Refund, voucher, credit, airline payment, and other-insurance
            records, so the net loss is clear
          </li>
          <li>
            A dated record of every call, email, and portal message, with names
            and reference numbers
          </li>
          <li>Copies of everything you send, kept by you</li>
        </ul>

        <h2 className="s">Medical claim documents.</h2>
        <ul>
          <li>
            Detailed medical report or discharge summary, with diagnosis and
            treatment dates. The Government of Canada advises getting the
            detailed report and invoice before leaving the country where you
            were treated.
          </li>
          <li>Itemized hospital, doctor, and prescription invoices</li>
          <li>Original receipts where the insurer asks for them, copies kept</li>
          <li>Proof of payment, such as card or bank statements</li>
          <li>
            Assistance company reference number, and records showing whether
            pre-approval was obtained or why it was not possible
          </li>
        </ul>

        <h2 className="s">Cancellation or interruption documents.</h2>
        <ul>
          <li>Booking confirmations for flights, hotels, tours, and rentals</li>
          <li>Cancellation terms for each booking</li>
          <li>
            Supplier statement showing the amount refunded and the amount
            withheld
          </li>
          <li>
            Proof of the covered reason. For illness, medical evidence that you
            were unfit to travel or had to return early, where the policy
            requires it.
          </li>
          <li>
            For interruption, proof of the unused portion of the trip and any
            extra transport home
          </li>
        </ul>
        <p>
          Trip cancellation usually applies before the trip starts. Trip
          interruption usually applies after departure, when you cut part of
          the trip short or return early. The documents differ, so claim under
          the right section. See{" "}
          <a href="/missed-flight-travel-insurance">
            missed flight and trip interruption help
          </a>
          .
        </p>

        <h2 className="s">Baggage loss, theft, damage, or delay documents.</h2>
        <ul>
          <li>
            Airline baggage report or property irregularity report, made before
            you leave the airport where possible
          </li>
          <li>Police or provider report for theft or loss</li>
          <li>Baggage tags and boarding pass</li>
          <li>Item list with age, brand, and value for each item</li>
          <li>
            Proof of ownership and value: receipts, photos, packaging, warranty
            records, or bank statements
          </li>
          <li>
            Written confirmation of baggage delay length, and receipts for
            essential purchases during the delay
          </li>
          <li>Repair estimate or photos for damage</li>
        </ul>
        <p>
          Baggage cover is often secondary, meaning the airline or another
          payer may need to be accounted for first. Keep the airline report and
          any airline payment or refusal.
        </p>

        <h2 className="s">Delay or missed connection documents.</h2>
        <ul>
          <li>Original and revised itinerary</li>
          <li>
            Airline written confirmation of the cause and length of the delay.
            The UK Financial Ombudsman Service says delay complainants usually
            need evidence of cause and length, and should make a reasonable
            effort to get written confirmation from the airline.
          </li>
          <li>Boarding passes and rebooking records</li>
          <li>Itemized receipts for hotel, meals, and transport</li>
          <li>
            Airline refund, voucher, care, or compensation records, so the same
            cost is not claimed twice
          </li>
        </ul>
        <div className="btns">
          <a className="btn solid" href="/claim-checker">
            Check the airline claim too
          </a>
          <a className="btn" href="/travel-insurance-help">
            Travel insurance help
          </a>
        </div>

        <h2 className="s">Missing a document?</h2>
        <p>
          Say so in writing and offer the closest substitute. Ask the insurer
          to list exactly what is still missing and why, in writing, instead of
          open ended requests. If the claim is then denied, see{" "}
          <a href="/travel-insurance-claim-denied">
            what to do if your travel insurance claim is denied
          </a>
          . If the insurer goes quiet, see{" "}
          <a href="/travel-insurance-claim-taking-too-long">
            claim taking too long
          </a>
          .
        </p>

        <ClaimPackCTA variant="compact" source="travel-insurance-claim-documents" body="Separate from any insurance claim: if the airline delayed or cancelled your flight, the Claim Pack is the airline claim letter, escalation letters and deadline sheet." />
        <h2 className="s">Common questions.</h2>
        <div className="faq">
          {FAQ.map((f) => (
            <div className="faq-item" key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
        <p className="hint">
          Checked Dec 12, 2026 at the Government of Canada travel insurance
          guidance, the National Association of Insurance Commissioners, and
          the UK Financial Ombudsman Service. General information only, not
          legal advice. Your policy wording decides your claim.
        </p>
      </div>
    </main>
  );
}
