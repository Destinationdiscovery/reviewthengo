import { useEffect, useState } from "react";
import AdminLogoTrigger from "./AdminLogin";

/* Compact primary nav that wraps instead of hiding links on mobile, so
   Videos (and Airports, Airlines, Claim Pack) stay visible at every
   width without a hamburger. Airlines is a details menu because there is
   no airlines index page; each airline page is one tap from here. */
const AIRLINE_LINKS = [
  { href: "/air-canada-compensation", label: "Air Canada compensation" },
  { href: "/westjet-flight-compensation", label: "WestJet compensation" },
  { href: "/porter-flight-compensation", label: "Porter compensation" },
  { href: "/diy-vs-claims-company", label: "DIY vs claims company" },
];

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
            <span style={{ position: "relative" }}>
              <details>
                <summary
                  style={{
                    cursor: "pointer",
                    padding: "10px 0",
                    listStyle: "none",
                    color: "#DCEFF9",
                  }}
                  aria-label="Airlines menu"
                >
                  Airlines
                </summary>
                <span
                  style={{
                    position: "absolute",
                    right: 0,
                    top: "100%",
                    zIndex: 80,
                    display: "grid",
                    gap: 4,
                    minWidth: 240,
                    padding: 12,
                    background: "#082A44",
                    border: "1px solid #2E6E8E",
                    borderRadius: 12,
                    boxShadow: "0 18px 40px rgba(0,0,0,.35)",
                  }}
                >
                  {AIRLINE_LINKS.map((l) => (
                    <a key={l.href} href={l.href} aria-current={current(l.href)}>
                      {l.label}
                    </a>
                  ))}
                </span>
              </details>
            </span>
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
