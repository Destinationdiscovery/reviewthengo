import { createFileRoute } from "@tanstack/react-router";
import { CONTACT_EMAIL } from "@/lib/site";
import { PAGE_DATES } from "@/lib/page-dates";
import { pageHead } from "@/lib/seo";

const TITLE = "Terms of Sale and Refund Policy | ReviewThenGo";
const DESCRIPTION =
  "Terms for the USD 29 ReviewThenGo Claim Pack, digital delivery and the 14-day error or failed-delivery refund policy. General information, no payout promised.";

export const Route = createFileRoute("/terms-of-sale")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/terms-of-sale",
      modified: PAGE_DATES["/terms-of-sale"],
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Terms of sale", path: "/terms-of-sale" },
      ],
    }),
  component: TermsOfSale,
});

function TermsOfSale() {
  return (
    <main className="plain">
      <h1>Terms Of Sale And Refund Policy</h1>
      <p className="when">
        Updated December 19, 2026. Applies to Claim Pack purchases when checkout
        is open.
      </p>
      <p>
        The Claim Pack costs USD 29 per booking when checkout is open. Claim
        Pack No Premium tier is sold.
      </p>
      <h2>What you buy</h2>
      <p>
        A downloadable set of general information templates written from the
        flight details you enter: claim and escalation letters, a regulator
        complaint pack, a deadline sheet, an evidence checklist, refusal
        replies, and a rule summary, in PDF and editable DOCX. It is not legal
        advice, not a law firm service, not a claims company, and we do not file
        or negotiate your claim. No payout, refund from an airline, or reply is
        promised. The airline decides your claim.
      </p>
      <h2>Price and tax</h2>
      <p>
        USD 29 per booking, no percentage and no subscription. The seller shown
        in the payment form is Life Hacks; Life Hacks is the seller for
        ReviewThenGo. If checkout offers your local currency instead of USD, it
        may add a currency conversion fee (we have observed about 4%) on top of
        the USD 29 price, plus any tax. The final total is shown in checkout
        before you pay. If a USD option is offered, choosing USD avoids the
        conversion fee.
      </p>
      <h2>Delivery</h2>
      <p>
        Download from the success page and by an emailed link. The link is valid
        for 7 days and up to 5 downloads. Keep your own copy.
      </p>
      <h2>Refunds</h2>
      <p>
        If the pack cannot be generated or downloaded, or the details in it are
        materially wrong because of our error, email {CONTACT_EMAIL} within 14
        days for a full refund and the download link is revoked. Because the
        pack is a digital download you can copy, change of mind after a
        successful download is not refunded, and an airline refusing your claim
        is not a refund reason, since no outcome is promised. This does not
        limit any consumer right that cannot be waived where you live.
      </p>
      <h2>Your part</h2>
      <p>
        Check every detail before sending anything, use the airline own claim
        form as well if it has one, keep proof of sending, and file before your
        deadline. Rules change; check the official regulation and your airline
        tariff.
      </p>
    </main>
  );
}
