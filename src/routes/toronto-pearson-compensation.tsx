import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

const TITLE = "Toronto Pearson Flight Compensation | ReviewThenGo";
const DESCRIPTION =
  "Delayed or cancelled at Toronto Pearson? Check the APPR amounts, when they apply, and recent disrupted flights from Pearson you can check free.";

const CTA_URL =
  "https://protection-passager-passenger.otc-cta.gc.ca/en/refunds-and-compensation/flight-delays-cancellations-rebooking-refunds-compensation";

export const Route = createFileRoute("/toronto-pearson-compensation")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/toronto-pearson-compensation",
      modified: "2026-12-10",
      crumbs: [
        { name: "Home", path: "/" },
        {
          name: "Toronto Pearson compensation",
          path: "/toronto-pearson-compensation",
        },
      ],
    }),
  component: TorontoPearsonCompensation,
});

function TorontoPearsonCompensation() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Toronto Pearson compensation</p>
        <h1>Delayed or cancelled at Toronto Pearson?</h1>
        <p className="lede">
          Toronto Pearson is Canada&apos;s busiest airport, and most flights
          through it fall under Canada&apos;s Air Passenger Protection
          Regulations (APPR). Flights to Europe may also fall under EU261,
          and flights to the UK under UK261. Check your flight against the
          rule, then send the claim yourself.
        </p>
      </div>
      <div className="wrap">
        <h2 className="s">What the APPR pays on flights through Pearson.</h2>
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
                <td>$400</td>
                <td>$125</td>
              </tr>
              <tr>
                <td>Delay or cancellation</td>
                <td>6 to under 9 hours late</td>
                <td>$700</td>
                <td>$250</td>
              </tr>
              <tr>
                <td>Delay or cancellation</td>
                <td>9 hours or more late</td>
                <td>$1,000</td>
                <td>$500</td>
              </tr>
              <tr>
                <td>Denied boarding</td>
                <td>Under 6 hours late</td>
                <td colSpan={2}>$900</td>
              </tr>
              <tr>
                <td>Denied boarding</td>
                <td>6 to under 9 hours late</td>
                <td colSpan={2}>$1,800</td>
              </tr>
              <tr>
                <td>Denied boarding</td>
                <td>9 hours or more late</td>
                <td colSpan={2}>$2,400</td>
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
          Compensation is paid when the delay or cancellation was within the
          airline&apos;s control and not needed for safety. Weather, air
          traffic control, and other factors outside the airline&apos;s
          control do not pay compensation, though rebooking, care, and in some
          cases a refund still apply.
        </p>
        <p>
          You must claim in writing within 1 year of your flight date. The
          airline has 30 days to reply. Air Canada, WestJet, and most
          international carriers at Pearson are large airlines under the
          APPR, so the large-airline amounts apply to them.
        </p>
        <h2 className="s">Recent disrupted flights at Toronto Pearson.</h2>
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
                <td>Edmonton to Toronto Pearson</td>
                <td>Cancelled</td>
                <td>
                  <a href="/claim-checker?country=ca&date=2026-12-09">
                    Check this flight
                  </a>
                </td>
              </tr>
              <tr>
                <td>Dec 6, 2026</td>
                <td>AC7303</td>
                <td>Toronto Pearson to Dallas</td>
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
                <td>Toronto Pearson to Tel Aviv</td>
                <td>Delayed 65 minutes</td>
                <td>
                  <a href="/claim-checker?country=ca&date=2026-12-06">
                    Check this flight
                  </a>
                </td>
              </tr>
              <tr>
                <td>Dec 6 to 7, 2026</td>
                <td>Several flights</td>
                <td>Through Toronto Pearson</td>
                <td>
                  Strong winds, NavCanada ground delay program, delays up to
                  3 hours, flexible rebooking offered by Air Canada and
                  WestJet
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
            Check a Pearson flight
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
