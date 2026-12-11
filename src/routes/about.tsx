import { createFileRoute } from "@tanstack/react-router";
import { CONTACT_EMAIL } from "@/lib/site";
import { pageHead } from "@/lib/seo";

const TITLE = "About ReviewThenGo: how we check flight rules";
const DESCRIPTION =
  "About ReviewThenGo, the independent flight delay and cancellation checker for Canada, Europe, the UK and the USA: official sources first, always dated, and we say what we cannot confirm.";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/about",
      modified: "2026-12-09",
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
            ReviewThenGo is an independent flight rules checker. Flight delay
            and cancellation rules change quickly and sit scattered across
            government pages and sales pages. This site puts the four rule sets
            that matter most in one place, Canada APPR, Europe EU261, UK UK261
            and US DOT, with the source and the date we last checked each one,
            and a plain label when we are not sure.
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
            last checked it, not the day we wrote it. Rules last checked 9 Dec
            2026, next full review first week of Jan 2027.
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
