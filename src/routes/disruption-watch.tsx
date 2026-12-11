import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

const TITLE = "Disruption Watch: Flights Affected Now | ReviewThenGo";
const DESCRIPTION =
  "Strikes, shutdowns and flight cancellations affecting travel right now, with dates and what to do next. Check your flight free and claim it yourself.";

export const Route = createFileRoute("/disruption-watch")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/disruption-watch",
      modified: "2026-12-10",
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Disruption watch", path: "/disruption-watch" },
      ],
    }),
  component: DisruptionWatch,
});

function DisruptionWatch() {
  return (
    <main>
      <div className="wrap toolhead">
        <p className="eyebrow">Disruption watch</p>
        <h1>Disruption watch: flights affected right now</h1>
        <p className="lede">
          Strikes, shutdowns, and cancellations that affect flights, listed
          with dates while they are happening. When no major disruption is
          being tracked, this page says so plainly.
        </p>
        <p className="notice">
          This page is updated when a disruption is confirmed, and it lists
          only what we could verify. We do not detect flights automatically.
          If your flight was delayed or cancelled, check it in the checker.
        </p>
      </div>
      <div className="wrap">
        <h2 className="s">Being tracked now, checked Dec 10, 2026.</h2>
        <h3>KLM cancels 92 long-haul flights in late December</h3>
        <p>
          KLM confirmed on Dec 4, 2026 that it is cutting 92 intercontinental
          flights, 46 arrivals and 46 departures, through Amsterdam in the
          second half of December 2026, after damaged aircraft, slower
          maintenance, and scarce spare parts thinned its widebody fleet.
          Affected passengers are being contacted and moved to adjacent
          departures where possible. If your KLM flight was cancelled, check
          it under EU261.{" "}
          <a href="/claim-checker?country=eu">Check a Europe flight</a>.
        </p>
        <h3>Porter Airlines pilots can legally strike from Dec 14</h3>
        <p>
          Porter Airlines pilots voted on Dec 4, 2026, 93 percent of those
          who voted, to authorize a strike. The pilots can legally strike from
          Monday, Dec 14, 2026, when the 21-day cooling-off period ends,
          though a further 72-hour strike notice is still required. As of Dec
          8, 2026, no strike notice had been issued, and Porter said all
          flights are operating normally. A strike is possible, not certain.
          If a Porter flight is cancelled, check it under the APPR.{" "}
          <a href="/claim-checker?country=ca">Check a Canada flight</a>.
        </p>
        <h3>Paris airports strike notice, Dec 17 to 20</h3>
        <p>
          Airport unions have filed a strike notice for Paris Charles de
          Gaulle and Orly from Dec 17 to 20, 2026, at the start of the
          Christmas holidays. If your flight through Paris is cancelled or
          delayed 3 hours or more, check it under EU261.{" "}
          <a href="/claim-checker?country=eu">Check a Europe flight</a>.
        </p>
        <h3>Barcelona airport security strike, Dec 4 to Jan 7</h3>
        <p>
          Security staff at Barcelona-El Prat have been on strike since Dec 4,
          2026, until Jan 7, 2027, with 90 percent minimum service. Expect
          long queues and possible delays. If your flight from Barcelona is
          delayed 3 hours or more at arrival, check it under EU261.{" "}
          <a href="/claim-checker?country=eu">Check a Europe flight</a>.
        </p>
        <h3>Air France and Transavia strike notice, Dec 17 to 26</h3>
        <p>
          Air France and Transavia pilots and cabin crew have filed a strike
          notice for Dec 17 to 26, 2026. Flights at risk have not been named.
          If your flight is cancelled or delayed, check it under EU261.{" "}
          <a href="/claim-checker?country=eu">Check a Europe flight</a>.
        </p>
        <h3>US federal funding expires Dec 11</h3>
        <p>
          US federal funding runs out at the end of Friday, Dec 11, 2026. If
          Congress does not pass a new spending deal or an extension, a partial
          government shutdown begins Saturday, Dec 12, 2026, as the busiest
          stretch of holiday flying starts, with air traffic control and TSA
          staff working unpaid. If your US flight is cancelled or
          significantly changed and you choose not to travel, check it under
          the US DOT refund rule.{" "}
          <a href="/claim-checker?country=us">Check a USA flight</a>.
        </p>
        <h2 className="s">Just passed.</h2>
        <p>
          Strong winds disrupted Toronto Pearson on Dec 6 to 7, 2026. NavCanada
          put a ground delay program in place for arrivals on the evening of
          Dec 6, with delays forecast up to 3 hours, and Air Canada and WestJet
          opened flexible rebooking for flights through Toronto, Montreal,
          Ottawa, and New York. That disruption has passed, but flights from
          Dec 6 and 7 can still be checked.{" "}
          <a href="/claim-checker?country=ca&date=2026-12-06">
            Check a Dec 6 flight
          </a>
          .
        </p>
        <h2 className="s">What to do if your flight is affected.</h2>
        <p>
          Keep your boarding pass and booking confirmation, note the time you
          actually arrived, and keep receipts for meals, hotels, and transport.
          Run the checker with your flight date to see what the rule sets and
          your deadline, then read the free guide for your country and send
          the claim yourself.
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
          Items checked Dec 10, 2026. The airline decides your claim. General
          information only, not legal advice.
        </p>
      </div>
    </main>
  );
}
