import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

const TITLE = "Air Canada Delay Compensation Checker | ReviewThenGo";
const DESCRIPTION =
  "Air Canada delayed or cancelled your flight? Check the APPR amounts, when they apply, and recent disrupted Air Canada flights you can check free.";

const CTA_URL =
  "https://protection-passager-passenger.otc-cta.gc.ca/en/refunds-and-compensation/flight-delays-cancellations-rebooking-refunds-compensation";

export const Route = createFileRoute("/air-canada-compensation")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/air-canada-compensation",
      modified: "2026-12-10",
      crumbs: [
        { name: "Home", path: "/" },
        {
          name: "Air Canada compensation",
          path: "/air-canada-compensation",
        },
      ],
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
          Protection Regulations (APPR), so the large-airline amounts apply
          on flights to, from, and within Canada. Check your flight against
          the rule, then send the claim yourself.
        </p>
      </div>
      <div className="wrap">
        <h2 className="s">What the APPR pays on Air Canada.</h2>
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
                <td>$400</td>
              </tr>
              <tr>
                <td>Delay or cancellation</td>
                <td>6 to under 9 hours late</td>
                <td>$700</td>
              </tr>
              <tr>
                <td>Delay or cancellation</td>
                <td>9 hours or more late</td>
                <td>$1,000</td>
              </tr>
              <tr>
                <td>Denied boarding</td>
                <td>Under 6 hours late</td>
                <td>$900</td>
              </tr>
              <tr>
                <td>Denied boarding</td>
                <td>6 to under 9 hours late</td>
                <td>$1,800</td>
              </tr>
              <tr>
                <td>Denied boarding</td>
                <td>9 hours or more late</td>
                <td>$2,400</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="hint">
          Amounts checked Dec 10, 2026 at the{" "}
          <a href={CTA_URL}>Canadian Transportation Agency</a>.
        </p>
        <h2 className="s">When the amounts apply.</h2>
        <p>
          Compensation is paid when the delay or cancellation was within Air
          Canada&apos;s control and not needed for safety. A delay caused by
          weather or another factor outside the airline&apos;s control does
          not pay compensation, though rebooking, care, and in some cases a
          refund still apply.
        </p>
        <p>
          You must claim in writing within 1 year of your flight date. Air
          Canada has 30 days to reply. For denied boarding, you must have
          checked in on time, and the airline must pay within 48 hours.
        </p>
        <p>
          Flights from Canada to Europe may also fall under EU261, and flights
          from the UK to Canada may fall under UK261. You claim under one rule
          for the same disruption, not two. The checker covers all four rules.
        </p>
        <h2 className="s">Recent disrupted Air Canada flights.</h2>
        <p>
          These flights were delayed or cancelled on the dates shown. A
          disrupted flight does not always mean compensation is due. Check
          the flight in the checker to see what the rule sets for it.
        </p>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Flight</th>
                <th scope="col">Route</th>
                <th scope="col">What happened</th>
                <th scope="col">Check it</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Dec 9, 2026</td>
                <td>AC166</td>
                <td>Edmonton to Toronto</td>
                <td>Cancelled</td>
                <td>
                  <a href="/claim-checker?country=ca&date=2026-12-09">
                    Check this flight
                  </a>
                </td>
              </tr>
              <tr>
                <td>Dec 8, 2026</td>
                <td>AC1947</td>
                <td>Montreal to Ottawa</td>
                <td>Cancelled, 8:35 p.m. departure</td>
                <td>
                  <a href="/claim-checker?country=ca&date=2026-12-08">
                    Check this flight
                  </a>
                </td>
              </tr>
              <tr>
                <td>Dec 6, 2026</td>
                <td>AC7303</td>
                <td>Toronto to Dallas</td>
                <td>Cancelled, 9:15 a.m. departure</td>
                <td>
                  <a href="/claim-checker?country=ca&date=2026-12-06">
                    Check this flight
                  </a>
                </td>
              </tr>
              <tr>
                <td>Dec 6, 2026</td>
                <td>AC80</td>
                <td>Toronto to Tel Aviv</td>
                <td>Delayed 65 minutes</td>
                <td>
                  <a href="/claim-checker?country=ca&date=2026-12-06">
                    Check this flight
                  </a>
                </td>
              </tr>
              <tr>
                <td>Dec 6 to 7, 2026</td>
                <td>Several Air Canada flights</td>
                <td>Through Toronto Pearson</td>
                <td>
                  Strong winds, NavCanada ground delay program, delays up to
                  3 hours, flexible rebooking offered
                </td>
                <td>
                  <a href="/claim-checker?country=ca&date=2026-12-06">
                    Check this flight
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="hint">
          Flights checked Dec 10, 2026 from Toronto Pearson flight status,
          Airportia, Flight Status, and Open Jaw. This list is updated as
          disruptions are confirmed. We do not detect flights automatically;
          check your own flight in the checker.
        </p>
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
