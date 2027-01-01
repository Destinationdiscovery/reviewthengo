// Shared Claim Pack call to action, used in every logical place: free
// guide, checker eligible result, videos, cancelled/money-back, airport
// and board pages, airline and insurance guides. Honesty flips with the
// checkout state: while sales are closed the free guide is the solid
// button and the pack links to what is coming; when checkout is visible
// the pack is the solid USD 29 button. No Premium tier. No payout is promised.
import { CHECKOUT_PRICE_SPEC, isClaimPackCheckoutVisible } from "@/lib/stripe";
import { boardSrcSet, BOARD_SIZES } from "@/lib/board-images";
import { trackClaimCta } from "@/lib/site";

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
    ? `Get the Denial Pack: ${price} per booking`
    : "See what is coming";
  const packBody =
    body ??
    (checkoutVisible
      ? `${price} per booking for the denial moment: airline said safety or outside control, or 30 days silence. Escalation letters, regulator pack and deadline sheet in PDF and editable DOCX. No percentage, no payout promised.`
      : `For the denial moment: airline said safety or outside control, or 30 days silence. Escalation letters, regulator pack and deadline sheet. Denial Pack ${price} per booking, checkout opening after our final delivery test. No payment is taken yet.`);
  const click = (destination: "claim-pack" | "free-guide") => {
    trackClaimCta(source, destination);
  };

  if (variant === "compact") {
    return (
      <div className="pack-cta claim-cta-compact">
        <h3>{headline ?? "Airline denied it or went quiet?"}</h3>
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
      <img className="claim-cta-photo" src="/img/board/uk.jpg" srcSet={boardSrcSet("/img/board/uk.jpg")} sizes={BOARD_SIZES} width={960} height={640} alt="" loading="lazy" />
      <span className="chip ok">{checkoutVisible ? price : "Coming soon"}</span>
      <h3>{headline ?? "Denial and Escalation Pack"}</h3>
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
        <img className="claim-cta-photo" src="/img/board/canada.jpg" srcSet={boardSrcSet("/img/board/canada.jpg")} sizes={BOARD_SIZES} width={960} height={640} alt="" loading="lazy" />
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
