import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { goToCheckout, isCheckoutLive } from "@/lib/stripe";
import toolsCss from "../tools.css?url";

const TITLE =
  "The Claim Pack, $29. You Send It. You Keep It All. | ReviewThenGo";
const DESCRIPTION =
  "The ReviewThenGo Claim Pack, $29, helps you claim flight compensation yourself: a personalised letter, escalation letters, the regulator pack and a deadline sheet. You send it, you keep the whole amount.";

export const Route = createFileRoute("/claim-pack")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/claim-pack",
      modified: "2026-12-09",
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Claim Pack", path: "/claim-pack" },
      ],
    }),
  component: ClaimPackPage,
});

function ClaimPackPage() {
  const [product, setProduct] = useState<"pack" | "guide">("pack");
  const [agreed, setAgreed] = useState(false);
  const [euConsent, setEuConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!agreed) return;
    // Sends the buyer to the Stripe Payment Link. When no link is
    // configured yet, goToCheckout returns false and we show the preview
    // message instead, taking no payment.
    if (!goToCheckout(product)) setSubmitted(true);
  }

  const price = product === "pack" ? "$29 CAD, one time" : "$9 CAD, one time";

  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">The pack</p>
        <h1>The Claim Pack. $29. You send it. You keep it all.</h1>
        <p className="lede">
          This pack helps you claim flight compensation yourself. We do not send
          it for you, you keep it all. You answer 8 to 10 questions about your
          flight. You get a personalised letter, the escalation letters, the
          regulator pack and a deadline sheet. You send it. If the airline pays,
          the whole amount is yours. We take no percentage, ever.
        </p>
        <p className="lede">
          <strong>$29 CAD per claim, one time.</strong> One flight, up to 4
          passengers on the same booking. Launch price $19 for the first 100
          buyers, then $29.
        </p>
        <p className="hint">
          Not sure if you may be eligible for anything?{" "}
          <a href="/claim-checker">Check first, free, 2 minutes.</a> Bought the
          flight-delay money guide in the last 30 days? Your pack is $20, not
          $29.
        </p>
      </div>

      <section className="band">
        <div className="wrap">
          <h2 className="s">What is in the pack.</h2>
          <p className="sub">
            1 pack, 7 documents, 3 letters, 1 deadline sheet, PDF plus web
            checklist, delivered by email and on screen after payment, no
            account, no password, no subscription.
          </p>
          <div className="tools">
            <div className="tool">
              <h3>Personalised claim letter</h3>
              <p>
                Written for your exact flight, using the official form and the
                details you entered.
              </p>
            </div>
            <div className="tool">
              <h3>Escalation letters</h3>
              <p>What to send if the airline refuses or does not reply.</p>
            </div>
            <div className="tool">
              <h3>Regulator pack</h3>
              <p>
                The complaint route for your country, CTA, UK CAA, EU national
                enforcement body, or US DOT.
              </p>
            </div>
            <div className="tool">
              <h3>Deadline sheet</h3>
              <p>
                Your claim deadline as a calendar date, and what to do before
                it.
              </p>
            </div>
          </div>
        </div>
      </section>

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
                    Around 35% of the payout, 390 euros on a 600 euro claim.
                  </td>
                </tr>
                <tr>
                  <td>ReviewThenGo Claim Pack</td>
                  <td>
                    $29 CAD once. No extra fee, ever. All 600 euros, if the
                    airline pays.
                  </td>
                </tr>
              </tbody>
            </table>
            <p className="note">
              On a $1,000 CAD APPR claim, a 35% fee is $350. The pack costs $29
              once.
            </p>
          </div>
        </div>
      </section>

      <section className="band" id="checkout">
        <div className="wrap">
          <h2 className="s">Get the pack or the guide.</h2>
          {isCheckoutLive() ? (
            <p className="sub">
              Payment is taken securely by Stripe. You are buying a do it
              yourself guide. You file your own claim.
            </p>
          ) : (
            <p className="sub">
              Checkout is not live yet. This preview takes no payment and sends
              nothing. The Claim Pack and the Money Guide are not for sale yet.
            </p>
          )}
          <form className="card tool-form" onSubmit={onSubmit} noValidate>
            <div className="field">
              <label htmlFor="cp-product">Choose a product</label>
              <select
                id="cp-product"
                value={product}
                onChange={(e) => setProduct(e.target.value as "pack" | "guide")}
              >
                <option value="pack">
                  Claim Pack, $29 CAD, one time (launch $19 for the first 100
                  buyers)
                </option>
                <option value="guide">Money Guide, $9 CAD, one time</option>
              </select>
            </div>
            <p className="note">
              <strong>Price: {price}.</strong>{" "}
              {product === "pack"
                ? "One flight, up to 4 passengers on the same booking."
                : "Credited in full toward the Claim Pack for 30 days, so the pack is $20, not $29."}
            </p>
            <div className="notice">
              <p>
                <strong>Please read this before you buy.</strong>
              </p>
              <p>
                A ReviewThenGo Claim Pack is a do it yourself guide. It gives
                general information about flight delay, cancellation, denied
                boarding, and baggage rules in Canada, the United States, and
                Europe. It is not legal advice.
              </p>
              <p>
                ReviewThenGo is not a law firm. We are not a claims company. We
                are not a travel agency. We do not file your claim for you. We
                do not review your specific case.
              </p>
              <p>
                We do not guarantee that you will get any payment, refund, or
                reply from an airline. Any amount shown is only what the rule
                may allow for the details you entered. It is not a promise you
                will get that amount.
              </p>
              <p>
                Rules change. Check the official regulation and your airline
                tariff before you file. The version date on your pack shows when
                it was last checked. Read the full{" "}
                <a href="/disclaimer">disclaimer</a>.
              </p>
            </div>
            <label className="choice">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />
              <span>
                I understand this pack is general information only, not legal
                advice. ReviewThenGo will not file my claim for me, and no
                payment, refund, or airline reply is guaranteed. I have read the
                disclaimer above.
              </span>
            </label>
            <label className="choice">
              <input
                type="checkbox"
                checked={euConsent}
                onChange={(e) => setEuConsent(e.target.checked)}
              />
              <span>
                For EU and UK buyers only: I expressly consent to immediate
                supply and download, and I acknowledge I will lose my 14-day
                right of withdrawal once supply begins.
              </span>
            </label>
            <p className="hint">
              You are buying a do it yourself guide. You file your own claim.
            </p>
            <div className="btns">
              <button className="btn solid" type="submit" disabled={!agreed}>
                {product === "pack"
                  ? "Build my Claim Pack, $29"
                  : "Get the guide, $9"}
              </button>
            </div>
            {submitted ? (
              <p className="form-error" role="status">
                Checkout is not live yet. No payment was taken and nothing was
                sent. The Claim Pack and the Money Guide are not for sale yet.
              </p>
            ) : null}
          </form>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="s">What this is not.</h2>
          <p className="sub">
            Not a filing service. It does not decide whether you may be eligible
            for anything. It is not legal advice. It cannot promise payment. You
            pay $29 whether the airline pays or not.
          </p>
          <p className="sub">
            Accuracy guarantee, factual errors only: if you find a factual error
            in the pack, email{" "}
            <a href="mailto:hello@reviewthengo.com">hello@reviewthengo.com</a>{" "}
            with the source. If the error is confirmed, we correct it and refund
            you in full. It does not cover the outcome of your claim, a change
            of mind, or a law change after the version date.
          </p>
        </div>
      </section>
    </main>
  );
}
