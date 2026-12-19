import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

const TITLE = "Air Canada Delay Compensation Checker | ReviewThenGo";
const DESCRIPTION =
  "My Air Canada flight was cancelled or delayed, what do I do? APPR amounts, when they apply, how long you have to claim, and a free checker. Checked Dec 12, 2026.";

const FAQ = [
  {
    q: "My Air Canada flight was cancelled, what do I do?",
    a: "Keep your booking confirmation, boarding pass, and the cancellation notice, and note when you actually arrived at your final destination, including on any rebooked flight. If you arrived 3 hours or more late and the cancellation was within Air Canada's control and not needed for safety, you may be eligible for CAD 400, CAD 700, or CAD 1,000 under the APPR, depending on how late you arrived. Claim in writing within 1 year of your flight date. The airline decides your claim.",
  },
  {
    q: "My Air Canada flight was delayed 3 hours or more, can I claim?",
    a: "You may be eligible if you arrived 3 hours or more late at your final destination and the delay was within Air Canada's control and not needed for safety. The APPR amounts on a large airline are CAD 400 for 3 to under 6 hours late, CAD 700 for 6 to under 9 hours, and CAD 1,000 for 9 hours or more. Weather and other factors outside the airline's control do not pay cash compensation, though rebooking, care, and in some cases a refund may still apply.",
  },
  {
    q: "How long do I have to claim from Air Canada?",
    a: "Under the APPR, claim in writing within 1 year of your flight date. Air Canada has 30 days to pay or give you a written explanation. If your flight was in December 2025, your deadline falls in December 2026, so check it now. A late claim can be refused for lateness alone.",
  },
  {
    q: "Air Canada offered me a voucher instead of money. Do I have to accept it?",
    a: "No. Under the APPR, compensation must be paid in money unless the alternative is worth more, its value is given in writing, it never expires, and you confirm in writing that you choose it. You can ask for payment in money instead.",
  },
];

const CTA_URL =
  "https://protection-passager-passenger.otc-cta.gc.ca/en/refunds-and-compensation/flight-delays-cancellations-rebooking-refunds-compensation";

export const Route = createFileRoute("/air-canada-compensation")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/air-canada-compensation",
      modified: "2026-12-12",
      crumbs: [
        { name: "Home", path: "/" },
        {
          name: "Air Canada compensation",
          path: "/air-canada-compensation",
        },
      ],
      faq: FAQ,
    }),
  component: AirCanadaCompensation,
});

function AirCanadaCompensation() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Air Canada compensation</p>
        <h1>Air Canada delayed or cancelled your flight?</h1>
        <p className="lede">
          Air Canada is a large airline under Canada&apos;s Air Passenger
          Protection Regulations (APPR), so the large-airline amounts apply on
          flights to, from, and within Canada. Check your flight against the
          rule, then send the claim yourself.
        </p>
        <p>
          Checking flight status today? See{" "}
          <a href="/flight-status">delayed and cancelled flights today</a> for
          Europe, the UK, Canada and the USA, then check compensation. This
          page covers Canada flights.
        </p>
        <p className="hint">
          Page checked Dec 12, 2026. Amounts last verified Dec 10, 2026 at the
          Canadian Transportation Agency.
        </p>
      </div>
      <div className="wrap">
        <h2 className="s">How much may I be eligible for on Air Canada?</h2>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th scope="col">What happened</th>
                <th scope="col">How late you arrived</th>
                <th scope="col">Per passenger</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Delay or cancellation</td>
                <td>3 to under 6 hours late</td>
                <td>CAD 400</td>
              </tr>
              <tr>
                <td>Delay or cancellation</td>
                <td>6 to under 9 hours late</td>
                <td>CAD 700</td>
              </tr>
              <tr>
                <td>Delay or cancellation</td>
                <td>9 hours or more late</td>
                <td>CAD 1,000</td>
              </tr>
              <tr>
                <td>Denied boarding</td>
                <td>Under 6 hours late</td>
                <td>CAD 900</td>
              </tr>
              <tr>
                <td>Denied boarding</td>
                <td>6 to under 9 hours late</td>
                <td>CAD 1,800</td>
              </tr>
              <tr>
                <td>Denied boarding</td>
                <td>9 hours or more late</td>
                <td>CAD 2,400</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="hint">
          Amounts checked Dec 10, 2026 at the{" "}
          <a href={CTA_URL}>Canadian Transportation Agency</a>. These are the
          amounts the rule sets when the conditions are met, not promised
          payouts.
        </p>
        <h2 className="s">My Air Canada flight was cancelled, what do I do?</h2>
        <p>
          Keep your booking confirmation, boarding pass, and the cancellation
          notice, and note when you actually arrived at your final destination,
          including on any rebooked flight. Delay is measured on arrival, not
          departure. Then check the flight, gather your evidence, and claim in
          writing before your deadline. The{" "}
          <a href="/free-guide#model-letter">free guide model letter</a> and{" "}
          <a href="/free-guide#filing-links">Air Canada filing link</a> show you
          how.
        </p>
        <h2 className="s">
          My Air Canada flight was delayed 3 hours or more, can I claim?
        </h2>
        <p>
          You may be eligible when the delay or cancellation was within Air
          Canada&apos;s control and not needed for safety. A delay caused by
          weather or another factor outside the airline&apos;s control does not
          pay cash compensation, though rebooking, care, and in some cases a
          refund may still apply.
        </p>
        <p>
          How long do you have? Claim in writing within 1 year of your flight
          date. Air Canada has 30 days to pay or give you a written explanation.
          If your flight was in December 2025, your deadline falls in December
          2026, so do not wait. For denied boarding, you must have checked in on
          time, and the airline must pay within 48 hours.
        </p>
        <p>
          Flights from Canada to Europe may also fall under EU261, and flights
          from the UK to Canada may fall under UK261. You claim under one rule
          for the same disruption, not two. The checker covers all four rules.
        </p>
        <h2 className="s">What about specific disrupted Air Canada flights?</h2>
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
        <ClaimPackCTA variant="pair" source="air-canada-compensation" guideHref="/free-guide#ca" />
        <h2 className="s">Frequently asked questions.</h2>
        {FAQ.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
        <div className="btns">
          <a className="btn solid" href="/claim-checker?country=ca">
            Check an Air Canada flight
          </a>
          <a className="btn" href="/free-guide#ca">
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
