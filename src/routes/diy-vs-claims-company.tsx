import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { trackClaimCta } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import { formatRuleDate, RULE_DATES } from "@/lib/rule-dates";
import { PAGE_DATES } from "@/lib/page-dates";
import { pageHead } from "@/lib/seo";
import { ComparisonTable } from "@/components/site/CheckerTables";

const TITLE = "DIY vs Claims Company: Flight Compensation | ReviewThenGo";
const DESCRIPTION =
  "Claims companies keep about 35 percent. Compare claiming flight compensation yourself in Europe, the UK, Canada or the USA, and what you keep.";

export const Route = createFileRoute("/diy-vs-claims-company")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/diy-vs-claims-company",
      modified: PAGE_DATES["/diy-vs-claims-company"],
      crumbs: [
        { name: "Home", path: "/" },
        {
          name: "Claim it yourself vs a claims company",
          path: "/diy-vs-claims-company",
        },
      ],
    }),
  component: DiyVsClaimsCompany,
});


function DiyVsClaimsCompany() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Flight delayed compensation</p>
        <h1>Claim It Yourself Vs A Claims Company</h1>
        <p className="lede">
          Claims companies keep about 35 percent of what the airline pays.
          Claim flight delayed compensation yourself and you keep everything
          the airline pays, but you do the work. This page compares the two
          routes side by side, with the fees each company publishes, for
          flights starting in Europe, the UK, Canada or the USA. No amount is
          promised either way. The airline decides your claim.
        </p>
        <p>
          Checking flight status today? See{" "}
          <a href="/flight-status">delayed and cancelled flights today</a>,
          spot your flight, then check compensation free before you sign
          anything with a company.
        </p>
      </div>
      <div className="wrap">
        <h2 className="s">The fees, and what you keep.</h2>
        <ComparisonTable />
        <p className="hint">
          Fees checked {formatRuleDate(RULE_DATES.companyFees)} at each company&apos;s price page. The
          figures match the comparison table on the free guide.
        </p>
        <h2 className="s">Who does the work.</h2>
        <p>
          Claim it yourself: you send the written claim to the airline, keep
          the evidence, follow up when it does not reply, and escalate to the
          regulator or dispute scheme if it refuses. The free guide walks
          through each step, including what to put in the letter. Most claims
          are one letter and one follow-up.
        </p>
        <p>
          Use a claims company: the company files the claim, chases the
          airline, and handles the back and forth. You give them your flight
          details and a power of attorney, and they take their fee from the
          compensation if the claim succeeds. You do less, and you keep less.
        </p>
        <h2 className="s">Who goes to court.</h2>
        <p>
          Claim it yourself: if the airline refuses and the regulator or
          dispute scheme does not settle it, going to court is on you, and the
          route depends on where your flight started. In the UK that usually
          means the county court, and in Canada a small claims filing. You pay
          your own costs, and you keep whatever is paid.
        </p>
        <p>
          Use a claims company: the company decides whether to take the case
          to court, and it pays the legal costs from its side. Its fee rises
          when legal action is used, as the table shows: AirHelp to 50 percent
          total, AirAdvisor to 50 percent total, Skycop to 50 percent total,
          Flightright to about 49 to 52 percent all-in at the top end.
          EUclaim charges no extra fee if it goes to court.
        </p>
        <h2 className="s">Which route suits which claim.</h2>
        <p>
          Claim it yourself suits a clear delay or cancellation where the
          airline, the date, and the arrival time are all known. That is most
          claims, and it is the route this site is built for.
        </p>
        <p>
          A claims company suits a claim you do not have time to chase, or
          one where the airline has already refused and you do not want to
          take it further yourself. Read the fee first, and check what you
          keep of your amount before you sign anything.
        </p>
        <div className="btns">
          <a className="btn solid" href="/claim-checker">
            Check my flight
          </a>
          <a className="btn" href="/flight-status">
            See delayed and cancelled flights today
          </a>
          <a className="btn" href="/free-guide" onClick={() => trackClaimCta("diy-vs-claims-company", "free-guide")}>
            Read the free guide
          </a>
        </div>
        <p className="hint">
          No amount here is a promise you will get it. The airline decides
          your claim. General information only, not legal advice.
        </p>
        <ClaimPackCTA variant="pair" source="diy-vs-claims-company" />
      </div>
    </main>
  );
}
