import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { createFileRoute } from "@tanstack/react-router";
import FlightBoard from "@/components/site/FlightBoard";
import NewsTicker from "@/components/site/NewsTicker";
import { LATEST_DAY } from "@/lib/board";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "Flight Status: Delayed & Cancelled Flights Today";
const FAQ = [
  {
    q: "Where do I check my flight times?",
    a: "Use the board above. Pick your departure airport and date to see delayed flights today and cancelled flights today for Europe, the UK, Canada and the USA. If your flight is on the board, check whether compensation applies.",
  },
  {
    q: "Is my flight on time?",
    a: "If your flight is not on the delayed and cancelled board for its date, it is not on that day's delayed and cancelled board. Always confirm live status with your airline before you travel.",
  },
  {
    q: "I only got a meal voucher. Is that all I get?",
    a: "No. A meal voucher is care while you wait, not compensation. Compensation is separate money the rule for your flight may set, up to EUR 600 in Europe, GBP 520 in the UK, CAD 1,000 in Canada, and up to USD 2,150 in the USA if bumped. No payout is promised. The airline decides your claim.",
  },
  {
    q: "How far back can I search delayed and cancelled flights?",
    a: "Older flight? Use the compensation checker to see if you may be eligible for compensation. Deadlines vary: Canada 1 year, the UK up to 6 years, Europe national limits, and USA refund rules.",
  },
];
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
      faq: FAQ,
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
        <h1>Delayed And Cancelled Flights Today</h1>
        <p className="board-first-sub">
          Spot your flight, then check if you are owed money from the airline.
        </p>
        <NewsTicker />
      </div>
      <div className="wrap" id="full-board" style={{ marginBottom: 48 }}>
        <FlightBoard variant="status" />
        <h2 className="s">Flight status questions.</h2>
        <div className="faq">
          {FAQ.map((f) => (
            <div className="faq-item" key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
        <div id="claim-it">
          <ClaimPackCTA variant="pair" source="flight-status" />
        </div>
      </div>
    </main>
  );
}
