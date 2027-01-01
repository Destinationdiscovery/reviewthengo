// Tables for the checker page and the free guide.
//
// All amounts come from src/lib/checker.ts and the verified fee table in
// the Dec 10, 2026 competitor research. No amounts are invented here.
// No em dashes in any copy on this site.
import type { ReactNode } from "react";
import { formatRuleDate, RULE_DATES } from "@/lib/rule-dates";
import { trackClaimCta } from "@/lib/site";

function ScrollTable({ children }: { children: ReactNode }) {
  return <div style={{ overflowX: "auto" }}>{children}</div>;
}

export function AmountTable() {
  return (
    <div>
      <ScrollTable>
        <table>
          <thead>
            <tr>
              <th scope="col">Country and rule</th>
              <th scope="col">Distance or delay</th>
              <th scope="col">Per passenger</th>
              <th scope="col">Family of 4</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Europe (EU261)</td>
              <td>Up to 1,500 km</td>
              <td>EUR 250</td>
              <td>EUR 1,000</td>
            </tr>
            <tr>
              <td>Europe (EU261)</td>
              <td>1,500 to 3,500 km</td>
              <td>EUR 400</td>
              <td>EUR 1,600</td>
            </tr>
            <tr>
              <td>Europe (EU261)</td>
              <td>Over 3,500 km</td>
              <td>EUR 600</td>
              <td>EUR 2,400</td>
            </tr>
            <tr>
              <td>Europe (EU261)</td>
              <td>Over 3,500 km, arrived 3 to 4 hours late</td>
              <td>EUR 300</td>
              <td>EUR 1,200</td>
            </tr>
            <tr>
              <td>United Kingdom (UK261)</td>
              <td>Up to 1,500 km</td>
              <td>GBP 220</td>
              <td>GBP 880</td>
            </tr>
            <tr>
              <td>United Kingdom (UK261)</td>
              <td>1,500 to 3,500 km</td>
              <td>GBP 350</td>
              <td>GBP 1,400</td>
            </tr>
            <tr>
              <td>United Kingdom (UK261)</td>
              <td>Over 3,500 km</td>
              <td>GBP 520</td>
              <td>GBP 2,080</td>
            </tr>
            <tr>
              <td>United Kingdom (UK261)</td>
              <td>Over 3,500 km, arrived 3 to 4 hours late</td>
              <td>GBP 260</td>
              <td>GBP 1,040</td>
            </tr>
            <tr>
              <td>Canada (APPR), large airline</td>
              <td>Arrived 3 to 6 hours late</td>
              <td>CAD 400</td>
              <td>CAD 1,600</td>
            </tr>
            <tr>
              <td>Canada (APPR), large airline</td>
              <td>Arrived 6 to 9 hours late</td>
              <td>CAD 700</td>
              <td>CAD 2,800</td>
            </tr>
            <tr>
              <td>Canada (APPR), large airline</td>
              <td>Arrived 9 or more hours late</td>
              <td>CAD 1,000</td>
              <td>CAD 4,000</td>
            </tr>
            <tr>
              <td>Canada (APPR), small airline</td>
              <td>Arrived 3 to 6 hours late</td>
              <td>CAD 125</td>
              <td>CAD 500</td>
            </tr>
            <tr>
              <td>Canada (APPR), small airline</td>
              <td>Arrived 6 to 9 hours late</td>
              <td>CAD 250</td>
              <td>CAD 1,000</td>
            </tr>
            <tr>
              <td>Canada (APPR), small airline</td>
              <td>Arrived 9 or more hours late</td>
              <td>CAD 500</td>
              <td>CAD 2,000</td>
            </tr>
            <tr>
              <td>Canada (APPR), denied boarding</td>
              <td>Arrived under 6 hours late</td>
              <td>CAD 900</td>
              <td>CAD 3,600</td>
            </tr>
            <tr>
              <td>Canada (APPR), denied boarding</td>
              <td>Arrived 6 to 9 hours late</td>
              <td>CAD 1,800</td>
              <td>CAD 7,200</td>
            </tr>
            <tr>
              <td>Canada (APPR), denied boarding</td>
              <td>Arrived 9 or more hours late</td>
              <td>CAD 2,400</td>
              <td>CAD 9,600</td>
            </tr>
            <tr>
              <td>USA (US DOT), denied boarding</td>
              <td>
                Shorter arrival delay, 1 to 2 hours late on a domestic flight
              </td>
              <td>200% of your one-way fare, up to USD 1,075</td>
              <td>Depends on your fare</td>
            </tr>
            <tr>
              <td>USA (US DOT), denied boarding</td>
              <td>
                Longer arrival delay, over 2 hours late on a domestic flight
              </td>
              <td>400% of your one-way fare, up to USD 2,150</td>
              <td>Depends on your fare</td>
            </tr>
          </tbody>
        </table>
      </ScrollTable>
      <p className="note">
        The half-pay rows: on a flight over 3,500 km where you arrived 3 to 4
        hours late, the amount may be half the full amount, EUR 300 not EUR 600,
        and GBP 260 not GBP 520.
      </p>
      <p className="note">
        USA: there is no fixed payment for a delay alone. You may be eligible
        for a refund only if the flight was cancelled or significantly changed
        and you chose not to travel. On international flights leaving the USA,
        the 200% denied boarding band runs to 4 hours late, and the 400% band
        applies over 4 hours late.
      </p>
      <p className="note">
        These are the amounts the rules set when the conditions are met. Your
        checker result names the rule, amount, and deadline for your flight. The
        airline decides your claim.
      </p>
      <p className="note">
        Amounts checked {formatRuleDate(RULE_DATES.amounts)} at:{" "}
        <a href="https://protection-passager-passenger.otc-cta.gc.ca/en/refunds-and-compensation/flight-delays-cancellations-rebooking-refunds-compensation">
          Canadian Transportation Agency, APPR
        </a>
        ,{" "}
        <a href="https://transport.ec.europa.eu/transport-themes/passenger-rights/air_en">
          European Commission, EU261
        </a>
        ,{" "}
        <a href="https://www.caa.co.uk/air-passengers/travel-problems-and-rights/flight-delays-and-cancellations/delays">
          UK Civil Aviation Authority, UK261
        </a>
        ,{" "}
        <a href="https://www.ecfr.gov/current/title-14/chapter-II/subchapter-A/part-250/section-250.5">
          US DOT, 14 CFR 250.5
        </a>
        .
      </p>
    </div>
  );
}

