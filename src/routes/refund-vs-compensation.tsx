import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { trackClaimCta } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import { formatRuleDate, RULE_DATES } from "@/lib/rule-dates";
import { PAGE_DATES } from "@/lib/page-dates";
import { pageHead } from "@/lib/seo";

const TITLE =
  "Flight Refund vs Flight Delayed Compensation | ReviewThenGo";
const DESCRIPTION =
  "Delayed or cancelled flights today? A refund returns your ticket money. Flight delayed compensation is separate. Europe, UK, Canada and USA rules.";

export const Route = createFileRoute("/refund-vs-compensation")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/refund-vs-compensation",
      modified: PAGE_DATES["/refund-vs-compensation"],
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Refund vs compensation", path: "/refund-vs-compensation" },
      ],
    }),
  component: RefundVsCompensation,
});

function RefundVsCompensation() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Delayed and cancelled flights today</p>
        <h1>Refund Or Compensation? They Are Not The Same.</h1>
        <p className="lede">
          A refund, compensation and a meal voucher are three different things.
          Many passengers ask for one when they mean another, and airlines
          sometimes offer one to settle another. Knowing which is which, for
          where your flight started, is the first step to claiming what the
          rule sets in Europe, the UK, Canada or the USA.
        </p>
        <p>
          Checking flight status or flight times? See{" "}
          <a href="/flight-status">delayed and cancelled flights today</a>,
          spot your flight, then read which kind of money may apply.
        </p>
      </div>
      <div className="wrap">
        <h2 className="s">A refund returns your ticket money.</h2>
        <p>
          A refund gives you back the money you paid for the ticket, or the
          unused part of it. You get a refund when you do not travel: the
          flight was cancelled, or it changed so much that you chose not to
          go.
        </p>
        <p>
          In Europe and the UK, a cancelled flight gives you the choice of a
          refund or a rebooking. In Canada, the APPR gives you a refund for
          cancellations and long delays outside the airline&apos;s control,
          and rebooking or a refund when the disruption is within its control.
        </p>
        <p>
          In the USA, the refund is automatic under the US DOT rule. If your
          flight was cancelled or significantly changed and you chose not to
          travel, the airline must refund you to your original payment method,
          within 7 business days if you paid by card and within 20 calendar
          days if you paid another way. A voucher or credit is not a refund
          unless you accept it.
        </p>
        <h2 className="s">Compensation is extra money for the disruption.</h2>
        <p>
          Compensation is money on top of a refund or a rebooking. It is a
          fixed amount the rule sets for the disruption itself: how late you
          arrived, how far you flew, and how big the airline is.
        </p>
        <p>
          Europe EU261 sets EUR 250, EUR 400 or EUR 600 by distance. UK
          UK261 sets GBP 220, GBP 350 or GBP 520 by distance. Canada APPR
          sets CAD 400, CAD 700 or CAD 1,000 on a large airline and CAD 125,
          CAD 250 or CAD 500 on a small airline, for arrival delays of 3, 6
          and 9 hours. The USA has no fixed delay payment, only refunds and
          denied boarding compensation.
        </p>
        <p>
          Compensation is only paid when the conditions are met. A delay
          caused by extraordinary circumstances, such as severe weather, does
          not pay compensation under EU261 or UK261, and a delay within the
          airline&apos;s control but needed for safety does not pay under the
          APPR. The refund right is separate and can still apply.
        </p>
        <h2 className="s">You may be eligible for both.</h2>
        <p>
          A cancelled flight can give you both a refund of your ticket and
          compensation for the cancellation, when the rule allows both. Meals,
          a hotel, and a phone call while you wait are care, a third thing
          again, and they do not replace either a refund or compensation.
        </p>
        <p>
          If the airline offers you a voucher, check what it is for. A
          voucher for the ticket price is not compensation, and accepting a
          rebooking or voucher can end your refund right.
        </p>
        <div className="btns">
          <a className="btn solid" href="/claim-checker">
            Check my flight
          </a>
          <a className="btn" href="/flight-status">
            See delayed and cancelled flights today
          </a>
          <a className="btn" href="/free-guide" onClick={() => trackClaimCta("refund-vs-compensation", "free-guide")}>
            Read the free guide
          </a>
        </div>
        <p className="hint">
          Amounts checked {formatRuleDate(RULE_DATES.amounts)} at{" "}
          <a href="https://transport.ec.europa.eu/transport-themes/passenger-rights/air_en">
            the European Commission
          </a>
          , the UK Civil Aviation Authority, the{" "}
          <a href="https://protection-passager-passenger.otc-cta.gc.ca/en/refunds-and-compensation/flight-delays-cancellations-rebooking-refunds-compensation">
            Canadian Transportation Agency
          </a>
          , and the{" "}
          <a href="https://airconsumer.dot.gov/consumer/s/">
            US Department of Transportation
          </a>
          . The airline decides your claim. General information only, not
          legal advice.
        </p>
        <ClaimPackCTA variant="pair" source="refund-vs-compensation" />
      </div>
    </main>
  );
}
