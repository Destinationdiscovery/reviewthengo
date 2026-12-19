import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "How to Fix Travel Insurance Not Working | ReviewThenGo";
const DESCRIPTION =
  "Travel insurance not working? Policy not activating, claim portal or app issues, insurer unreachable, missing documents or a denied claim. Step by step fixes and where to escalate in Canada, the USA, Europe and the UK.";

const FAQ = [
  {
    q: "How do I fix travel insurance that is not working?",
    a: "First name the problem. Check your policy number, effective dates and trip dates match. If the app or claim portal will not accept your claim, screenshot the error, then file by phone, email or mail instead and keep proof. If the insurer is not responding, put your complaint in writing to the insurer and ask for its final position. If it still does not answer, escalate to the ombudsman or regulator for your country. Every step is on this page, in order.",
  },
  {
    q: "Why is my travel insurance not covering me?",
    a: "Common reasons are a pre-existing condition exclusion or stability clause, an activity or destination your policy excludes, travelling against an official travel advisory, dates that do not match your trip, or information at purchase that was inaccurate or incomplete. Whether any of these applies depends on your policy wording and your facts, so read the exclusion the insurer relies on before you accept the answer.",
  },
  {
    q: "The claim portal or app will not accept my claim. What do I do?",
    a: "Do not let a portal decide your deadline. Screenshot the error with the date and time, note your policy and claim numbers, then submit the claim another way the insurer accepts, such as phone, email or mail, and keep proof you sent it. Claim time limits vary by policy. Canada's Financial Consumer Agency says most insurers set a limit, usually from 90 days to 12 months from the date of the loss or event, so check your policy and file as soon as you can.",
  },
  {
    q: "The insurer is not responding. How long do I wait?",
    a: "Put the complaint in writing and ask for the insurer's final position. In Canada, you can contact the OmbudService for Life and Health Insurance if you are not satisfied with the final position, or if the insurer has not responded within 90 days. In the UK, you can go to the Financial Ombudsman Service after a final response you disagree with, or after 8 weeks with no final response. In the USA, file a complaint with your state department of insurance. In Europe, write to the insurer first, then use your national dispute body.",
  },
  {
    q: "My claim was denied. Is that the end?",
    a: "No. A denial is the insurer's first answer, not the last word. Read the reason, check it against your policy, add the evidence that answers it, and appeal in writing. If the insurer holds its position, the ombudsman or regulator routes on this page are free and do not take a percentage. Our claim denied page has the appeal steps and a model letter you can copy.",
  },
];

const HOWTO = {
  name: "How to fix travel insurance not working",
  description:
    "Step by step: identify the problem, check policy dates and exclusions, file around a broken portal, complain to the insurer in writing, then escalate to the ombudsman or regulator.",
  steps: [
    {
      name: "Name the problem",
      text: "Decide which problem you have: policy not activating or dates that do not match, app or claim portal failure, insurer unreachable or not responding, missing documents, coverage that excludes your situation, or a claim already denied. Each has a different fix.",
    },
    {
      name: "Check the policy basics",
      text: "Confirm your policy number, the effective dates, your trip dates, who is named on the policy, and whether the destination and activities are covered. Check any pre-existing condition and stability clause wording.",
    },
    {
      name: "File around a broken portal",
      text: "Screenshot the error with date and time, then submit by phone, email or mail and keep proof you sent it. Check the claim deadline in your policy and do not let portal trouble use it up.",
    },
    {
      name: "Complain to the insurer in writing",
      text: "Send a written complaint with your policy and claim numbers, a dated record of calls and messages, the documents you have, and what you want the insurer to do. Ask for its final position in writing.",
    },
    {
      name: "Escalate if the insurer will not fix it",
      text: "Canada: OmbudService for Life and Health Insurance after the final position, or after 90 days with no response, plus your provincial regulator for conduct concerns. USA: your state department of insurance. UK: Financial Ombudsman Service after the final response or 8 weeks. Europe: your national dispute body, or FIN-NET for a cross-border complaint.",
    },
  ],
};