export function ComparisonTable() {
  return (
    <div>
      <ScrollTable>
        <table>
          <thead>
            <tr>
              <th scope="col">Company</th>
              <th scope="col">Standard fee</th>
              <th scope="col">Fee if it goes to court</th>
              <th scope="col">You would keep of EUR 250, if paid</th>
              <th scope="col">You would keep of EUR 400, if paid</th>
              <th scope="col">You would keep of EUR 600, if paid</th>
              <th scope="col">
                Fee source, checked {formatRuleDate(RULE_DATES.companyFees)}
              </th>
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
              <td><a href="/claim-pack" onClick={() => trackClaimCta("checker-table", "claim-pack")}>ReviewThenGo Claim Pack</a></td>
              <td>USD 29 flat, no percentage</td>
              <td>Your own costs</td>
              <td colSpan={3}>Full amount the airline pays, minus the USD 29 pack. No payout promised.</td>
              <td>Letter, escalation and regulator pack written for your flight.</td>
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
                <a href="https://www.euclaim.com/pricing">EUclaim price list</a>
              </td>
            </tr>
          </tbody>
        </table>
      </ScrollTable>
      <p className="note">
        Fees checked {formatRuleDate(RULE_DATES.companyFees)}. Each fee link goes to the company&apos;s own
        price page, or to the comparison that quotes its fee.
      </p>
      <p className="note">
        Flightright worked example from its costs page, a family of 4, London to
        Abu Dhabi: EUR 2,400 compensation, EUR 720 fee, EUR 136.80 VAT, EUR
        1,543.20 payout. The &ldquo;you keep&rdquo; figures above use the same
        maths, a 20 to 30% fee plus 19% VAT on the fee, before any solicitor
        surcharge. If a Flightright case goes to court, the all-in fee is about
        49 to 52% at the top end, so you would keep roughly half.
      </p>
      <p className="note">
        EUclaim B.V. was declared bankrupt Aug 24, 2026; Yource B.V. took over
        and it has run again under its own name since end Sept 2026. Source:{" "}
        <a href="https://www.euclaim.com/about-us">EUclaim about page</a>.
      </p>
      <p className="note">
        In Canada, the same maths applies in dollars, if the airline pays. On a
        CAD 1,000 APPR amount, claiming it yourself would leave you the full CAD
        1,000 before your own costs, while a 35% fee would leave CAD 650. On CAD
        700 you would keep CAD 455 after a 35% fee, and on CAD 400 you would
        keep CAD 260. None of these amounts is promised. The airline decides
        your claim.
      </p>
      <p className="note">
        No amount here is a promise you will get it. The airline decides your
        claim, and a claims company takes its fee from the compensation if the
        claim succeeds.
      </p>
    </div>
  );
}

