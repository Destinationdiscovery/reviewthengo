import { useEffect, useState } from "react";
import AdminLogoTrigger from "./AdminLogin";

export default function SiteHeader() {
  const [path, setPath] = useState("");
  useEffect(() => setPath(window.location.pathname), []);
  return (
    <>
      <div className="strip">
        <div className="wrap">
          <span>Daily cancelled and delayed flight tracking for Europe, the UK, Canada and the USA.</span>
        </div>
      </div>
      <header className="top">
        <div className="wrap bar">
          <AdminLogoTrigger />
          <nav aria-label="Primary">
            <a href="/flight-status">Flights</a>
            <a href="/claim-checker">Checker</a>
            <a className="nav-extra" href="/videos">Videos</a>
            {path === "/free-guide" ? <a href="#steps" aria-current="page">Guide</a> : <a href="/free-guide">Guide</a>}
          </nav>
        </div>
      </header>
    </>
  );
}
