import { useState } from "react";
import { trackClaimCta } from "@/lib/site";
import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import ExplainerVideo from "@/components/site/ExplainerVideo";
import toolsCss from "../tools.css?url";

const TITLE = "Travel Insurance Claim Denied: What to Do and How to Appeal | ReviewThenGo";
const DESCRIPTION =
  "What to do if your travel insurance claim is denied. Common denial reasons, how to appeal a travel insurance claim step by step, a model appeal letter, evidence checklist and where to escalate.";

const FAQ = [
  {
    q: "What do I do if my travel insurance claim is denied?",
    a: "Read the denial reason, check it against your policy wording, gather the evidence that answers it, and appeal to the insurer in writing, asking for a review and a final position letter. If the insurer still says no, escalate for free: the OmbudService for Life and Health Insurance in Canada, your state department of insurance in the USA, the Financial Ombudsman Service in the UK, or your national dispute body in Europe. A denial is a first answer, not the last word.",
  },
  {
    q: "How do I appeal a travel insurance claim?",
    a: "Write to the insurer, quote its denial reason in its own words, point to the policy wording you rely on, attach the evidence that answers the reason, state the amount you are claiming, and ask for a written final position. Keep proof you sent it and a dated record of every reply. The model appeal letter on this page gives you the structure.",
  },
  {
    q: "Why are travel insurance claims denied?",
    a: "Common reasons include a pre-existing condition exclusion or stability clause, health information not declared at purchase, an excluded activity or destination, travelling against an official advisory or medical advice, alcohol or drug exclusions, missing documents or proof of loss, and late notification. Whether a reason actually applies depends on your policy wording and your facts, which is why the exact clause matters.",
  },
  {
    q: "How long do I have to appeal or escalate?",
    a: "It depends on the country and your policy, so check both and write the dates down. In the UK, complain to the insurer first, then go to the Financial Ombudsman Service within 6 months of the final response, or after 8 weeks with no final response. In Canada, you can contact the OmbudService for Life and Health Insurance if you are not satisfied with the final position, or after 90 days with no response. In the USA, deadlines and process vary by state. Claim filing limits in policies vary too, so appeal as soon as you can.",
  },
  {
    q: "Is it worth appealing a denied travel insurance claim?",
    a: "Often, yes, because the appeal and the ombudsman or regulator routes are free and take no percentage. Appeals are strongest when the denial rests on missing evidence you can now supply, or on policy wording that does not clearly cover your situation. They are weakest when a clear exclusion squarely applies. Nobody can promise you an outcome, and any service that guarantees one is a warning sign.",
  },
  {
    q: "When does small claims court or a lawyer make sense?",
    a: "After the free routes, not before them. Court can make sense when the amount is large enough to justify the fee and your time, the insurer or ombudsman route has finished, and you have the documents to prove the loss and the cover. A lawyer can make sense for a large medical or repatriation claim. For a small claim, legal fees can quickly exceed what is at stake, so weigh the amount first. This page is general information, not legal advice.",
  },
];

const HOWTO = {
  name: "How to appeal a denied travel insurance claim",
  description:
    "Read the denial reason, check the policy wording, gather evidence, appeal in writing with a model letter, then escalate to the ombudsman or regulator if the insurer holds its position.",
  steps: [
    {
      name: "Read the denial reason",
      text: "Get the denial in writing. Note the exact reason and the policy clause the insurer relies on, plus any deadline it sets for an appeal.",
    },
    {
      name: "Check the policy wording",
      text: "Read the clause in full, including definitions and conditions. Decide whether it clearly covers your situation, or whether the insurer has stretched it, used the wrong clause, or missed a fact.",
    },
    {
      name: "Gather the evidence that answers the reason",
      text: "Medical reports, receipts, proof of ownership and value, police or airline reports, delay confirmation, booking records and a dated record of every contact with the insurer.",
    },
    {
      name: "Appeal in writing",
      text: "Quote the denial reason in the insurer's own words, cite the wording you rely on, attach the evidence, state the amount, and ask for a review and a written final position. Keep proof you sent it.",
    },
    {
      name: "Escalate if the insurer holds its position",
      text: "Canada: OmbudService for Life and Health Insurance, and your provincial regulator for conduct concerns. USA: state department of insurance. UK: Financial Ombudsman Service within 6 months of the final response or after 8 weeks. Europe: national dispute body or FIN-NET cross-border. Court is the last resort.",
    },
  ],
};

