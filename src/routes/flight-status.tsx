import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { createFileRoute } from "@tanstack/react-router";
import FlightBoard from "@/components/site/FlightBoard";
import { LATEST_DAY, formatBoardDate } from "@/lib/board";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "Flight Status: Delayed & Cancelled Flights Today";
const DESCRIPTION =
  "Check flight status and flight times for delayed and cancelled flights today in Europe, the UK, Canada and the USA, then check compensation free.";

export const Route = createFileRoute("/flight-status")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/flight-status",
      modified: LATEST_DAY.date,
      css: toolsCss,
      faq: [
        { q: "Where do I check my flight times?", a: "Use the board above. Pick your departure airport and date to see delayed flights today and cancelled flights today for Europe, the UK, Canada and the USA. If your flight is on the board, check whether compensation applies." },
        { q: "Is my flight on time?", a: "If your flight is not on the delayed and cancelled board for its date, it is not on that day's delayed and cancelled board. Always confirm live status with your airline before you travel." },
        { q: "I only got a meal voucher. Is that all I get?", a: "No. A meal voucher is care while you wait, not compensation. Compensation is separate money the rule for your flight may set, up to EUR 600 in Europe, GBP 520 in the UK, CAD 1,000 in Canada, and up to USD 2,150 in the USA if bumped. No payout is promised. The airline decides your claim." },
        { q: "How far back can I search delayed and cancelled flights?", a: "The archive starts Dec 18, 2026 and grows daily, toward compensation deadlines: Canada 1 year, the UK up to 6 years, Europe national limits, and USA refund rules. Use the date picker to search past dates in the archive." },
      ],
      crumbs: [
        { name: "Home", path: "/" },
        { name: "Flight status", path: "/flight-status" },
      ],
    }),
  component: FlightStatusPage,
});

function FlightStatusPage() {
  return (
    <main>
      <div className="wrap board-first">
        <p className="hint" aria-label="Breadcrumb">
          <a href="/">Home</a> / Flight status
        </p>
        <h1>Flight Status: Latest Delayed And Cancelled Flights</h1>
        <p className="board-first-sub">
          The full daily board. Latest board: {formatBoardDate(LATEST_DAY.date)}.
          Search by city, airport code, or flight number, filter Delayed /
          Cancelled / All, pick a departure airport or region, or open a past
          date in the archive. Then check if compensation applies.
        </p>
        <p className="hint" aria-label="On this page">
          On this page: <a href="#full-board">Full board</a> ·{" "}
          <a href="/flights">Airports</a> ·{" "}
          <a href="/claim-checker">Free checker</a> ·{" "}
          <a href="#claim-it">Claim it yourself</a>
        </p>
      </div>
      <div className="wrap" id="full-board" style={{ marginBottom: 48 }}>
        <FlightBoard variant="status" />
        <div id="claim-it">
          <ClaimPackCTA variant="pair" source="flight-status" />
        </div>
      </div>
    </main>
  );
}
