import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE =
  "Travel Insurance Pre-Existing Condition Denied: How to Appeal | ReviewThenGo";
const DESCRIPTION =
  "Claim denied for a pre-existing condition or stability clause? What stable usually means, what evidence helps an appeal, what to ask the insurer in writing, and where to escalate.";

const FAQ = [
  {
    q: "Why was my travel insurance claim denied for a pre-existing condition?",
    a: "Common reasons are that the condition was not declared, the policy definition of pre-existing covers it, a stability clause was not met because the condition, symptoms, medication, treatment, or investigations changed during the stability period, or the insurer says the claimed event is linked to the earlier condition. The exact clause and dates decide it, so ask for both in writing.",
  },
  {
    q: "What does stable mean in travel insurance?",
    a: "It means whatever your policy defines. In Canada, a stability clause commonly requires no changes to the medical condition and no new conditions, symptoms, or medications during a set period before the trip. Feeling fine is not the test. A medication change, new symptom, referral, test, or pending investigation may matter if the wording says so.",
  },
  {
    q: "I forgot to declare a medical condition. Is my travel insurance void?",
    a: "Not automatically everywhere, and the answer differs by country and policy. GOV.UK warns that failing to declare a condition or pending treatment may invalidate cover. In the UK, the Ombudsman looks at whether you took reasonable care not to misrepresent, and what the insurer would have done if it had known. In Canada, ask about any compassion clause and change of health clause. Get the insurer's reasoning in writing before accepting that the whole policy is gone.",
  },
  {
    q: "Do I have to tell my insurer if my medication changes before I travel?",
    a: "Check your policy. Many policies require you to report a change in health, medication, symptoms, treatment, or a new investigation before departure, and a change can break a stability clause. If in doubt, tell the insurer in writing before you travel and keep the reply.",
  },
  {
    q: "How do I appeal a pre-existing condition denial?",
    a: "Ask for the exact clause, the definitions of pre-existing and stable, the stability period, the declaration questions and answers relied on, the medical records relied on, and the factual change the insurer says occurred. Then answer those points with dated evidence: application or screening record, written confirmation of cover, prescription history, and a doctor letter that addresses the policy definition and the dates in dispute.",
  },
];

const HOWTO = {
  name: "How to appeal a pre-existing condition denial",
  description:
    "Get the clause and dates in writing, test them against your records, then appeal with dated medical evidence.",
  steps: [
    {
      name: "Ask for the exact basis",
      text: "Exact clause, definitions, stability period, declaration record, medical records relied on, and the change the insurer says occurred.",
    },
    {
      name: "Build the dated timeline",
      text: "Diagnosis dates, medication and symptom history, referrals, tests, treatment changes, purchase date, and travel dates.",
    },
    {
      name: "Get evidence that answers the definition",
      text: "Doctor letter addressing the policy definition and dates, prescription history, screening record, and any written confirmation of cover.",
    },
    {
      name: "Appeal, then escalate",
      text: "Appeal in writing and ask for a final position. Then use the ombudsman or regulator route for your country.",
    },
  ],
};

export const Route = createFileRoute(
  "/travel-insurance-pre-existing-condition-denied",
)({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/travel-insurance-pre-existing-condition-denied",
      modified: "2026-12-12",
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Travel insurance help", path: "/travel-insurance-help" },
        {
          name: "Pre-existing condition denied",
          path: "/travel-insurance-pre-existing-condition-denied",
        },
      ],
      faq: FAQ,
      howto: HOWTO,
    }),
  component: Page,
});

