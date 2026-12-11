import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

const TITLE = "Claim It Yourself vs a Claims Company | ReviewThenGo";
const DESCRIPTION =
  "Compare claiming flight compensation yourself with using a claims company: the fee, who does the work, who goes to court, and what you keep.";

export const Route = createFileRoute("/diy-vs-claims-company")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/diy-vs-claims-company",
      modified: "2026-12-10",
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

// Full DIY vs claims-company fee table, from the verified fee table in the
// Dec 10, 2026 competitor research. Same figures as the comparison table on
// the free guide. If that table is later shared as one component, this page
// should use it instead of carrying its own copy.
function FeeComparisonTable() {
  return (
    <div>
      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr>
              <th scope="col">Company</th>
              <th scope="col">Standard fee</th>
              <th scope="col">Fee if it goes to court</th>
              <th scope="col">You keep of EUR 250</th>
              <th scope="col">You keep of EUR 400</th>
              <th scope="col">You keep of EUR 600</th>
              <th scope="col">Fee source, checked Dec 10, 2026</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Claim it yourself (ReviewThenGo route)</td>
              <td>0%</td>
              <td>Your own costs</td>
              <td>EUR 250</td>
              <td>EUR 400</td>
              <td>EUR 600</td>
              <td>No fee. You keep the full amount the airline pays.</td>
            </tr>
            <tr>
              <td>AirHelp</td>
              <td>35% incl. VAT</td>
              <td>Plus 15%, 50% total</td>
              <td>EUR 162.50 (EUR 125 in court)</td>
              <td>EUR 260 (EUR 200 in court)</td>
              <td>EUR 390 (EUR 300 in court)</td>
              <td>
                <a href="https://www.airhelp.com/en-int/blog/yes-airhelp-is-legit/">
                  AirHelp fee page
                </a>
              </td>
            </tr>
            <tr>
              <td>Flightright</td>
              <td>
                20 to 30% plus VAT, plus 14% solicitor surcharge if lawyers are
                used
              </td>
              <td>About 49 to 52% all-in at the top end</td>
              <td>EUR 160.75 to 190.50</td>
              <td>EUR 257.20 to 304.80</td>
              <td>EUR 385.80 to 457.20</td>
              <td>
                <a href="https://www.flightright.com/costs">
                  Flightright costs page
                </a>
              </td>
            </tr>
            <tr>
              <td>AirAdvisor</td>
              <td>30% incl. VAT</td>
              <td>50% total</td>
              <td>EUR 175 (EUR 125 in court)</td>
              <td>EUR 280 (EUR 200 in court)</td>
              <td>EUR 420 (EUR 300 in court)</td>
              <td>
                <a href="https://horvera.com/compare/airadvisor">
                  Horvera comparison of AirAdvisor
                </a>
              </td>
            </tr>
            <tr>
              <td>Skycop</td>
              <td>44% incl. VAT</td>
              <td>50% total</td>
              <td>EUR 140 (EUR 125 in court)</td>
              <td>EUR 224 (EUR 200 in court)</td>
              <td>EUR 336 (EUR 300 in court)</td>
              <td>
                <a href="https://horvera.com/compare/skycop">
                  Horvera comparison of Skycop
                </a>
              </td>
            </tr>
            <tr>
              <td>EUclaim</td>
              <td>31% incl. VAT plus EUR 33 per passenger</td>
              <td>No extra fee</td>
              <td>EUR 139.50</td>
              <td>EUR 243</td>
              <td>EUR 381</td>
              <td>
                <a href="https://www.euclaim.com/pricing">
                  EUclaim price list
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="note">
        Fees checked Dec 10, 2026. Each fee link goes to the company&apos;s
        own price page, or to the comparison that quotes its fee.
      </p>
      <p className="note">
        Flightright worked example from its costs page, a family of 4, London
        to Abu Dhabi: EUR 2,400 compensation, EUR 720 fee, EUR 136.80 VAT,
        EUR 1,543.20 payout. The &ldquo;you keep&rdquo; figures above use the
        same maths, a 20 to 30% fee plus 19% VAT on the fee, before any
        solicitor surcharge. If a Flightright case goes to court, the all-in
        fee is about 49 to 52% at the top end, so you would keep roughly half.
      </p>
      <p className="note">
        EUclaim B.V. was declared bankrupt Aug 24, 2026; Yource B.V. took over
        and it has run again under its own name since end Sept 2026. Source:{" "}
        <a href="https://www.euclaim.com/about-us">EUclaim about page</a>.
      </p>
      <p className="note">
        In Canada, the same maths applies in dollars. On a CAD 1,000 APPR
        claim, claim it yourself and you keep CAD 1,000. At a 35% fee you keep
        CAD 650. On CAD 700 you keep CAD 455, and on CAD 400 you keep CAD 260.
      </p>
      <p className="note">
        No amount here is a promise you will get it. The airline decides your
        claim, and a claims company takes its fee from the compensation if the
        claim succeeds.
      </p>
    </div>
  );
}

function DiyVsClaimsCompany() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Claim it yourself vs a claims company</p>
        <h1>Claim it yourself vs a claims company</h1>
        <p className="lede">
          There are two routes to the same money. Claim it yourself and you
          keep the full amount the airline pays, but you do the work. Use a
          claims company and they do the work, but they keep a percentage of
          what is paid. This page compares the two routes side by side, with
          the fees each company publishes.
        </p>
      </div>
      <div className="wrap">
        <h2 className="s">The fees, and what you keep.</h2>
        <FeeComparisonTable />
        <p className="hint">
          Fees checked Dec 10, 2026 at each company&apos;s price page. The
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
          dispute scheme does not settle it, going to court is on you. In
          Canada that usually means a small claims filing, and in the UK the
          county court. You pay your own costs, and you keep whatever is paid.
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
          <a className="btn" href="/free-guide">
            Read the free guide
          </a>
        </div>
        <p className="hint">
          No amount here is a promise you will get it. The airline decides
          your claim. General information only, not legal advice.
        </p>
      </div>
    </main>
  );
}
