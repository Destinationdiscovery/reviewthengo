import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { PAGE_DATES } from "@/lib/page-dates";
import { RULES_LAST_CHECKED } from "@/lib/rule-dates";
import { trackClaimCta } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

const TITLE = "Toronto Pearson Flight Compensation | ReviewThenGo";
const DESCRIPTION =
  "Delayed or cancelled at Toronto Pearson? Canada compensation amounts, when they apply, your claim deadline, and a free checker. Checked Dec 12, 2026.";

const FAQ = [
  {
    q: "My flight from Toronto Pearson was cancelled, what do I do?",
    a: "Keep your booking confirmation, boarding pass, and the cancellation notice, and note when you actually arrived at your final destination, including on any rebooked flight. If you arrived 3 hours or more late and the cancellation was within the airline's control and not needed for safety, you may be eligible for CAD 400, CAD 700, or CAD 1,000 on a large airline under the APPR, depending on how late you arrived. Claim in writing within 1 year of your flight date. The airline decides your claim.",
  },
  {
    q: "My Pearson flight was delayed by weather. Can I still claim?",
    a: "Weather is normally outside the airline's control, so cash compensation may not apply even for a long weather delay. Rebooking, care such as meals and a hotel, and in some cases a refund may still apply. If the airline gives weather as the reason, ask it to state the specific cause and the evidence for it in writing. A general statement is not evidence.",
  },
  {
    q: "How long do I have to claim for a Pearson flight?",
    a: "Under the APPR, claim in writing within 1 year of your flight date, and the airline has 30 days to pay or give you a written explanation. Flights disrupted in December 2025 hit their deadline in December 2026. EU261 and UK261 flights have different deadlines, which the checker names for your flight.",
  },
  {
    q: "Which rule covers my flight through Toronto Pearson?",
    a: "Most flights to, from, and within Canada fall under Canada's APPR. Flights departing Europe for Pearson may fall under EU261, and flights departing the UK may fall under UK261. You claim under one rule for the same disruption, not two. The checker covers all four rules, including US DOT refunds.",
  },
];

const CTA_URL =
  "https://protection-passager-passenger.otc-cta.gc.ca/en/refunds-and-compensation/flight-delays-cancellations-rebooking-refunds-compensation";

export const Route = createFileRoute("/toronto-pearson-compensation")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/toronto-pearson-compensation",
      modified: PAGE_DATES["/toronto-pearson-compensation"],
      crumbs: [
        { name: "Home", path: "/" },
        {
          name: "Toronto Pearson compensation",
          path: "/toronto-pearson-compensation",
        },
      ],
      faq: FAQ,
    }),
  component: TorontoPearsonCompensation,
});

function TorontoPearsonCompensation() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Toronto Pearson compensation</p>
        <h1>Delayed Or Cancelled At Toronto Pearson?</h1>
        <p className="lede">
          Toronto Pearson is Canada&apos;s busiest airport, and most flights
          through it fall under Canada&apos;s passenger protection rules.
          Flights to Europe may also fall under Europe&apos;s rules, and
          flights to the UK under the UK&apos;s rules. Check your flight against the rule,
          then send the claim yourself.
        </p>
        <p>
          Checking flight status today? See{" "}
          <a href="/flight-status">delayed and cancelled flights today</a> for
          Europe, the UK, Canada and the USA, then check compensation. This
          page covers Canada flights.
        </p>
        <p className="hint">
          Page checked Dec 12, 2026. Amounts last verified {RULES_LAST_CHECKED} at the
          Canadian Transportation Agency.
        </p>
      </div>
      <div className="wrap">
        <h2 className="s">
          How much may I be eligible for on a Pearson flight?
        </h2>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th scope="col">What happened</th>
                <th scope="col">How late you arrived</th>
                <th scope="col">Large airline</th>
                <th scope="col">Small airline</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Delay or cancellation</td>
                <td>3 to under 6 hours late</td>
                <td>CAD 400</td>
                <td>CAD 125</td>
              </tr>
              <tr>
                <td>Delay or cancellation</td>
                <td>6 to under 9 hours late</td>
                <td>CAD 700</td>
                <td>CAD 250</td>
              </tr>
              <tr>
                <td>Delay or cancellation</td>
                <td>9 hours or more late</td>
                <td>CAD 1,000</td>
                <td>CAD 500</td>
              </tr>
              <tr>
                <td>Denied boarding</td>
                <td>Under 6 hours late</td>
                <td colSpan={2}>CAD 900</td>
              </tr>
              <tr>
                <td>Denied boarding</td>
                <td>6 to under 9 hours late</td>
                <td colSpan={2}>CAD 1,800</td>
              </tr>
              <tr>
                <td>Denied boarding</td>
                <td>9 hours or more late</td>
                <td colSpan={2}>CAD 2,400</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="hint">
          Amounts checked {RULES_LAST_CHECKED} at the{" "}
          <a href={CTA_URL}>Canadian Transportation Agency</a>. These are the
          amounts the rule sets when the conditions are met, not promised
          payouts.
        </p>
        <h2 className="s">
          My flight from Toronto Pearson was cancelled, what do I do?
        </h2>
        <p>
          Keep your booking confirmation, boarding pass, and the cancellation
          notice, and note when you actually arrived at your final destination,
          including on any rebooked flight. Delay is measured on arrival, not
          departure. Then check the flight, gather your evidence, and claim in
          writing before your deadline. The{" "}
          <a href="/free-guide#model-letter">free guide model letter</a> shows
          you what to write.
        </p>
        <h2 className="s">
          My Pearson flight was delayed 3 hours or more, can I claim?
        </h2>
        <p>
          You may be eligible when the delay or cancellation was within the
          airline&apos;s control and not needed for safety. Weather, air traffic
          control, and other factors outside the airline&apos;s control do not
          pay cash compensation, though rebooking, care, and in some cases a
          refund may still apply. If the airline blames weather, ask it for the
          specific cause and the evidence in writing.
        </p>
        <p>
          How long do you have? Claim in writing within 1 year of your flight
          date. The airline has 30 days to pay or give you a written
          explanation. Flights disrupted in December 2025 hit their deadline in
          December 2026, so do not wait. Air Canada, WestJet, and most
          international carriers at Pearson are large airlines under the APPR,
          so the large-airline amounts apply to them.
        </p>
        <h2 className="s">What about specific disrupted Pearson flights?</h2>
        <p>
          This page no longer lists individual recent flights. A dated list goes
          stale within days, and a disrupted flight does not always mean
          compensation is due. Current disruptions we have verified, with their
          check dates, are on the{" "}
          <a href="/disruption-watch">disruption watch page</a>, checked Dec 12,
          2026. For your own flight, whatever the date, run the checker with
          your flight date and arrival delay. It names the rule, the amount you
          may be eligible for, and your deadline.
        </p>
        <ClaimPackCTA variant="pair" source="toronto-pearson-compensation" guideHref="/free-guide#ca" />
        <h2 className="s">Frequently asked questions.</h2>
        {FAQ.map((f) => (
          <div className="faq-item" key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
        <div className="btns">
          <a className="btn solid" href="/claim-checker?country=ca">
            Check a Pearson flight
          </a>
          <a className="btn" href="/free-guide#ca" onClick={() => trackClaimCta("toronto-pearson-compensation", "free-guide")}>
            Read the free guide, Canada
          </a>
        </div>
        <p className="hint">
          The airline decides your claim. General information only, not legal
          advice.
        </p>
      </div>
    </main>
  );
}
