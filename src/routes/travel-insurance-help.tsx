import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "Travel Insurance Help: Not Working or Claim Denied? | ReviewThenGo";
const DESCRIPTION =
  "Travel insurance not working, or a claim denied? Free plain steps to fix the problem, appeal a denial, and escalate to the ombudsman or regulator in Canada, the USA, Europe and the UK.";

const FAQ = [
  {
    q: "My travel insurance is not working. Where do I start?",
    a: "Work out which problem you have. If the policy will not activate, the app or claim portal will not accept your claim, or the insurer is not responding, start with our step by step fix page. If the insurer has already said no to your claim, go straight to the claim denied page, which covers how to appeal and where to escalate.",
  },
  {
    q: "What do I do if my travel insurance claim is denied?",
    a: "Read the denial reason carefully, check it against your policy wording, gather the evidence that answers it, and appeal to the insurer in writing. If the insurer still says no, or does not answer in time, escalate: the OmbudService for Life and Health Insurance in Canada, your state department of insurance in the USA, the Financial Ombudsman Service in the UK, or your national dispute body in Europe. None of these routes costs you a percentage of your claim.",
  },
  {
    q: "Does travel insurance cover a cancelled flight?",
    a: "It may, depending on your policy. Trip cancellation and interruption cover can pay costs the airline does not, such as prepaid hotels or tours, when the reason is one your policy lists. Separately, the airline itself may owe you a refund, rebooking, care or compensation under flight rules such as Canada's APPR, EU261, UK261 or US DOT rules. The two claims are different, and you may be able to make both for different losses.",
  },
];

export const Route = createFileRoute("/travel-insurance-help")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/travel-insurance-help",
      modified: "2026-12-12",
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Travel insurance help", path: "/travel-insurance-help" },
      ],
      faq: FAQ,
    }),
  component: TravelInsuranceHelp,
});

function TravelInsuranceHelp() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Travel insurance help</p>
        <h1>Travel insurance not working, or a claim denied?</h1>
        <p className="lede">
          Two different problems, two different fixes. If your policy, app or
          claim portal is not working, or the insurer has gone quiet, start
          with the fix page. If the insurer has already denied your claim,
          start with the appeal page. Both are free, and neither takes a
          percentage of anything you recover.
        </p>
      </div>
      <div className="wrap">
        <div className="tools">
          <div className="tool">
            <h3>How to fix travel insurance not working</h3>
            <p>
              Policy not activating, claim portal or app problems, insurer
              unreachable, missing documents, or coverage that does not respond
              the way you expected. What each problem usually means, and the
              steps to fix it in order.
            </p>
            <a className="btn" href="/travel-insurance-not-working">
              Fix the problem
            </a>
          </div>
          <div className="tool">
            <h3>Travel insurance claim denied: what to do</h3>
            <p>
              How to appeal a travel insurance claim, the common denial
              reasons, a copyable model appeal letter, an evidence checklist,
              and the escalation ladder in Canada, the USA, Europe and the UK.
            </p>
            <a className="btn" href="/travel-insurance-claim-denied">
              Appeal the denial
            </a>
          </div>
        </div>

        <h2 className="s">Flight problem as well?</h2>
        <p>
          A cancelled or delayed flight can create two separate claims. The
          airline may owe you a refund, rebooking, care or compensation under
          flight rules. Your travel insurance may cover other prepaid costs
          the airline does not pay, if your policy lists the reason. Making
          one claim does not replace the other, but you cannot be paid twice
          for the same loss.
        </p>
        <div className="btns">
          <a className="btn solid" href="/claim-checker">
            Check my flight, free
          </a>
          <a className="btn" href="/my-flight-was-cancelled">
            My flight was cancelled, what now?
          </a>
        </div>
        <p>
          New to claiming anything yourself? The{" "}
          <a href="/free-guide">free guide</a> walks through a flight claim
          step by step, with a model letter you can copy.
        </p>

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
          Pages checked Dec 12, 2026 against the OmbudService for Life and
          Health Insurance, the Financial Consumer Agency of Canada, the US
          National Association of Insurance Commissioners, the UK Financial
          Ombudsman Service and the European Commission. General information
          only, not legal advice. Your policy wording decides your claim.
        </p>
      </div>
    </main>
  );
}
