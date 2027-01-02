import { RULES_LAST_CHECKED, NEXT_FULL_REVIEW } from "@/lib/rule-dates";
import { CONTACT_EMAIL } from "@/lib/site";
import PreferredSourceButton from "@/components/site/PreferredSourceButton";

export default function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap cols">
        <div>
          <a className="mark" href="/">Review<span>Then</span>Go</a>
          <p>ReviewThenGo is a rules guide, not legal advice and not a claims company. We do not file, send or negotiate claims for you.</p>
          <p><a className="btn" href="/claim-pack#denial">Denied? Buy the Claim Pack, $29</a></p>
        </div>
        <div>
          <h4>Airlines</h4>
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
              Airline pages name the amounts and official airline claim link.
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
