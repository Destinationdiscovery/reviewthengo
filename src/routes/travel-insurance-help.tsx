import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "Travel Insurance Help: Denied, Delayed, Documents, Missed Flight | ReviewThenGo";
const DESCRIPTION =
  "Travel insurance help in plain language: not working, claim denied, claim taking too long, documents checklist, pre-existing condition denied, and missed flight or trip interruption steps.";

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
  {
    q: "My travel insurance claim is taking too long. What can I do?",
    a: "Build a dated record, ask in writing what was received, what is missing, who is waiting, and the next decision date, then complain formally and ask for a final position. Escalate on your clock: Canada OLHI after the final position or 90 days of silence, UK Financial Ombudsman Service after the final response or 8 weeks, USA state department of insurance, Europe national dispute body or FIN-NET.",
  },
  {
    q: "What documents do I need for a travel insurance claim?",
    a: "Policy, claim form, itinerary, proof of payment, refund or credit records, and then the documents for your claim type: medical report and invoices, supplier cancellation statement, airline baggage or delay confirmation, receipts, and copies of everything you send. Our documents checklist breaks it down by claim type.",
  },
];

export const Route = createFileRoute("/travel-insurance-help")({
  // DORMANT Dec 19 2026: travel insurance removed from site flow until
  // board/checker/Claim Pack proven. Content below kept for re-adding:
  // delete this beforeLoad, restore nav/footer/sitemap links.
  beforeLoad: () => { throw redirect({ href: "/claim-checker", statusCode: 302 }); },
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
          Pick the problem you actually have. Policy or portal not working,
          claim denied, insurer gone quiet, documents missing, pre-existing
          condition dispute, or a missed flight. Each page is free, plain
          language, and takes no percentage of anything you recover.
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
          <div className="tool">
            <h3>Claim taking too long, or no response?</h3>
            <p>
              What to ask the insurer in writing, how to complain formally,
              and the escalation clocks in Canada, the USA, Europe and the UK.
            </p>
            <a className="btn" href="/travel-insurance-claim-taking-too-long">
              Chase the claim
            </a>
          </div>
          <div className="tool">
            <h3>What documents do I need?</h3>
            <p>
              Checklist by claim type: medical, cancellation, interruption,
              baggage, delay and missed connection. Gather proof before it
              disappears.
            </p>
            <a className="btn" href="/travel-insurance-claim-documents">
              Documents checklist
            </a>
          </div>
          <div className="tool">
            <h3>Pre-existing condition denied?</h3>
            <p>
              Stability clause, declaration disputes, what stable usually
              means, and the dated evidence that helps an appeal.
            </p>
            <a
              className="btn"
              href="/travel-insurance-pre-existing-condition-denied"
            >
              Appeal that denial
            </a>
          </div>
          <div className="tool">
            <h3>Missed flight or trip interrupted?</h3>
            <p>
              Airline first or travel insurance? Missed departure, missed
              connection, abandonment, cancellation and interruption, in the
              right order.
            </p>
            <a className="btn" href="/missed-flight-travel-insurance">
              Missed flight steps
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

        <ClaimPackCTA variant="compact" source="travel-insurance-help" body="Separate from any insurance claim: if the airline delayed or cancelled your flight, the Claim Pack is the airline claim letter, escalation letters and deadline sheet." />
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
