import { useEffect, useState } from "react";
import AdminLogoTrigger from "./AdminLogin";

/* Compact primary nav that wraps instead of hiding links on mobile, so
   Videos (and Airports, Claim Pack) stay visible at every width without
   a hamburger. Airline pages stay linked from the footer and guide, not
   the primary nav, so the site does not read Canada only. */

export default function SiteHeader() {
  const [path, setPath] = useState("");
  useEffect(() => setPath(window.location.pathname), []);
  const current = (href: string) =>
    path === href ? ("page" as const) : undefined;
  return (
    <>
      <div className="strip">
        <div className="wrap">
          <span>Daily cancelled and delayed flight tracking for Europe, the UK, Canada and the USA.</span>
        </div>
      </div>
      <header className="top">
        <div className="wrap bar" style={{ flexWrap: "wrap" }}>
          <AdminLogoTrigger />
          <nav
            aria-label="Primary"
            style={{
              flexWrap: "wrap",
              justifyContent: "flex-end",
              gap: "4px 16px",
              whiteSpace: "normal",
            }}
          >
            <a href="/flight-status" aria-current={current("/flight-status")}>Flights</a>
            <a href="/flights" aria-current={current("/flights")}>Airports</a>
            <a href="/claim-checker" aria-current={current("/claim-checker")}>Checker</a>
            <a href="/claim-pack" aria-current={current("/claim-pack")}>Claim Pack</a>
            <a href="/videos" aria-current={current("/videos")}>Videos</a>
            {path === "/free-guide" ? <a href="#steps" aria-current="page">Guide</a> : <a href="/free-guide">Guide</a>}
          </nav>
        </div>
      </header>
    </>
  );
}
