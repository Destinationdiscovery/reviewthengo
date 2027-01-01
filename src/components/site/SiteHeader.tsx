import { useLocation } from "@tanstack/react-router";
import AdminLogoTrigger from "./AdminLogin";
import { trackClaimCta } from "@/lib/site";

/* Compact primary nav that wraps instead of hiding links on mobile, so
   Videos (and Airports, Claim Pack) stay visible at every width without
   a hamburger. Airline pages stay linked from the footer and guide, not
   the primary nav, so the site does not read Canada only. */

export default function SiteHeader() {
  const path = useLocation({ select: (location) => location.pathname });
  const home = path === "/";
  const current = (href: string) =>
    path === href ? ("page" as const) : undefined;
  return (
    <>
      {!home && (
        <div className="strip">
          <div className="wrap">
            <span>Daily cancelled and delayed flight tracking for Europe, the UK, Canada and the USA.</span>
          </div>
        </div>
      )}
      <header className="top top-home">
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
            {home ? (
              <>
                <a href="#how-it-works">How it works</a>
                <a href="/claim-checker">Checker</a>
                <a href="/free-guide" onClick={() => trackClaimCta("header", "free-guide")}>Free Guide</a>
                <a href="/admin">Sign in</a>
              </>
            ) : (
              <>
                <a href="/" aria-current={current("/")}>Home</a>
                <a href="/flights" aria-current={current("/flights")}>Airports</a>
                <a href="/claim-checker" aria-current={current("/claim-checker")}>Checker</a>
                <a href="/claim-pack#denial" aria-current={current("/claim-pack")} onClick={() => trackClaimCta("header", "claim-pack")}>Denied?</a>
                {path === "/free-guide" ? <a href="#steps" aria-current="page">Free Guide</a> : <a href="/free-guide" onClick={() => trackClaimCta("header", "free-guide")}>Guide</a>}
              </>
            )}
          </nav>
        </div>
      </header>
    </>
  );
}