function Page() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Travel insurance help</p>
        <h1>Pre-existing condition denied: how to appeal.</h1>
        <p className="lede">
          These denials usually turn on definitions and dates, not simply on
          whether you had a condition. Get the exact clause, test it against
          your dated records, and answer it point by point. Nobody can promise
          an appeal will succeed, and a doctor letter only helps if it answers
          the policy definition in dispute.
        </p>
      </div>
      <div className="wrap">
        <h2 className="s">Step 1: ask the insurer for the exact basis, in writing.</h2>
        <ul>
          <li>The exact clause and the definitions of pre-existing and stable</li>
          <li>The stability period and the dates it covers</li>
          <li>The declaration questions and answers it relies on</li>
          <li>The medical records it relied on</li>
          <li>
            The factual change it says occurred: new symptom, medication
            change, referral, test, treatment change, or pending investigation
          </li>
          <li>
            How it links the claimed event to the earlier condition
          </li>
        </ul>
        <p>
          In the UK, also ask what the insurer would have done if the condition
          had been declared: charged more, imposed terms, or declined cover.
          The Ombudsman treats that as central to whether a misrepresentation
          was qualifying and what remedy fits.
        </p>

        <h2 className="s">Step 2: understand the stability clause.</h2>
        <p>
          The Government of Canada describes a stability clause as requiring,
          during the specified period before the trip, no changes to the
          medical condition and no new medical conditions, symptoms, or
          medications. There is no one universal stability period. Your policy
          sets it. Canada also advises getting written agreement that a
          condition is covered, and asking about a compassion clause, under
          which an inaccurate statement may not invalidate the entire policy,
          and a change of health clause.
        </p>
        <p>
          Do not define stable as feeling fine. A dose change, a new
          prescription, a referral you are waiting on, or a test result pending
          can matter if the wording captures it. Equally, a routine refill at
          the same dose is not automatically a change. The wording and the
          dated record decide.
        </p>

        <h2 className="s">Step 3: build the dated timeline.</h2>
        <ul>
          <li>When the condition was first diagnosed</li>
          <li>What you declared, and when, including any screening record</li>
          <li>Any written confirmation that the condition was covered</li>
          <li>
            Medication, symptom, treatment, referral, and investigation history
            across the stability period
          </li>
          <li>Purchase date, departure date, and the claimed event date</li>
          <li>
            Records that separate the claimed event from the earlier condition,
            if they are genuinely separate
          </li>
        </ul>
        <p>
          Useful evidence includes the application or screening record,
          prescription history with dates, and a doctor letter that addresses
          diagnosis dates and whether medication, symptoms, treatment,
          referrals, or investigations changed during the stability period.
          Ask the doctor to answer the policy definition, not to write a
          general support letter.
        </p>
        <p>
          Do not withhold medical records just because the condition seems
          unrelated. You can ask why records are relevant and what period is
          needed, but refusing can leave the insurer unable to assess the
          claim, and that refusal can become the reason for denial.
        </p>

        <h2 className="s">Step 4: appeal, then escalate.</h2>
        <p>
          Appeal in writing using the structure on{" "}
          <a href="/travel-insurance-claim-denied">
            travel insurance claim denied: what to do
          </a>
          , attach the timeline and evidence, and ask for a final position
          letter. Gather documents using the{" "}
          <a href="/travel-insurance-claim-documents">
            claim documents checklist
          </a>
          .
        </p>
        <p>
          <strong>Canada:</strong> OmbudService for Life and Health Insurance
          after the final position, or after 90 days with no response. It can
          ask the insurer to reconsider and cannot order payment. Provincial
          regulator for conduct concerns, Autorit&eacute; des march&eacute;s
          financiers in Quebec.
        </p>
        <p>
          <strong>UK:</strong> Financial Ombudsman Service after the final
          response, or after 8 weeks with none, within 6 months of the final
          response date. GOV.UK and Travel Aware both stress declaring
          conditions and pending tests, and updating the list before each
          trip, so expect the declaration record to be examined closely.
        </p>
        <p>
          <strong>USA:</strong> state department of insurance. Pre-existing
          conditions are a common exclusion and every policy differs, so the
          state route and your wording matter more than any national rule.
        </p>
        <p>
          <strong>Europe:</strong> national dispute body, or FIN-NET for a
          cross-border EEA complaint after writing to the insurer first.
        </p>
        <div className="btns">
          <a className="btn solid" href="/travel-insurance-claim-denied">
            Appeal steps and model letter
          </a>
          <a className="btn" href="/travel-insurance-help">
            Travel insurance help
          </a>
        </div>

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
          Checked Dec 12, 2026 at the Government of Canada travel insurance
          guidance, the Financial Consumer Agency of Canada, GOV.UK, Travel
          Aware, the National Association of Insurance Commissioners, and the
          UK Financial Ombudsman Service. General information only, not legal
          or medical advice. Your policy wording and records decide the claim.
        </p>
      </div>
    </main>
  );
}
