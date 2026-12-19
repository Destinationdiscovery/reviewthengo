import { CONTACT_EMAIL } from "@/lib/site";
import PreferredSourceButton from "@/components/site/PreferredSourceButton";
import { isClaimPackCheckoutVisible } from "@/lib/stripe";

export default function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap foot-cta">
        <p className="cta">
          <a className="btn" href="/claim-checker">
            Check my flight, free, about 2 minutes
          </a>
          <a href="/free-guide">Read the free guide</a>
        </p>
      </div>
      <div className="wrap cols">
        <div>
          <a className="mark" href="/">
            Review<span>Then</span>Go
          </a>
          <p>
            ReviewThenGo is a rules guide, not legal advice and not a claims
            company. We do not file, send or negotiate claims for you.
          </p>
        </div>
        <div>
          <h4>Start here</h4>
          <ul>
            <li>
              <a href="/flight-status">
                Flight status: delayed and cancelled flights today
              </a>
            </li>
            <li>
              <a href="/claim-checker">Flight checker: where did your flight start?</a>
            </li>
            <li>
              <a href="/travel-insurance-help">Travel insurance help</a>
            </li>
            <li>
              <a href="/videos">Watch the short videos</a>
            </li>
            <li>
              <a href="/free-guide">Free guide</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Claim it yourself</h4>
          <ul>
            <li>
              <a href="/free-guide">Free guide</a>
            </li>
            <li>
              <a href="/claim-pack">{isClaimPackCheckoutVisible() ? "Claim Pack, USD 29" : "Claim Pack, coming soon"}</a>
            </li>
            <li>
              <a href="/claim-checker">Free claim check</a>
            </li>
            <li>
              <a href="/my-flight-was-cancelled">
                My flight was cancelled, what now?
              </a>
            </li>
            <li>
              <a href="/do-i-get-money-back-delayed-flight">
                Money back for a delayed flight?
              </a>
            </li>
            <li>
              <a href="/flight-status">Delayed and cancelled flights today</a>
            </li>
            <li>
              <a href="/christmas-flight-disruption">
                Christmas flight disruption
              </a>
            </li>
            <li>
              <a href="/disruption-watch">Disruption watch</a>
            </li>
            <li>
              <a href="/travel-insurance-help">Travel insurance help</a>
            </li>
            <li>
              <a href="/travel-insurance-not-working">
                Travel insurance not working?
              </a>
            </li>
            <li>
              <a href="/travel-insurance-claim-denied">
                Travel insurance claim denied?
              </a>
            </li>
            <li>
              <a href="/travel-insurance-claim-taking-too-long">
                Claim taking too long?
              </a>
            </li>
            <li>
              <a href="/travel-insurance-claim-documents">
                Claim documents checklist
              </a>
            </li>
            <li>
              <a href="/travel-insurance-pre-existing-condition-denied">
                Pre-existing condition denied?
              </a>
            </li>
            <li>
              <a href="/missed-flight-travel-insurance">
                Missed flight, airline or insurance?
              </a>
            </li>
            <li>
              <a href="/videos">Watch the short videos</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>About the rules here</h4>
          <ul>
            <li>Rules last checked: 12 Dec 2026</li>
            <li>Next full review: first week of Jan 2027</li>
            <li>
              Every checker result names its official source and the day it was
              last checked.
            </li>
            <li>
              <a href="/about">About and how we check</a>
            </li>
            <li>
              <a href="/disclaimer">Disclaimer</a>
            </li>
            <li>
              <a href="/privacy-policy">Privacy</a>
            </li>
            <li>
              <a href="/terms-of-sale">Terms of sale and refund policy</a>
            </li>
            {CONTACT_EMAIL ? (
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
      <PreferredSourceButton />
    </footer>
  );
}
