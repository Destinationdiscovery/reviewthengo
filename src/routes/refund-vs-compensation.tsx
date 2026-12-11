import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

const TITLE =
  "Refund or Compensation? Know the Difference | ReviewThenGo";
const DESCRIPTION =
  "A refund returns your ticket money. Compensation is extra money for the disruption. Learn which one applies to your delayed or cancelled flight.";

export const Route = createFileRoute("/refund-vs-compensation")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/refund-vs-compensation",
      modified: "2026-12-10",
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
        <p className="eyebrow">Refund vs compensation</p>
        <h1>Refund or compensation? They are not the same.</h1>
        <p className="lede">
          A refund and compensation are two different rights. Many passengers
          ask for one when they mean the other, and airlines sometimes offer
          one to settle the other. Knowing which is which is the first step to
          claiming what the rule sets.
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
          In the USA, the refund is automatic under the US DOT rule. If your
          flight was cancelled or significantly changed and you chose not to
          travel, the airline must refund you to your original payment method,
          within 7 business days if you paid by card and within 20 calendar
          days if you paid another way. A voucher or credit is not a refund
          unless you accept it.
        </p>
        <p>
          In Europe and the UK, a cancelled flight gives you the choice of a
          refund or a rebooking. In Canada, the APPR gives you a refund for
          cancellations and long delays outside the airline&apos;s control,
          and rebooking or a refund when the disruption is within its control.
        </p>
        <h2 className="s">Compensation is extra money for the disruption.</h2>
        <p>
          Compensation is money on top of a refund or a rebooking. It is a
          fixed amount the rule sets for the disruption itself: how late you
          arrived, how far you flew, and how big the airline is.
        </p>
        <p>
          Canada APPR pays $400, $700 or $1,000 on a large airline and $125,
          $250 or $500 on a small airline, for arrival delays of 3, 6 and 9
          hours. Europe EU261 pays 250, 400 or 600 euros by distance. UK
          UK261 pays 220, 350 or 520 pounds by distance. The USA has no fixed
          delay payment, only refunds and denied boarding compensation.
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
          <a className="btn" href="/free-guide">
            Read the free guide
          </a>
        </div>
        <p className="hint">
          Amounts checked Dec 10, 2026 at the{" "}
          <a href="https://protection-passager-passenger.otc-cta.gc.ca/en/refunds-and-compensation/flight-delays-cancellations-rebooking-refunds-compensation">
            Canadian Transportation Agency
          </a>
          ,{" "}
          <a href="https://transport.ec.europa.eu/transport-themes/passenger-rights/air_en">
            the European Commission
          </a>
          , the UK Civil Aviation Authority, and the{" "}
          <a href="https://airconsumer.dot.gov/consumer/s/">
            US Department of Transportation
          </a>
          . The airline decides your claim. General information only, not
          legal advice.
        </p>
      </div>
    </main>
  );
}
