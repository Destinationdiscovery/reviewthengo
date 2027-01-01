import { useState } from "react";
import { PAGE_DATES } from "@/lib/page-dates";
import { trackClaimCta } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import PackDetailsForm from "@/components/site/PackDetailsForm";
import { isClaimPackCheckoutVisible } from "@/lib/stripe";
import WaitlistForm from "@/components/site/WaitlistForm";
import PricingTiers from "@/components/site/PricingTiers";
import { pageHead } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/site";
import toolsCss from "../tools.css?url";

const TITLE =
  "Airline Denied Your Claim? Denial Pack $29 Per Booking | ReviewThenGo";
const DESCRIPTION =
  "Airline said safety or outside control, or 30 days silence? Escalation letters, evidence checklist, regulator pack and deadline sheet. $29 per booking.";

export const Route = createFileRoute("/claim-pack")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/claim-pack",
      modified: PAGE_DATES["/claim-pack"],
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Claim Pack", path: "/claim-pack" },
      ],
    }),
  component: ClaimPackPage,
});

function ClaimPackPage() {
  const checkoutEnabled = isClaimPackCheckoutVisible();
  const [packInputs, setPackInputs] = useState<Record<string, unknown>>({});
  return (
    <main>
      <section className="pack-hero">
        <div className="wrap pack-hero-grid">
          <div>
            <p className="eyebrow">Europe · UK · Canada · USA</p>
            <h1 id="denial">
              Airline denied your claim? Do not accept the label.
            </h1>
            <p className="lede">
              For the denial moment: airline said safety or outside control, or
              30 days passed with no answer. Get escalation letters, evidence
              checklist, regulator pack and deadline sheet for the whole
              booking. $29 per booking. No percentage. No payout promised.
            </p>
            <div className="pack-chips">
              <span>8 documents</span>
              <span>PDF and editable DOCX</span>
              <span>No account</span>
              <span>Download after payment</span>
            </div>
            <div className="btns">
              <a
                className="btn solid"
                href="#build-pack"
                onClick={() => trackClaimCta("claim-pack-page", "claim-pack")}
              >
                Build my Denial Pack: $29 per booking
              </a>
              <a className="btn" href="/claim-checker">
                Check my flight free first
              </a>
            </div>
            <p className="hint">
              No payout promised. The airline decides your claim.
            </p>
          </div>
          <div className="pack-sample" aria-label="Sample Claim Pack contents">
            <div className="pack-letter">
              <strong>SAMPLE CLAIM LETTER</strong>
              <p>Dear Airline Claims Team,</p>
              <p>
                My flight was cancelled. Under the rule that covers this flight,
                compensation may apply per passenger.
              </p>
              <p>
                Flight, route, date, amount, deadline and where to send it are
                filled in for you.
              </p>
            </div>
            <p className="pack-price">$29 one time fee</p>
            <ul>
              <li>Personal claim letter</li>
              <li>2 follow-up letters</li>
              <li>Regulator complaint pack</li>
              <li>Deadline sheet and airline directory</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="s">Three ways to claim.</h2>
          <div className="tools">
            <div className="tool">
              <h3>Free guide</h3>
              <p>
                <strong>Free.</strong>
              </p>
              <p>
                Model letter with brackets. You fill it in and work out the
                rest.
              </p>
              <p>
                <a
                  className="btn"
                  href="/free-guide"
                  onClick={() => trackClaimCta("claim-pack-page", "free-guide")}
                >
                  Read the free guide
                </a>
              </p>
            </div>
            <div className="tool pack-hot">
              <h3>Denial and Escalation Pack</h3>
              <p>
                <strong>$29 per booking.</strong>
              </p>
              <p>
                Paperwork for denial or silence, for everyone on the booking.
                You send it. No percentage.
              </p>
              <p>On a EUR 600 claim, a claims company keeps about EUR 210.</p>
            </div>
            <div className="tool">
              <h3>Claims company</h3>
              <p>
                <strong>About 35%.</strong>
              </p>
              <p>
                They file and chase. If the airline pays, they keep about 35%.
              </p>
            </div>
          </div>
          <p className="note">
            Examples only. No amount is promised. The airline decides your
            claim.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="s">How it works.</h2>
          <div className="tools">
            <div className="tool">
              <h3>1. Answer questions</h3>
              <p>
                Where your flight started, what happened, and how late you
                arrived.
              </p>
            </div>
            <div className="tool">
              <h3>2. Download pack</h3>
              <p>
                PDF and editable DOCX straight after payment, plus emailed link.
              </p>
            </div>
            <div className="tool">
              <h3>3. Send letter</h3>
              <p>Use your airline official claim page named in your letter.</p>
            </div>
            <div className="tool">
              <h3>4. Follow up</h3>
              <p>Use escalation and regulator letters if ignored or refused.</p>
            </div>
          </div>
        </div>
      </section>

      <div id="build-pack">
        {checkoutEnabled ? (
          <PackDetailsForm onChange={setPackInputs} />
        ) : (
          <section className="band">
            <div className="wrap">
              <div id="waitlist">
                <WaitlistForm source="claim-pack" />
              </div>
            </div>
          </section>
        )}
      </div>
      <PricingTiers checkoutEnabled={checkoutEnabled} packInputs={packInputs} />

      <section className="band">
        <div className="wrap">
          <h2 className="s">What is inside.</h2>
          <p className="sub">
            8 documents, each in PDF and editable DOCX, plus complete pack in
            both formats. 18 files total. No account, no password, no
            subscription.
          </p>
          <div className="tools">
            <div className="tool">
              <h3>Send it</h3>
              <p>
                Denial reply letter, evidence checklist, deadline sheet, and
                airline claims directory for 41 airlines.
              </p>
            </div>
            <div className="tool">
              <h3>Chase it</h3>
              <p>
                Escalation letter if airline goes quiet, plus common refusal
                replies.
              </p>
            </div>
            <div className="tool">
              <h3>Escalate it</h3>
              <p>
                Final letter, regulator complaint pack, and one-page rule
                summary.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="s">Questions.</h2>
          <div className="faq-item">
            <h3>Why pay if the guide is free?</h3>
            <p>
              Guide gives you brackets to fill in. Pack fills paperwork in for
              your flight and adds follow-ups, regulator route, deadline date,
              and where to send it.
            </p>
          </div>
          <div className="faq-item">
            <h3>Does the pack guarantee payment?</h3>
            <p>
              No. We promise the documents, delivery, and a refund if we get the
              pack materially wrong or delivery fails. The airline decides your
              claim.
            </p>
          </div>
          <div className="faq-item">
            <h3>My USA flight was only delayed. Should I buy?</h3>
            <p>
              No. There is no fixed payment for a USA delay alone. Read the{" "}
              <a
                href="/free-guide#us"
                onClick={() => trackClaimCta("claim-pack-page", "free-guide")}
              >
                USA section of the free guide
              </a>{" "}
              first.
            </p>
          </div>
          <div className="faq-item">
            <h3>What if the airline refuses?</h3>
            <p>
              Use the refusal replies, final letter, then regulator complaint
              pack.
            </p>
          </div>
          <div className="faq-item">
            <h3>What about refunds and typos?</h3>
            <p>
              14-day refund if pack is faulty, materially wrong because of our
              error, or delivery fails. No refund after successful download for
              change of mind or airline refusal. Every document is editable
              DOCX, so you can fix your own details. Full{" "}
              <a href="/terms-of-sale">terms of sale</a>.
            </p>
          </div>
          <div className="faq-item">
            <h3>Do you file or review my case?</h3>
            <p>
              No. Questions about using the pack:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We cannot
              review your case or file for you. No Premium tier is sold.
            </p>
          </div>
        </div>
      </section>

      <section className="band pack-final">
        <div className="wrap">
          <h2 className="s">Ready to answer the denial?</h2>
          <p className="sub">
            Letter, follow-ups, deadline, regulator route. $29 one time fee. No
            percentage. No account.
          </p>
          <div className="btns">
            <a
              className="btn solid"
              href="#build-pack"
              onClick={() => trackClaimCta("claim-pack-page", "claim-pack")}
            >
              Build my Denial Pack: $29 per booking
            </a>
            <a className="btn" href="/claim-checker">
              Check my flight free first
            </a>
          </div>
          <p className="note">
            General information templates only, not legal advice and not a
            filing service. No payment is promised. Rules change. Read the{" "}
            <a href="/disclaimer">disclaimer</a> and{" "}
            <a href="/terms-of-sale">terms of sale</a>.
          </p>
        </div>
      </section>
    </main>
  );
}
