import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import PackDetailsForm from "@/components/site/PackDetailsForm";
import { isClaimPackCheckoutVisible } from "@/lib/stripe";
import WaitlistForm from "@/components/site/WaitlistForm";
import PricingTiers from "@/components/site/PricingTiers";
import { pageHead } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/site";
import toolsCss from "../tools.css?url";

const TITLE = "Flight Compensation Claim Pack: USD 29 | ReviewThenGo";
const DESCRIPTION =
  "Prepare a personalised flight compensation claim letter, escalation letters and deadline sheet in PDF and DOCX. USD 29 one time. Premium coming soon.";

export const Route = createFileRoute("/claim-pack")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/claim-pack",
      modified: "2026-12-19",
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Claim Pack", path: "/claim-pack" },
      ],
    }),
  component: ClaimPackPage,
});

function ClaimPackPage() {
  // Buy buttons and the details form only exist when checkout is enabled.
  // Closed as well when this build has no payments token.
  const checkoutEnabled = isClaimPackCheckoutVisible();
  const [packInputs, setPackInputs] = useState<Record<string, unknown>>({});
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">The pack</p>
        <h1>The Claim Pack. USD 29.</h1>
        <p className="lede">
          The Claim Pack helps you prepare a flight delayed compensation claim
          yourself, wherever your flight started: Europe, the UK, Canada or
          the USA. You
          answer questions about your flight. You get a
          personalised letter, the escalation letters, the regulator pack and a
          deadline sheet. You send it. If the airline pays, the whole amount is
          yours. We take no percentage, ever.
        </p>
        <p className="lede">
          <strong>USA flights:</strong> there is no fixed payment for a delay
          alone. A USA pack is for a cancellation or significant change where
          you chose not to travel (refund), or for denied boarding. If your
          USA flight was only delayed, do not buy this pack for that delay;
          read the <a href="/free-guide#us">USA section of the free guide</a>{" "}
          first.
        </p>
        <p className="lede">
          Honest count: 6 letter fields (your name, airline, flight number,
          flight date, departure and destination) plus 3 eligibility answers
          (where your flight started, what happened, and how late you
          arrived; Europe and UK flights also need the flight distance).
          The eligibility questions sit below the letter fields, prefilled if
          you came from the checker, so checkout only starts when your flight
          may be eligible. Optional letter details are collapsed at the end
          of the form; skip any of them.
        </p>
        <p className="lede">
          <strong>
            {checkoutEnabled
              ? "Claim Pack: USD 29 one time. Premium is coming soon and not for sale."
              : "Claim Pack sales are opening soon. Premium is coming soon and not for sale."}
          </strong>{" "}
          {checkoutEnabled
            ? "Download your personalised PDF and editable DOCX after payment. General information templates only. The airline decides your claim."
            : "Public checkout stays closed until our delivery checks are complete. No payment is taken."}
        </p>
        <p className="hint">
          Checking flight status today? See{" "}
          <a href="/flight-status">delayed and cancelled flights today</a>.
          Not sure if you may be eligible for anything?{" "}
          <a href="/claim-checker">Check first, free, 2 minutes.</a> Ready to
          file now? <a href="/free-guide">Read the free guide</a>, it shows you
          how to file a claim yourself, step by step.
        </p>
        {!checkoutEnabled ? <div id="waitlist"><WaitlistForm source="claim-pack" /></div> : null}
      </div>

      <section className="band">
        <div className="wrap">
          <h2 className="s">What is in the pack.</h2>
          <p className="sub">
            1 pack, 8 documents, 18 files: each of the 8 documents below in
            PDF and editable DOCX (16 files), plus the complete pack in PDF
            and DOCX (2 files). No account, no password, no subscription.
          </p>
          <p className="sub">
            Free or paid? The <a href="/free-guide#model-letter">free guide</a>{" "}
            gives you a model letter with square brackets to fill in yourself,
            plus the steps and amounts. The pack is that work done from the
            details you enter below: the letter filled in for your flight,
            both escalation letters, the regulator pack, your deadline as a
            calendar date, and where to send it. Read the model letter first
            if you want to see the wording style before you pay.
          </p>
          <div className="tools">
            <div className="tool">
              <h3>Personalised claim letter</h3>
              <p>
                Written for your exact flight from the details you entered, with
                where to send it: your airline's official claim page.
              </p>
            </div>
            <div className="tool">
              <h3>Evidence checklist</h3>
              <p>
                What to attach, in what order, and what to do if a receipt or
                boarding pass is missing.
              </p>
            </div>
            <div className="tool">
              <h3>Escalation letter 1: no reply</h3>
              <p>
                What to send if the airline does not reply in time, or its
                first reply does not deal with your claim.
              </p>
            </div>
            <div className="tool">
              <h3>Escalation letter 2: final letter</h3>
              <p>
                The final letter before the regulator, if the airline refuses,
                offers less than the rule sets, or offers a voucher instead
                of money.
              </p>
            </div>
            <div className="tool">
              <h3>Regulator complaint pack</h3>
              <p>
                The complaint route for your country: EU national enforcement
                body, UK CAA, Canada CTA, or US DOT.
              </p>
            </div>
            <div className="tool">
              <h3>Deadline sheet, with airline directory</h3>
              <p>
                Your claim deadline as a calendar date where the rule sets
                one. Its appendix is the airline claims directory: official
                claim pages for 41 airlines, checked December 20, 2026, so
                you know where to send it. Your claim letter also names your
                airline&apos;s page where we could match it.
              </p>
            </div>
            <div className="tool">
              <h3>Common refusal replies</h3>
              <p>
                The most common refusal wordings for your rule, and the sourced
                reply to each.
              </p>
            </div>
            <div className="tool">
              <h3>One-page rule summary</h3>
              <p>
                A one page summary of the rule your pack relies on, with its
                official source and the date we last checked it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {checkoutEnabled ? (
        <section className="band" aria-label="Download, refund and support">
          <div className="wrap">
            <div className="card">
              <h2 className="s">Before you fill anything in.</h2>
              <ul>
                <li>
                  Download straight after payment, plus an emailed link valid
                  for 7 days and up to 5 downloads. Keep your own copy.
                </li>
                <li>
                  14-day refund if the pack is faulty, materially wrong
                  because of our error, or delivery fails. No refund after a
                  successful download for change of mind, and no refund
                  because an airline refuses your claim: no outcome is
                  promised. Full <a href="/terms-of-sale">terms of sale</a>.
                </li>
                <li>
                  Spotted a typo? Every document is also an editable DOCX, so
                  you can fix your own details before sending. If the error
                  is ours, email us within 14 days under the refund term
                  above.
                </li>
                <li>
                  Questions before or after buying:{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We
                  can help with using the pack; we cannot review your case or
                  file for you.
                </li>
              </ul>
            </div>
          </div>
        </section>
      ) : null}
      {checkoutEnabled ? <PackDetailsForm onChange={setPackInputs} /> : null}
      <PricingTiers checkoutEnabled={checkoutEnabled} packInputs={packInputs} />

      <section className="band">
        <div className="wrap">
          <h2 className="s">What a done-for-you service keeps.</h2>
          <div className="card">
            <table>
              <caption>
                Typical done-for-you claims service compared with the Claim Pack
              </caption>
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  <th scope="col">What it keeps</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Typical done-for-you claims service</td>
                  <td>
                    Around 35% of the payout, EUR 210 on a EUR 600 claim.
                  </td>
                </tr>
                <tr>
                  <td>ReviewThenGo Claim Pack</td>
                  <td>
                    USD 29 flat. No percentage,
                    ever.
                  </td>
                </tr>
              </tbody>
            </table>
            <p className="note">
              On a EUR 600 EU261 amount, a 35% fee would be EUR 210 of it. On
              a CAD 1,000 APPR amount, it would be CAD 350. No amount is
              promised. The airline decides your claim.
            </p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="s">Please read this.</h2>
          <div className="hint">
            <p>
              A ReviewThenGo Claim Pack is a do it yourself guide. It gives
              general information about flight delay, cancellation, denied
              boarding, and baggage rules in Europe, the UK, Canada, and the
              United States. It is not legal advice.
            </p>
            <p>
              ReviewThenGo is not a law firm. We are not a claims company. We
              are not a travel agency. We do not file your claim for you. We do
              not review your specific case.
            </p>
            <p>
              We do not guarantee that you will get any payment, refund, or
              reply from an airline. Any amount shown is only what the rule may
              allow for the details you entered. It is not a promise you will
              get that amount.
            </p>
            <p>
              Rules change. Check the official regulation and your airline
              tariff before you file. The version date on your pack shows when
              it was last checked. Read the full{" "}
              <a href="/disclaimer">disclaimer</a> and the{" "}
              <a href="/terms-of-sale">terms of sale and refund policy</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="s">What this is not.</h2>
          <p className="sub">
            Not a filing service. It does not decide whether you may be eligible
            for anything. It is not legal advice. It cannot promise payment.
          </p>
          <p className="sub">
            Meanwhile, the <a href="/free-guide">free guide</a> shows you how to
            file a claim yourself, with the steps, the evidence to gather, the
            amounts and deadlines by country, and what to do if the airline
            refuses or does not reply.
          </p>
        </div>
      </section>
    </main>
  );
}
