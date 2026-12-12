import AdminLogoTrigger from "./AdminLogin";

export default function SiteHeader() {
  return (
    <>
      <div className="strip">
        <div className="wrap">
          <span>Independent flight and travel insurance help, Canada, USA, Europe and the UK.</span>
        </div>
      </div>
      <header className="top">
        <div className="wrap bar">
          <a className="mark" href="/">
            ReviewThenGo
          </a>
          <AdminLogoTrigger />
          <nav aria-label="Primary">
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
