import AdminLogoTrigger from "./AdminLogin";

export default function SiteHeader() {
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
            <a className="nav-extra" href="/travel-insurance-help">Insurance</a>
            <a className="nav-extra" href="/videos">Videos</a>
            <a href="/free-guide">Guide</a>
          </nav>
        </div>
      </header>
    </>
  );
}
