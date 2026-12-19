import { createFileRoute } from "@tanstack/react-router";
import { CONTACT_EMAIL } from "@/lib/site";
import { pageHead } from "@/lib/seo";

const TITLE = "Terms of Sale and Refund Policy (Draft) | ReviewThenGo";
const DESCRIPTION =
  "Draft terms for the ReviewThenGo Claim Pack, USD 29, coming soon and not for sale yet. General information templates, not legal advice, no payout promised.";

export const Route = createFileRoute("/terms-of-sale")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/terms-of-sale",
      modified: "2026-12-19",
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
      <h1>Terms of sale and refund policy</h1>
      <p className="when">Draft, December 19, 2026. Not in force. Nothing is for sale yet.</p>
      <p>
        The Claim Pack is coming soon at USD 29. Claim Pack Premium is coming
        soon and is not for sale. No checkout is open and no payment is taken
        until these terms are final and sales are switched on deliberately.
      </p>
      <h2>What you buy</h2>
      <p>
        A downloadable set of general information templates written from the
        flight details you enter: claim and escalation letters, a regulator
        complaint pack, a deadline sheet, an evidence checklist, refusal
        replies, and a rule summary, in PDF and editable DOCX. It is not legal
        advice, not a law firm service, not a claims company, and we do not
        file or negotiate your claim. No payout, refund from an airline, or
        reply is promised. The airline decides your claim.
      </p>
      <h2>Price and tax</h2>
      <p>
        USD 29 one time, no percentage and no subscription. Local currency
        and any tax are shown at checkout before you pay.
      </p>
      <h2>Delivery</h2>
      <p>
        Download from the success page and by an emailed link. The link is
        valid for 7 days and up to 5 downloads. Keep your own copy.
      </p>
      <h2>Refunds</h2>
      <p>
        Draft stance for final approval before sales open: if the pack cannot
        be generated or downloaded, or the details in it are materially wrong
        because of our error, email {CONTACT_EMAIL} within 14 days for a full
        refund and the download link is revoked. Because the pack is a
        digital download you can copy, change of mind after a successful
        download is not refunded, and an airline refusing your claim is not a
        refund reason, since no outcome is promised. This does not limit any
        consumer right that cannot be waived where you live.
      </p>
      <h2>Your part</h2>
      <p>
        Check every detail before sending anything, use the airline own claim
        form as well if it has one, keep proof of sending, and file before
        your deadline. Rules change; check the official regulation and your
        airline tariff.
      </p>
    </main>
  );
}