const MODEL_LETTER = `Subject: Appeal of denied travel insurance claim, policy [policy number], claim [claim number]

Dear [insurer claims or complaints team],

I am writing to appeal the denial of my claim dated [date of denial letter]. My policy number is [policy number] and my claim number is [claim number]. The claim is for [brief description, for example emergency medical treatment in (place) on (date), or trip cancellation costs of (amount)].

Your denial letter gave this reason: [quote the reason in the insurer's own words, including the policy clause it relies on].

I am asking you to review that decision, for these reasons:
1. [The policy wording point. For example: Section (x) covers (y), and the exclusion you cite applies only where (condition), which does not match my situation because (fact).]
2. [The evidence point. For example: I am enclosing (document), which shows (fact the denial said was missing).]
3. [Any process point. For example: I notified you on (date) by (phone or email), as shown in the enclosed record.]

The amount I am claiming is [amount and currency], made up of [list each cost]. I am enclosing copies of: [list each document].

Please review the claim again and send me your final position in writing, including the policy wording and evidence you rely on if you maintain the denial. Please confirm receipt of this appeal and give me a reference number and the date by which you will reply.

Yours faithfully,
[Your full name]
[Your address, email and phone number]`;

function CopyModelLetter() {
  const [copied, setCopied] = useState(false);
  async function copyLetter() {
    try {
      await navigator.clipboard.writeText(MODEL_LETTER);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  }
  return (
    <div>
      <pre
        style={{
          whiteSpace: "pre-wrap",
          overflowX: "auto",
          border: "1.5px solid currentColor",
          padding: "16px",
          fontSize: "0.92em",
          lineHeight: 1.55,
        }}
      >
        {MODEL_LETTER}
      </pre>
      <div className="btns">
        <button className="btn solid" type="button" onClick={copyLetter}>
          {copied ? "Letter copied" : "Copy the model appeal letter"}
        </button>
      </div>
      <p>
        If the copy button does not work in your browser, select the text above
        and copy it manually. Nothing you type into this page is sent or saved.
        You fill in the letter on your own device or in your own email.
      </p>
    </div>
  );
}

export const Route = createFileRoute("/travel-insurance-claim-denied")({
  // DORMANT Dec 19 2026: travel insurance removed from site flow until
  // board/checker/Claim Pack proven. Content below kept for re-adding:
  // delete this beforeLoad, restore nav/footer/sitemap links.
  beforeLoad: () => { throw redirect({ href: "/claim-checker", statusCode: 302 }); },
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/travel-insurance-claim-denied",
      modified: "2026-12-12",
      css: toolsCss,
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Travel insurance help", path: "/travel-insurance-help" },
        {
          name: "Travel insurance claim denied",
          path: "/travel-insurance-claim-denied",
        },
      ],
      faq: FAQ,
      howto: HOWTO,
      video: {
        name: "Travel insurance claim denied, how to appeal",
        description:
          "A 48 second explainer: read the exact denial reason and policy section, gather proof, write a calm point by point appeal, ask for the final decision in writing, then escalate to the ombudsman or regulator for your country.",
        uploadDate: "2026-12-12T12:00:00-05:00",
        duration: "PT48S",
        contentPath: "/videos/travel-insurance-claim-denied.mp4",
        thumbnailPath: "/videos/travel-insurance-claim-denied-poster.jpg",
      },
    }),
  component: TravelInsuranceClaimDenied,
});

