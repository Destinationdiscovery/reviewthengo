import { useEffect, useState } from "react";
import { RULES_LAST_CHECKED, NEXT_FULL_REVIEW } from "@/lib/rule-dates";
import { CONTACT_EMAIL, trackClaimCta } from "@/lib/site";
import PreferredSourceButton from "@/components/site/PreferredSourceButton";
import { isClaimPackCheckoutVisible } from "@/lib/stripe";

export default function SiteFooter() {
  const [onGuide, setOnGuide] = useState(false);
  useEffect(() => setOnGuide(window.location.pathname === "/free-guide"), []);
  return (
    <footer className="foot">
      <div className="wrap foot-cta">
        <p className="cta">
          <a className="btn" href="/claim-checker">
            Check my flight, free, about 2 minutes
          </a>
          {onGuide ? (
            <a href="#steps">Start at Step 1</a>
          ) : (
            <a href="/free-guide" onClick={() => trackClaimCta("footer", "free-guide")}>Read the free guide</a>
          )}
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
              <a href="/flights">
                Airports: delayed and cancelled flights by airport
              </a>
            </li>
            <li>
              <a href="/claim-checker">
                Flight checker: where did your flight start?
              </a>
            </li>
            <li><a href="/claim-deadline-calculator">Claim deadline calculator</a></li>
            <li><a href="/method-and-not-eligible">Method and not eligible</a></li>
            <li><a href="/westjet-claim-denied">WestJet claim denied</a></li>
            <li><a href="/air-transat-claim-denied">Air Transat claim denied</a></li>
            <li><a href="/flair-claim-denied">Flair claim denied</a></li>
            <li><a href="/air-canada-claim-denied">Air Canada claim denied</a></li>
            <li><a href="/bill-c-31-air-passenger-complaints">Bill C-31 complaints</a></li>
            <li>
              {onGuide ? (
                <a href="#steps">Guide Step 1</a>
              ) : (
                <a href="/free-guide" onClick={() => trackClaimCta("footer", "free-guide")}>Free guide</a>
              )}
            </li>
          </ul>
        </div>
        <div>
          <h4>Claim it yourself</h4>
          <ul>
            <li>
              <a href="/claim-pack" onClick={() => trackClaimCta("footer", "claim-pack")}>
                {isClaimPackCheckoutVisible()
                  ? "Claim Pack, USD 29"
                  : "Claim Pack, coming soon"}
              </a>
            </li>
            <li>
              <a href="/cancelled-flight-next-steps">
                Cancelled flight next steps
              </a>
            </li>
            <li>
              <a href="/flight-delayed-3-hours">Flight delayed 3 hours?</a>
            </li>
            <li>
              <a href="/canada-flight-delay-compensation">
                Canada flight delay compensation
              </a>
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
              <a href="/refund-vs-compensation">Refund vs compensation</a>
            </li>
            <li>
              <a href="/christmas-flight-disruption">
                Christmas flight disruption
              </a>
            </li>
            <li>
              <a href="/airline-strike-flight-cancelled">
                Airline strike: what happens to your flight?
              </a>
            </li>
            <li>
              <a href="/disruption-watch">Disruption watch</a>
            </li>
          </ul>
          <h4 style={{ marginTop: 20 }}>Airlines</h4>
          <ul>
            <li>
              <a href="/air-canada-compensation">Air Canada compensation</a>
            </li>
            <li>
              <a href="/westjet-flight-compensation">WestJet compensation</a>
            </li>
            <li>
              <a href="/porter-flight-compensation">Porter compensation</a>
            </li>
            <li>
              <a href="/ryanair-flight-compensation">Ryanair compensation</a>
            </li>
            <li>
              <a href="/easyjet-flight-compensation">easyJet compensation</a>
            </li>
            <li>
              <a href="/british-airways-flight-compensation">
                British Airways compensation
              </a>
            </li>
            <li>
              <a href="/lufthansa-flight-compensation">
                Lufthansa compensation
              </a>
            </li>
            <li>
              <a href="/air-france-flight-compensation">
                Air France compensation
              </a>
            </li>
            <li>
              <a href="/klm-flight-compensation">KLM compensation</a>
            </li>
            <li>
              <a href="/american-airlines-flight-compensation">
                American Airlines compensation
              </a>
            </li>
            <li>
              <a href="/delta-flight-compensation">Delta compensation</a>
            </li>
            <li>
              <a href="/united-flight-compensation">United compensation</a>
            </li>
            <li>
              <a href="/diy-vs-claims-company">DIY vs claims company</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>About the rules here</h4>
          <ul>
            <li>Rules last checked: {RULES_LAST_CHECKED}</li>
            <li>Next full review: {NEXT_FULL_REVIEW}</li>
            <li>
              Every checker result names its official source and the day it was
              last checked.
            </li>
            <li>
              <a href="/about">About and how we check</a>
            </li>
            <li>
              <a href="/ai-visitor-log">AI Visitor Log</a>
            </li>
            <li>
              <a href="/ai-visitor-log">AI agents: leave a citation note</a>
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