export function WorkedExamplesTable() {
  return (
    <div>
      <ScrollTable>
        <table>
          <thead>
            <tr>
              <th scope="col">Trip</th>
              <th scope="col">Country and rule</th>
              <th scope="col">Result</th>
              <th scope="col">Note</th>
              <th scope="col">Try it</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Paris to New York, Nov 15, 2026, arrived 5 hours late</td>
              <td>Europe (EU261)</td>
              <td>
                Based on the information you entered, you may be eligible for
                EUR 600, with a deadline of the national limit in your country,
                often 2 to 6 years from your flight date, to submit.
              </td>
              <td>
                Long-haul flight over 3,500 km. The half-pay amount of EUR 300
                applies only when you arrived 3 to 4 hours late on that
                distance. At 5 hours late, the full EUR 600 amount is the one
                that may apply.
              </td>
              <td>
                <a href="/claim-checker?country=eu&issue=delay&date=2026-11-15&delay=4to6&distance=long&size=unsure&notice=unsure&price=&rebook=&passengers=1">
                  Run this check
                </a>
              </td>
            </tr>
            <tr>
              <td>
                Toronto to Calgary, Nov 12, 2026, cancelled, rebooked flight
                arrived 9 or more hours late, large airline
              </td>
              <td>Canada (APPR)</td>
              <td>
                Based on the information you entered, you may be eligible for
                $1,000, with a deadline of November 12, 2027 to submit.
              </td>
              <td>
                Delay is measured at your final destination, on the rebooked
                flight. The APPR deadline is 1 year from your flight date, in
                writing.
              </td>
              <td>
                <a href="/claim-checker?country=ca&issue=cancel&date=2026-11-12&delay=9plus&distance=medium&size=large&notice=under7&price=&rebook=&passengers=1">
                  Run this check
                </a>
              </td>
            </tr>
            <tr>
              <td>
                New York to Chicago, Nov 18, 2026, involuntarily bumped, arrived
                6 to 9 hours late
              </td>
              <td>USA (US DOT)</td>
              <td>
                Based on the information you entered, you may be eligible for
                400% of your one-way fare, up to $2,150 USD, with no separate
                submit deadline, because the airline must pay denied boarding
                compensation at the airport.
              </td>
              <td>
                Denied boarding is the main USA case with a set cash amount. A
                delay alone has no fixed USA payment.
              </td>
              <td>
                <a href="/claim-checker?country=us&issue=bumped&date=2026-11-18&delay=6to9&distance=short&size=unsure&notice=unsure&price=&rebook=&passengers=1">
                  Run this check
                </a>
              </td>
            </tr>
            <tr>
              <td>
                London to Boston, Nov 10, 2026, missed connection, arrived 6 to
                9 hours late
              </td>
              <td>United Kingdom (UK261)</td>
              <td>
                Based on the information you entered, you may be eligible for
                GBP 520, with a deadline of November 10, 2032 to submit.
              </td>
              <td>
                A missed connection counts as a delay at your final destination.
                The date shown is 6 years from the flight date in England,
                Wales, and Northern Ireland, and 5 years in Scotland, so file
                with the airline well before either date.
              </td>
              <td>
                <a href="/claim-checker?country=uk&issue=delay&date=2026-11-10&delay=6to9&distance=long&size=unsure&notice=unsure&price=&rebook=&passengers=1">
                  Run this check
                </a>
              </td>
            </tr>
            <tr>
              <td>
                Toronto to Montreal, Nov 20, 2026, arrived under 3 hours late,
                large airline
              </td>
              <td>Canada (APPR)</td>
              <td>
                Sorry, it appears you are not eligible based on the information
                you entered. Reason: your flight arrived less than 3 hours late.
              </td>
              <td>
                No deadline applies if you do not appear to be eligible. Care,
                rebooking, or a refund may still apply in some cases, even when
                compensation does not.
              </td>
              <td>
                <a href="/claim-checker?country=ca&issue=delay&date=2026-11-20&delay=under3&distance=short&size=large&notice=unsure&price=&rebook=&passengers=1">
                  Run this check
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </ScrollTable>
      <p className="note">
        Each &ldquo;Run this check&rdquo; link opens the checker with that trip
        already filled in, including the arrival-delay band that matches the
        trip. Every result above was worked out from the checker&apos;s own
        rules, and each one uses the same wording as the checker: may be
        eligible, with a deadline, or sorry, not eligible based on the
        information entered, with the reason.
      </p>
      <p className="note">
        Extraordinary circumstances, such as severe weather or an air traffic
        control strike, can mean no compensation even for a long delay, because
        the checker result assumes the delay was within the airline&apos;s
        control. If the cause was outside the airline&apos;s control, the
        airline may not have to pay. The airline decides your claim.
      </p>
    </div>
  );
}