export const Route = createFileRoute("/travel-insurance-not-working")({
  // DORMANT Dec 19 2026: travel insurance removed from site flow until
  // board/checker/Claim Pack proven. Content below kept for re-adding:
  // delete this beforeLoad, restore nav/footer/sitemap links.
  beforeLoad: () => { throw redirect({ href: "/claim-checker", statusCode: 302 }); },
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/travel-insurance-not-working",
      modified: "2026-12-12",
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Travel insurance help", path: "/travel-insurance-help" },
        {
          name: "Travel insurance not working",
          path: "/travel-insurance-not-working",
        },
      ],
      faq: FAQ,
      howto: HOWTO,
    }),
  component: TravelInsuranceNotWorking,
});

function TravelInsuranceNotWorking() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Travel insurance help</p>
        <h1>How to fix travel insurance not working.</h1>
        <p className="lede">
          &ldquo;Not working&rdquo; usually means one of six things, and each
          has a different fix. Find yours below, work the steps in order, and
          keep everything in writing. If your claim has already been denied,
          go straight to{" "}
          <a href="/travel-insurance-claim-denied">
            what to do if your travel insurance claim is denied
          </a>
          .
        </p>
      </div>
      <div className="wrap">
        <h2 className="s">1. The policy will not activate, or the dates look wrong.</h2>
        <p>
          Check the basics first: your policy number, the effective dates, your
          actual trip dates, and who is named on the policy. Cover has to run
          for the whole time you are away, and a trip that starts before the
          effective date, or ends after the policy expires, can leave part of
          the trip uncovered. If the dates are wrong, contact the insurer or
          the seller before you travel and get the correction confirmed in
          writing. If you are already travelling, note the exact dates, keep
          your purchase confirmation, and raise it in your written complaint
          below.
        </p>

        <h2 className="s">2. The app or claim portal will not accept your claim.</h2>
        <p>
          A broken portal does not stop your claim deadline, so do not wait on
          it. Screenshot the error with the date and time showing. Then file
          another way the insurer accepts, by phone, email or mail, and keep
          proof you sent it. Claim time limits are set by your policy. The
          Financial Consumer Agency of Canada says most insurers set a limit,
          usually from 90 days to 12 months from the date of the loss or
          event. Check your policy for your limit and file as soon as you can.
        </p>

        <h2 className="s">3. The insurer is unreachable or not responding.</h2>
        <p>
          Stop relying on phone queues. Send a written complaint to the
          insurer with your policy and claim numbers, a dated record of every
          call and message, copies of your documents, and a clear statement of
          what you want it to do. Ask for its final position in writing. That
          final position letter is the key that opens the ombudsman and
          regulator routes below, and silence past the time limits there opens
          them too.
        </p>

        <h2 className="s">4. Documents are missing, or the insurer keeps asking for more.</h2>
        <p>
          You generally have to show a financial loss from a covered event, so
          evidence is where claims are won and lost. Depending on the claim,
          that can mean a police report, an airline report for lost baggage or
          a delay, written confirmation of delay length, receipts, proof of
          ownership and value, medical reports and invoices. If a document
          does not exist, say so in writing and offer the closest substitute,
          such as bank or card statements, photos, or a written statement of
          what happened. Ask the insurer to list exactly what is still missing
          and why, in writing, instead of open ended requests.
        </p>

        <h2 className="s">5. The coverage does not respond the way you expected.</h2>
        <p>
          This is usually an exclusion doing its work. The common ones:
        </p>
        <ul>
          <li>
            <strong>Pre-existing conditions.</strong> Many policies exclude
            claims linked to a condition you had before buying, unless it was
            declared and covered, and Canadian policies often add a stability
            clause: no change in the condition, symptoms or medication during
            a set period before the trip. The Government of Canada advises
            getting written agreement that your condition is covered.
          </li>
          <li>
            <strong>Activities and destinations.</strong> Winter sports,
            scuba diving, mountaineering, bungee jumping, quad bikes and
            mopeds are commonly excluded or need an add-on. Some regions are
            excluded entirely.
          </li>
          <li>
            <strong>Travel advisories.</strong> Many policies will not cover
            travel to a place under an official &ldquo;avoid all travel&rdquo;
            or &ldquo;avoid all non-essential travel&rdquo; advisory.
          </li>
          <li>
            <strong>Alcohol and drugs.</strong> Most policies do not cover
            events that happen after excessive alcohol or recreational drug
            use.
          </li>
          <li>
            <strong>Inaccurate information.</strong> If the information given
            at purchase was inaccurate or incomplete, including health
            questions, the insurer may reduce or refuse a claim, and in some
            cases treat the policy as invalid.
          </li>
        </ul>
        <p>
          Whether an exclusion actually applies depends on your policy wording
          and your facts. Read the exact clause the insurer relies on. If the
          wording does not clearly cover your situation, that is worth an
          appeal, and the next page shows how.
        </p>

        <h2 className="s">6. The claim was denied.</h2>
        <p>
          A denial is a first answer, not the last word. The appeal steps, the
          common denial reasons, a model appeal letter and the escalation
          ladder are on{" "}
          <a href="/travel-insurance-claim-denied">
            travel insurance claim denied: what to do
          </a>
          .
        </p>

        <h2 className="s">If the insurer will not fix it: where to escalate.</h2>
        <p>
          <strong>Canada.</strong> Complain to the insurer first and ask for
          its final position in writing. If you are not satisfied, or the
          insurer has not responded within 90 days, contact the{" "}
          <a href="https://olhi-oap.ca/en/complaints/">
            OmbudService for Life and Health Insurance (OLHI)
          </a>
          , a free and independent complaint review service. Alberta
          government guidance directs travel, life, accident and sickness
          complaints to OLHI, so confirm your insurer is within its mandate.
          OLHI can ask the insurer to reconsider; it cannot order a payment.
          You can also contact your provincial or territorial insurance
          regulator about conduct or licensing concerns. In Quebec, residents
          are directed to the Autorit&eacute; des march&eacute;s financiers.
          The federal Financial Consumer Agency of Canada publishes the steps
          but does not resolve individual complaints.
        </p>
        <p>
          <strong>USA.</strong> Try the insurer first, then file a complaint
          with your state department of insurance. The{" "}
          <a href="https://content.naic.org/consumer/how-to-file-complaint">
            National Association of Insurance Commissioners
          </a>{" "}
          explains the route and links to each state department. State
          departments can investigate unfair delays or denials for free, and
          the process and deadlines vary by state.
        </p>
        <p>
          <strong>UK.</strong> Make a formal complaint to the insurer, or to
          the broker if you bought through one. If you disagree with the final
          response, or there is no final response within 8 weeks, take the
          complaint to the{" "}
          <a href="https://www.financial-ombudsman.org.uk/consumers/complaints-can-help/insurance/travel-insurance">
            Financial Ombudsman Service
          </a>{" "}
          within 6 months of the date on the final response. It is free, and
          you do not need a lawyer or a claims company.
        </p>
        <p>
          <strong>Europe.</strong> Write to the insurer first. If that fails,
          use your national dispute resolution body, such as a financial
          ombudsman or arbiter. For a complaint against an insurer in another
          EEA country, the European Commission&apos;s{" "}
          <a href="https://finance.ec.europa.eu/consumer-finance-and-payments/retail-financial-services/financial-dispute-resolution-network-fin-net/make-complaint-about-financial-service-provider-another-eea-country_en">
            FIN-NET network
          </a>{" "}
          can help out of court, usually free or low cost.
        </p>

        <h2 className="s">Flight cancelled too?</h2>
        <p>
          Insurance is only half the picture after a flight disruption. The
          airline may separately owe you a refund, rebooking, care or
          compensation. Check that claim too, and do not let either deadline
          pass while you chase the other.
        </p>
        <div className="btns">
          <a className="btn solid" href="/claim-checker">
            Check my flight, free
          </a>
          <a className="btn" href="/travel-insurance-claim-denied">
            My claim was denied
          </a>
        </div>

        <ClaimPackCTA variant="compact" source="travel-insurance-not-working" body="Separate from any insurance claim: if the airline delayed or cancelled your flight, the Claim Pack is the airline claim letter, escalation letters and deadline sheet." />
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
          Checked Dec 12, 2026 at the OmbudService for Life and Health
          Insurance, the Financial Consumer Agency of Canada, the Government
          of Canada travel insurance guidance, the National Association of
          Insurance Commissioners, the UK Financial Ombudsman Service, GOV.UK
          and the European Commission. General information only, not legal
          advice. Your policy wording decides your claim.
        </p>
      </div>
    </main>
  );
}
