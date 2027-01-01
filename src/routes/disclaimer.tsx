import { createFileRoute } from "@tanstack/react-router";
import { CONTACT_EMAIL } from "@/lib/site";
import { PAGE_DATES } from "@/lib/page-dates";
import { pageHead } from "@/lib/seo";

// NOTE: This page states how the site works. It is not a substitute for a lawyer's review.
// Have a licensed professional in your jurisdiction read it before you rely on it.
// Draft disclaimer wording, Dec 9, 2026, prepared for Tommy to review.

const TITLE = "Disclaimer: Legal Information, Not Legal Advice";
const DESCRIPTION =
  "ReviewThenGo gives legal information, not legal advice. We file nothing for you, promise no outcome, and are not liable for how you use it.";

export const Route = createFileRoute("/disclaimer")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/disclaimer",
      modified: PAGE_DATES["/disclaimer"],
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Disclaimer", path: "/disclaimer" },
      ],
    }),
  component: Disclaimer,
});

function Disclaimer() {
  return (
    <main className="plain">
      <h1>Disclaimer</h1>
      <p className="when">Last updated: 9 Dec 2026</p>

      <h2>1. Please read this before you use this site</h2>
      <p>
        A ReviewThenGo Claim Pack is a do it yourself guide. It gives general
        information about flight delay, cancellation, denied boarding, and
        baggage rules in Europe, the UK, Canada and the USA. It is not legal
        advice.
      </p>
      <p>
        ReviewThenGo is not a law firm. We are not a claims company. We are not
        a travel agency. We do not file your claim for you. We do not review
        your specific case.
      </p>
      <p>
        We do not guarantee that you will get any payment, refund, or reply from
        an airline. Any amount shown is only what the rule may allow for the
        details you entered. It is not a promise you will get that amount.
      </p>
      <p>
        Rules change. Check the official regulation and your airline tariff
        before you file. The version date on your pack shows when it was last
        checked.
      </p>

      <h2>2. We do not act for you</h2>
      <p>
        We do not file, send or negotiate any claim or complaint for you. The
        checker gives you the rule, the amount and the deadline, and the pack
        gives you letters and the steps. You check it, fill it in, and
        send it yourself. We never ask for or hold your claim documents.
      </p>

      <h2>3. Official rules come first</h2>
      <p>
        Regulations and the decisions of regulators and courts override anything
        on this site. Where we describe a rule we name its official source and
        the date we last checked it. Rules change. Check the official source
        before you rely on anything.
      </p>

      <h2>4. No guarantee</h2>
      <p>
        We cannot promise that an airline, regulator or court will agree with
        you, pay you, or respond in any time. The checker says what you may be
        eligible for based on the information you entered. The airline decides
        your claim.
      </p>

      <h2>5. We are not liable</h2>
      <p>
        To the extent permitted by law, ReviewThenGo and its owner are not
        liable for any loss, cost or damage that comes from using this site or
        relying on it, including a rejected claim, a missed deadline or an
        incorrect figure. You use the site at your own risk. Some places do not
        allow certain limits, so this applies only where it is allowed.
      </p>

      <h2>6. Your information</h2>
      <p>
        What you type into the checker stays in your browser and is not sent to
        us or saved. The site records anonymous counts of checker stages
        reached, with broad categories only. See the{" "}
        <a href="/privacy-policy">privacy policy</a>.
      </p>

      <h2>7. Other websites</h2>
      <p>
        We link to government and other sites. A link is not an endorsement, and
        we are not responsible for their content.
      </p>

      <h2>8. Corrections and contact</h2>
      <p>
        If you find something wrong, tell us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </main>
  );
}
