import { createFileRoute } from "@tanstack/react-router";
import { CONTACT_EMAIL } from "@/lib/site";
import { formatRuleDate, NEXT_FULL_REVIEW, RULE_DATES } from "@/lib/rule-dates";
import { PAGE_DATES } from "@/lib/page-dates";
import { pageHead } from "@/lib/seo";
import { isClaimPackCheckoutVisible } from "@/lib/stripe";

const TITLE = "About ReviewThenGo | Flight Compensation Checker";
const DESCRIPTION =
  "ReviewThenGo tracks delayed and cancelled flights today, then checks flight compensation for Europe, the UK, Canada and the USA. Free, no account.";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/about",
      modified: PAGE_DATES["/about"],
      type: "AboutPage",
      crumbs: [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ],
    }),
  component: About,
});

function About() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">About</p>
        <h1>About ReviewThenGo</h1>
        <div className="about-body">
          <p className="lede">
            ReviewThenGo starts where travellers start: checking flight status
            and flight times. Spot your flight among{" "}
            <a href="/flight-status">delayed and cancelled flights today</a>,
            then check whether a meal voucher was really all the rule may set.
            The free checker covers the four rule sets that matter most, in
            this order: Europe, the UK, Canada and the USA, with
            the source and the date we last checked each one, and a plain label
            when we are not sure.
          </p>
          <h2 className="s">Where did your flight start?</h2>
          <p>
            That is the first question, because it names the rule. Europe,
            the UK, Canada and the USA each set different amounts, deadlines
            and filing routes, and the USA has no fixed delay payment. The{" "}
            <a href="/claim-checker">free checker</a> asks only the questions
            for your rule, and the <a href="/free-guide">free guide</a> shows
            where to file by country so you can claim it yourself and keep
            everything the airline pays. No payout is promised. The airline
            decides every claim.
          </p>
          <h2 className="s">Who runs this.</h2>
          <p>
            ReviewThenGo is run by an independent publisher. It is not a law
            firm, not a claims company, and not a travel agency. The rules
            here are checked against the official regulator text, with the
            source and the date of each check shown, and the checker runs in
            your browser, so nothing you type is sent or saved.
          </p>
          <h2 className="s" id="method">
            How we check.
          </h2>
          <p>
            <strong>Official source first.</strong> We read the government or
            regulator text before any news report or blog.
          </p>
          <p>
            <strong>Always dated.</strong> Each checker result shows the day we
            last checked it, not the day we wrote it. Rules last checked{" "}
            {formatRuleDate(RULE_DATES.rules)}, next full review{" "}
            {NEXT_FULL_REVIEW}.
          </p>
          <p>
            <strong>Honest about limits.</strong> The checker says what you may
            be eligible for based on the information you entered. It never says
            you are owed anything. The airline decides your claim.
          </p>
          <h2 className="s">What we are not.</h2>
          <p>
            We are not lawyers, and nothing here is legal advice. We are not a
            claims company and not a travel agency. We do not file or send
            anything for you. This site does not sell trips or take bookings.
            {isClaimPackCheckoutVisible()
              ? "The Denial and Escalation Pack costs USD 29 per booking. "
              : "The Denial and Escalation Pack is coming soon and is not for sale yet. "}
            Read the <a href="/disclaimer">disclaimer</a>.
          </p>
          <h2 className="s">Contact.</h2>
          <p>
            Found a mistake or a newer source? Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </div>
      </div>
    </main>
  );
}
