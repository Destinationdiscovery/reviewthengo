// Shared Claim Pack call to action, used in every logical place: free
// guide, checker eligible result, videos, cancelled/money-back, airport
// and board pages, airline and insurance guides. Honesty flips with the
// checkout state: while sales are closed the free guide is the solid
// button and the pack links to what is coming; when checkout is visible
// the pack is the solid USD 29 button. Premium is coming soon, never
// sold here. No payout is promised.
import { CHECKOUT_PRICE_SPEC, isClaimPackCheckoutVisible } from "@/lib/stripe";
import { trackSiteEvent } from "@/lib/site";

type Props = {
  variant?: "pair" | "pack" | "compact";
  source: string;
  guideHref?: string;
  headline?: string;
  body?: string;
  checkoutVisible?: boolean;
  showGuide?: boolean;
  // Optional prebuilt Claim Pack link carrying the visitor's checker
  // answers and flight identity (built by the checker). Used exactly
  // as given so nothing they already entered is lost on the way over.
  packHref?: string;
};

export default function ClaimPackCTA({
  variant = "pair",
  source,
  guideHref = "/free-guide",
  headline,
  body,
  checkoutVisible = isClaimPackCheckoutVisible(),
  showGuide = true,
  packHref: packHrefProp,
}: Props) {
  const price = CHECKOUT_PRICE_SPEC["claim-pack"].display;
  const packHref =
    packHrefProp ?? (checkoutVisible ? "/claim-pack" : "/claim-pack#waitlist");
  const packButton = checkoutVisible
    ? `Get the Claim Pack: ${price}`
    : "See what is coming";
  const packBody =
    body ??
    (checkoutVisible
      ? `${price} one time. The free guide gives you a model letter to fill in; the pack fills it in from the flight details you enter, and adds both escalation letters, the regulator pack and a deadline sheet, in PDF and editable DOCX. No percentage, no payout promised. Premium is coming soon.`
      : `The free guide gives you a model letter to fill in; the pack fills it in from the flight details you enter, and adds both escalation letters, the regulator pack and a deadline sheet. Claim Pack ${price}, checkout opening after our final delivery test. No payment is taken yet. Premium is coming soon.`);
  const click = (destination: string) => {
    trackSiteEvent("claim_cta_click", { source, destination });
    if (destination === "claim-pack") {
      trackSiteEvent("claim_pack_click", { source });
    }
  };

  if (variant === "compact") {
    return (
      <div className="pack-cta claim-cta-compact">
        <h3>{headline ?? "Want the letter filled in for your flight?"}</h3>
        <p>{packBody}</p>
        <div className="btns">
          <a
            className={checkoutVisible ? "btn solid" : "btn"}
            href={packHref}
            onClick={() => click("claim-pack")}
          >
            {packButton}
          </a>
          {showGuide ? (
            <a className="btn" href={guideHref} onClick={() => click("free-guide")}>
              Read the free guide
            </a>
          ) : null}
        </div>
      </div>
    );
  }

  const packCard = (
    <div className="tool claim-cta-card">
      <img className="claim-cta-photo" src="/img/board/uk.jpg" alt="" loading="lazy" />
      <span className="chip ok">{checkoutVisible ? price : "Coming soon"}</span>
      <h3>{headline ?? "The Claim Pack"}</h3>
      <p>{packBody}</p>
      <a
        className={checkoutVisible ? "btn solid" : "btn"}
        href={packHref}
        onClick={() => click("claim-pack")}
      >
        {packButton}
      </a>
    </div>
  );

  if (variant === "pack") return <div className="tools pair">{packCard}</div>;

  return (
    <div className="tools pair">
      <div className="tool claim-cta-card">
        <img className="claim-cta-photo" src="/img/board/canada.jpg" alt="" loading="lazy" />
        <span className="chip ok">Free</span>
        <h3>The free guide: how to claim it yourself</h3>
        <p>
          The steps, the evidence to gather, what to put in your letter, the
          amounts and deadlines for Europe, the UK, Canada and the USA, and
          what to do if the airline refuses or does not reply. Free, no
          email, no account.
        </p>
        <a
          className={checkoutVisible ? "btn" : "btn solid"}
          href={guideHref}
          onClick={() => click("free-guide")}
        >
          Read the free guide
        </a>
      </div>
      {packCard}
    </div>
  );
}