function TravelInsuranceClaimDenied() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Travel insurance help</p>
        <h1>Travel insurance claim denied: what to do.</h1>
        <p className="lede">
          A denial is the insurer&apos;s first answer, not the last word. Read
          the reason, test it against your policy, answer it with evidence,
          and appeal in writing. If the insurer holds its position, free
          ombudsman and regulator routes exist in Canada, the USA, Europe and
          the UK, and none of them takes a percentage of your claim.
        </p>
      </div>
      <div className="wrap">
        <ExplainerVideo
          heading="Watch: travel insurance claim denied, how to appeal"
          src="/videos/travel-insurance-claim-denied.mp4"
          poster="/videos/travel-insurance-claim-denied-poster.jpg"
          label="Video: travel insurance claim denied, how to appeal"
          durationText="48 seconds"
          transcript="Travel insurance claim denied? Do not stop at the first no. Many denials come down to missing paperwork, a deadline, or a policy section that does not fit your facts. Read the denial letter, and find the exact reason and the policy section they used. Then gather your proof: receipts, medical notes, airline messages, booking confirmations, and a simple timeline of what happened. Write a short, calm appeal that answers that reason point by point, and attach the missing documents. Keep copies of everything you send. If the insurer still says no, ask for the final decision in writing. Then you can escalate to the ombudsman or regulator for your country. Start with the free guide at ReviewThenGo.com."
        />
        <h2 className="s">Step 1: read the denial reason properly.</h2>
        <p>
          Get the denial in writing if you do not have it. Note three things:
          the exact reason, the policy clause the insurer relies on, and any
          deadline it sets for an appeal. Most denials fall into one of these
          groups:
        </p>
        <ul>
          <li>
            <strong>Pre-existing condition.</strong> The claim is linked to a
            condition you had before buying, it was not declared, or a
            stability clause was not met because the condition, symptoms or
            medication changed during the stability period before the trip.
          </li>
          <li>
            <strong>Information not declared.</strong> Health questions at
            purchase were answered inaccurately or incompletely, including
            pending tests or treatment, or a change in health after purchase
            that the policy required you to report.
          </li>
          <li>
            <strong>Excluded activity, place or advice.</strong> Winter
            sports, scuba, bungee jumping, quad bikes and similar activities
            often need an add-on. Travelling against an official advisory, or
            against medical advice, is commonly excluded.
          </li>
          <li>
            <strong>Alcohol or drugs.</strong> Most policies do not cover
            events after excessive alcohol or recreational drug use.
          </li>
          <li>
            <strong>Missing evidence.</strong> No receipts, no proof of
            ownership or value, no police or airline report, or no medical
            report tying the cost to a covered event.
          </li>
          <li>
            <strong>Late notification.</strong> The insurer says you told it
            too late, or did not contact it before getting treatment. Note
            that in the UK, the Financial Ombudsman Service says a claim
            should not automatically fail just because you did not contact the
            insurer first. It looks at your reasons and whether the costs were
            necessary and reasonable.
          </li>
        </ul>

        <h2 className="s">Step 2: check the reason against your policy wording.</h2>
        <p>
          Read the clause the insurer cites, in full, including the definitions
          and conditions around it. Ask three questions. Does the wording
          clearly cover your situation, or has the insurer stretched it? Has it
          used the wrong clause, or missed a fact you already gave it? Does
          another part of the policy cover you anyway? An appeal is strongest
          when the denial rests on missing evidence you can now supply, or on
          wording that does not clearly fit your facts. It is weakest when a
          clear exclusion squarely applies, and no honest page can promise you
          a result either way.
        </p>

        <h2 className="s">Step 3: gather the evidence that answers the reason.</h2>
        <ul>
          <li>Policy certificate and full policy wording</li>
          <li>The denial letter, with the clause it relies on</li>
          <li>
            Medical reports, invoices and proof of payment for medical claims
          </li>
          <li>
            Receipts, proof of ownership and value, and bank or card
            statements for lost, stolen or damaged items
          </li>
          <li>
            Police report, airline baggage or delay report, and written
            confirmation of delay length where they apply
          </li>
          <li>
            Booking confirmations, cancellation notices and proof of prepaid
            costs you could not recover
          </li>
          <li>
            A dated record of every call, email and portal message with the
            insurer, with names and reference numbers
          </li>
        </ul>
        <p>
          If a document does not exist, say so plainly and offer the closest
          substitute. Silence about a missing document reads worse than an
          explanation.
        </p>

        <h2 className="s">Step 4: appeal in writing.</h2>
        <p>
          Keep it short and factual. Quote the denial reason in the
          insurer&apos;s own words, cite the wording you rely on, attach the
          evidence, state the amount, and ask for a review and a written final
          position. That final position letter matters: it is what the
          ombudsman and regulator routes ask to see. Copy the model letter and
          fill in your details.
        </p>
        <CopyModelLetter />

        <h2 className="s">Step 5: escalate if the insurer holds its position.</h2>
        <p>
          <strong>Canada.</strong> After the insurer&apos;s final position, or
          if it has not responded within 90 days, contact the{" "}
          <a href="https://olhi-oap.ca/en/complaints/">
            OmbudService for Life and Health Insurance (OLHI)
          </a>
          . It is free and independent, aims to conclude most complaints
          within 120 days of acknowledging them, and can ask the insurer to
          reconsider. It cannot order a payment. Alberta government guidance
          directs travel, life, accident and sickness complaints to OLHI, so
          confirm your insurer is within its mandate. Your provincial or
          territorial insurance regulator handles conduct and licensing
          concerns, and in Quebec residents are directed to the Autorit&eacute;
          des march&eacute;s financiers.
        </p>
        <p>
          <strong>USA.</strong> File a complaint with your state department of
          insurance. The{" "}
          <a href="https://content.naic.org/consumer/how-to-file-complaint">
            National Association of Insurance Commissioners
          </a>{" "}
          explains how and links to each state. Departments can investigate
          unfair delays or denials for free, require the insurer to explain
          itself, and order corrections where the insurer broke state rules.
          Process and deadlines vary by state, so check yours and write the
          dates down.
        </p>
        <p>
          <strong>UK.</strong> Complain formally to the insurer first, or to
          the broker if you bought through one. If you disagree with the final
          response, or there is none within 8 weeks, take the complaint to the{" "}
          <a href="https://www.financial-ombudsman.org.uk/consumers/complaints-can-help/insurance/travel-insurance">
            Financial Ombudsman Service
          </a>{" "}
          within 6 months of the date on the final response. Keep that letter,
          because the Ombudsman will ask to see it. The service is free.
        </p>
        <p>
          <strong>Europe.</strong> Write to the insurer first, then use your
          national dispute resolution body, such as a financial ombudsman or
          arbiter. If the insurer is in another EEA country, the European
          Commission&apos;s{" "}
          <a href="https://finance.ec.europa.eu/consumer-finance-and-payments/retail-financial-services/financial-dispute-resolution-network-fin-net/make-complaint-about-financial-service-provider-another-eea-country_en">
            FIN-NET network
          </a>{" "}
          helps resolve complaints out of court, usually free or low cost and
          usually within 90 days. Providers are not always bound by the
          outcome, but most follow it.
        </p>
        <p>
          <strong>Court, last.</strong> Small claims court or a lawyer can make
          sense when the amount justifies the fee and your time, the free
          routes have finished, and your documents prove both the loss and the
          cover. For a large medical or repatriation claim, legal advice may
          be worth it earlier. For a small claim, fees can exceed the amount
          at stake. Weigh the amount first.
        </p>

        <h2 className="s">Denied after a cancelled flight?</h2>
        <p>
          Check the airline claim separately. The airline may owe you a
          refund, rebooking, care or compensation under flight rules even if
          your insurer says no, and the deadlines are different. In Canada,
          for example, an APPR claim must be made in writing within 1 year of
          the flight date.
        </p>
        <div className="btns">
          <a className="btn solid" href="/claim-checker">
            Check my flight, free
          </a>
          <a className="btn" href="/free-guide" onClick={() => trackClaimCta("travel-insurance-claim-denied", "free-guide")}>
            Read the free guide
          </a>
        </div>
        <p>
          Policy or portal trouble instead of a denial? See{" "}
          <a href="/travel-insurance-not-working">
            how to fix travel insurance not working
          </a>
          , or start from{" "}
          <a href="/travel-insurance-help">travel insurance help</a>.
        </p>

        <ClaimPackCTA variant="compact" source="travel-insurance-claim-denied" body="Separate from any insurance claim: if the airline delayed or cancelled your flight, the Claim Pack is the airline claim letter, escalation letters and deadline sheet." />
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
          advice. The insurer, ombudsman or court decides your claim, and
          nobody can promise you an outcome.
        </p>
      </div>
    </main>
  );
}
