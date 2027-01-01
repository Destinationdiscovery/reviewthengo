import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { PAGE_DATES } from "@/lib/page-dates";
import { trackClaimCta } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

const TITLE = "Disruption Watch: Delayed Flights Today | ReviewThenGo";
const DESCRIPTION =
  "Flight status disruption watch, checked Dec 18, 2026: strikes and cancellations in Europe, the UK, Canada and the USA, with what to do next.";

export const Route = createFileRoute("/disruption-watch")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/disruption-watch",
      modified: PAGE_DATES["/disruption-watch"],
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
        <p className="eyebrow">Delayed flights today and cancelled flights today</p>
        <h1>Disruption Watch: Delayed And Cancelled Flights</h1>
        <p className="lede">
          Checked Dec 18, 2026. Strikes, shutdowns, and cancellations that
          affect flights in Europe, the UK, Canada and the USA, listed with
          dates while they are happening. Every item below carries the date it
          was last checked, and past items are labelled as past, so a stale item
          never sits under a right-now title.
        </p>
        <p className="hint">
          Checking flight status or flight times today? Start with{" "}
          <a href="/flight-status">delayed and cancelled flights today</a> on
          the disruption board and spot your flight. This watch page is the
          dated background behind the board. It is updated when a disruption is
          confirmed, and it lists only what we could verify.
        </p>
      </div>
      <div className="wrap">
        <h2 className="s">Being tracked now, checked Dec 18, 2026.</h2>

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
          Before you fly, check flight status and flight times on the{" "}
          <a href="/flight-status">delayed and cancelled flights today</a>{" "}
          board, keep your booking confirmation and boarding pass, note
          the time you actually arrive, and keep receipts for meals, hotels, and
          transport. If your flight is disrupted, run the checker with your
          flight date to see what the rule sets and your deadline. The{" "}
          <a href="/christmas-flight-disruption">
            Christmas flight disruption page
          </a>{" "}
          walks through what to do at the airport and after.
        </p>

        <h3>Some last-Christmas claims expire this month: check your deadline</h3>
        <p>
          Deadlines differ by country. Canada gives 1 year from the flight
          date to claim in writing, so flights disrupted in December 2025 hit
          their deadline in December 2026, on the same calendar date as the
          flight. Europe and the UK usually give years, so a last-Christmas
          flight there may still be claimable. If you were delayed 3 hours or
          more, cancelled, or denied boarding last Christmas and never claimed,
          check your deadline now, before it passes. A late claim can be refused
          for lateness alone.{" "}
          <a href="/claim-checker">Check your last-Christmas flight</a>
          , or read the{" "}
          <a href="/christmas-flight-disruption">
            Christmas flight disruption page
          </a>
          .
        </p>

        <h2 className="s">Also being tracked, by region.</h2>
        <p>
          Europe items in this section were verified on Dec 10, 2026 and have
          not been rechecked since. The Canada Porter item was updated
          Dec 18, 2026. Treat the date in each
          item as the record, and check your own flight before relying on it.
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

        <h3>Porter Airlines: tentative agreement reached</h3>
        <p>
          Porter and its pilots, represented by ALPA, reached a tentative
          collective agreement on Dec 17, 2026, and Porter said there will be
          no disruption to flights. Ratification is pending. A strike
          authorization earlier in December did not become a strike.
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
          Spot your flight on the{" "}
          <a href="/flight-status">delayed and cancelled flights today</a>{" "}
          board, run the checker with your flight date to see what the rule
          sets and your deadline, then read the free guide for your country and
          send the claim yourself.
        </p>
        <div className="btns">
          <a className="btn solid" href="/claim-checker">
            Check my flight
          </a>
          <a className="btn" href="/flight-status">
            See delayed and cancelled flights today
          </a>
          <a className="btn" href="/free-guide" onClick={() => trackClaimCta("disruption-watch", "free-guide")}>
            Read the free guide
          </a>
        </div>
        <p className="hint">
          Page checked Dec 18, 2026. Porter item updated Dec 18, 2026. The airline decides your claim. General information only, not
          legal advice.
        </p>
        <ClaimPackCTA variant="compact" source="disruption-watch" />
      </div>
    </main>
  );
}
