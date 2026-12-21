import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import PackDetailsForm from "@/components/site/PackDetailsForm";
import { isClaimPackCheckoutVisible } from "@/lib/stripe";
import WaitlistForm from "@/components/site/WaitlistForm";
import PricingTiers from "@/components/site/PricingTiers";
import { pageHead } from "@/lib/seo";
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
          Only 6 required fields write your letter: your name, airline,
          flight number, flight date, departure and destination. The
          eligibility questions from the free checker sit below them,
          prefilled if you came from the checker, and optional letter
          details are tucked away in case you want them printed.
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
            1 pack, 8 documents, 18 files: every document in PDF and editable
            DOCX, plus the complete pack in PDF and DOCX. No account, no
            password, no subscription.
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
              <h3>Escalation letters</h3>
              <p>What to send if the airline refuses or does not reply.</p>
            </div>
            <div className="tool">
              <h3>Regulator complaint pack</h3>
              <p>
                The complaint route for your country: EU national enforcement
                body, UK CAA, Canada CTA, or US DOT.
              </p>
            </div>
            <div className="tool">
              <h3>Deadline sheet</h3>
              <p>
                Your claim deadline as a calendar date where the rule sets one,
                plus an appendix directory of official airline claim pages.
              </p>
            </div>
            <div className="tool">
              <h3>Airline claims directory</h3>
              <p>
                Where to send it: official claim pages for 41 airlines,
                checked December 20, 2026, in the deadline sheet appendix.
                Your claim letter names your airline's page.
              </p>
            </div>
            <div className="tool">
              <h3>What the airline will say</h3>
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
