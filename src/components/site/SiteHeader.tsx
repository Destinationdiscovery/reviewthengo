import AdminLogoTrigger from "./AdminLogin";

export default function SiteHeader() {
  return (
    <>
      <div className="strip">
        <div className="wrap">
          <span>Independent flight rules checker, Canada, USA and Europe.</span>
        </div>
      </div>
      <header className="top">
        <div className="wrap bar">
          <a className="mark" href="/">
            ReviewThenGo
          </a>
          <AdminLogoTrigger />
          <nav aria-label="Primary">
            <a href="/claim-checker?country=ca">Canada checker</a>
            <a href="/claim-checker?country=eu">Europe checker</a>
            <a href="/claim-checker?country=uk">UK checker</a>
            <a href="/claim-checker?country=us">USA checker</a>
            <a href="/claim-pack">Claim Pack, $29</a>
          </nav>
        </div>
      </header>
    </>
  );
}
