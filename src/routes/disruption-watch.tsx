import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

const TITLE = "Disruption Watch: Flights Affected Now | ReviewThenGo";
const DESCRIPTION =
  "Porter strike watch, Christmas peak travel guidance, and expiring last-Christmas APPR claims, checked Dec 12, 2026. Dated items, what to do next, free checker.";

export const Route = createFileRoute("/disruption-watch")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/disruption-watch",
      modified: "2026-12-12",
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
          Checked Dec 12, 2026. Strikes, shutdowns, and cancellations that
          affect flights, listed with dates while they are happening. Every item
          below carries the date it was last checked, and past items are
          labelled as past, so a stale item never sits under a right-now title.
        </p>
        <p className="notice">
          This page is updated when a disruption is confirmed, and it lists only
          what we could verify. We do not detect flights automatically. If your
          flight was delayed or cancelled, check it in the checker.
        </p>
      </div>
      <div className="wrap">
        <h2 className="s">Being tracked now, checked Dec 12, 2026.</h2>

        <h3>
          Porter Airlines strike watch: pilots can legally strike from Dec 14
        </h3>
        <p>
          Porter Airlines pilots voted on Dec 4, 2026, 93 percent of those who
          voted, to authorize a strike. A strike vote is not a strike. The
          pilots are in a legal strike position from Monday, Dec 14, 2026, when
          the cooling-off period ends, and a further 72-hour strike notice is
          still required before any walkout. As of Dec 10, 2026, no strike
          notice had been issued in the reports we checked, and Porter said all
          flights were operating normally. That was the position at our Dec 12,
          2026 check, based on reporting to Dec 10. If a notice is issued, this
          item will be updated and re-dated.
        </p>
        <p>
          If a Porter flight is cancelled because of a labour disruption, that
          is generally outside the airline&apos;s control under the APPR, so
          cash compensation may not apply, even for a long delay. Rebooking and,
          in some cases, a refund still matter. Crew shortages and maintenance
          problems are different, and those flights are worth checking. Read the{" "}
          <a href="/porter-flight-compensation">
            Porter flight compensation page
          </a>{" "}
          for what applies, or{" "}
          <a href="/claim-checker?country=ca">check a Canada flight</a>.
        </p>

        <h3>Christmas peak: the busiest flying days of the year are ahead</h3>
        <p>
          The Christmas and New Year peak runs from late December into early
          January, and it is when delays, cancellations, and missed connections
          hit the most people at once. Weather is a common cause at this time of
          year, and weather delays are normally outside the airline&apos;s
          control, so cash compensation may not apply even when the delay is
          long. Rebooking, care such as meals and a hotel, and in some cases a
          refund may still apply. Do not assume a Christmas weather delay means
          a cash claim.
        </p>
        <p>
          Before you fly, keep your booking confirmation and boarding pass, note
          the time you actually arrive, and keep receipts for meals, hotels, and
          transport. If your flight is disrupted, run the checker with your
          flight date to see what the rule sets and your deadline. The{" "}
          <a href="/christmas-flight-disruption">
            Christmas flight disruption page
          </a>{" "}
          walks through what to do at the airport and after.
        </p>

        <h3>Last Christmas claims are expiring this month</h3>
        <p>
          Canada APPR claims must be made in writing within 1 year of the flight
          date. That means flights disrupted in December 2025 hit their deadline
          in December 2026, on the same calendar date as the flight. If you were
          delayed 3 hours or more, cancelled, or denied boarding last Christmas
          and never claimed, check the flight now, before the date passes. A
          late claim can be refused for lateness alone.{" "}
          <a href="/claim-checker?country=ca">
            Check a last-Christmas Canada flight
          </a>
          , or read the{" "}
          <a href="/christmas-flight-disruption">
            Christmas flight disruption page
          </a>
          .
        </p>

        <h2 className="s">Also being tracked, last checked Dec 10, 2026.</h2>
        <p>
          The items in this section were verified on Dec 10, 2026 and have not
          been rechecked since. Treat the dates in each item as the record, and
          check your own flight before relying on them.
        </p>
        <h3>KLM cancels 92 long-haul flights in late December</h3>
        <p>
          KLM confirmed on Dec 4, 2026 that it is cutting 92 intercontinental
          flights, 46 arrivals and 46 departures, through Amsterdam in the
          second half of December 2026, after damaged aircraft, slower
          maintenance, and scarce spare parts thinned its widebody fleet.
          Affected passengers are being contacted and moved to adjacent
          departures where possible. If your KLM flight was cancelled, check it
          under EU261.{" "}
          <a href="/claim-checker?country=eu">Check a Europe flight</a>.
        </p>
        <h3>Paris airports strike notice, Dec 17 to 20</h3>
        <p>
          Airport unions have filed a strike notice for Paris Charles de Gaulle
          and Orly from Dec 17 to 20, 2026, at the start of the Christmas
          holidays. If your flight through Paris is cancelled or delayed 3 hours
          or more, check it under EU261.{" "}
          <a href="/claim-checker?country=eu">Check a Europe flight</a>.
        </p>
        <h3>Barcelona airport security strike, Dec 4 to Jan 7</h3>
        <p>
          Security staff at Barcelona-El Prat have been on strike since Dec 4,
          2026, until Jan 7, 2027, with 90 percent minimum service. Expect long
          queues and possible delays. If your flight from Barcelona is delayed 3
          hours or more at arrival, check it under EU261.{" "}
          <a href="/claim-checker?country=eu">Check a Europe flight</a>.
        </p>
        <h3>Air France and Transavia strike notice, Dec 17 to 26</h3>
        <p>
          Air France and Transavia pilots and cabin crew have filed a strike
          notice for Dec 17 to 26, 2026. Flights at risk have not been named. If
          your flight is cancelled or delayed, check it under EU261.{" "}
          <a href="/claim-checker?country=eu">Check a Europe flight</a>.
        </p>

        <h2 className="s">Just passed, dated items.</h2>
        <h3>US federal funding deadline, Dec 11, 2026: now past</h3>
        <p>
          This item was checked Dec 10, 2026, when US federal funding was due to
          run out at the end of Friday, Dec 11, 2026, with a partial government
          shutdown possible from Dec 12 if no spending deal or extension passed.
          That deadline has now passed, so it is no longer listed as a current
          item, and we have not re-verified the outcome for this page. If your
          US flight was cancelled or significantly changed and you chose not to
          travel, you may be eligible for a refund under the US DOT rule.{" "}
          <a href="/claim-checker?country=us">Check a USA flight</a>.
        </p>
        <p>
          Strong winds disrupted Toronto Pearson on Dec 6 to 7, 2026. NavCanada
          put a ground delay program in place for arrivals on the evening of Dec
          6, with delays forecast up to 3 hours, and Air Canada and WestJet
          opened flexible rebooking for flights through Toronto, Montreal,
          Ottawa, and New York. That disruption has passed, but flights from Dec
          6 and 7 can still be checked. Weather is normally outside the
          airline&apos;s control, so cash compensation may not apply, though
          rebooking, care, or a refund may.{" "}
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
          your deadline, then read the free guide for your country and send the
          claim yourself.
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
          Page checked Dec 12, 2026. Porter item based on reporting to Dec 10,
          2026. The airline decides your claim. General information only, not
          legal advice.
        </p>
      </div>
    </main>
  );
}
