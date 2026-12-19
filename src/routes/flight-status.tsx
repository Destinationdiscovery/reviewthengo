import ClaimPackCTA from "@/components/site/ClaimPackCTA";
import { createFileRoute } from "@tanstack/react-router";
import FlightBoard from "@/components/site/FlightBoard";
import { pageHead } from "@/lib/seo";
import toolsCss from "../tools.css?url";

const TITLE = "Flight Status: Delayed Flights Today and Cancelled Flights Today | Europe, UK, Canada, USA";
const DESCRIPTION =
  "Check flight times and flight status on the daily cancelled and delayed flight tracking board for Europe, the UK, Canada and the USA. Spot your flight, then check flight delayed compensation: EUR 600, GBP 520, CAD 1,000, up to USD 2,150 if bumped. Free.";

export const Route = createFileRoute("/flight-status")({
  head: () =>
    pageHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/flight-status",
      modified: "2026-12-18",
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
        <h1>Daily Cancelled And Delayed Flight Tracking</h1>
        <p className="board-first-sub">
          Check flight times here. Find your flight on today&apos;s delayed
          flights and cancelled flights board, then check if compensation
          applies. Pick a departure airport, or a past date in the archive.
        </p>
      </div>
      <div className="wrap" style={{ marginBottom: 48 }}>
        <FlightBoard />
        <ClaimPackCTA variant="pair" source="flight-status" />
      </div>
    </main>
  );
}
