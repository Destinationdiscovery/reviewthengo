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
          <a className="mark" href="/">
            ReviewThenGo
          </a>
          <AdminLogoTrigger />
          <nav aria-label="Primary">
            <a href="/flight-status">Delayed &amp; cancelled</a>
            <a href="/claim-checker">Flight checker</a>
            <a href="/travel-insurance-help">Travel insurance</a>
            <a href="/videos">Videos</a>
            <a href="/free-guide">Free guide</a>
          </nav>
        </div>
      </header>
    </>
  );
}
