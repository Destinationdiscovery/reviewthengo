import { useMemo, useState } from "react";
import { calculateDeadline } from "@/lib/deadline";
import { CONTACT_EMAIL, trackSiteEvent } from "@/lib/site";
import { DEADLINE_CONSENT_TEXT, DEADLINE_CONSENT_VERSION } from "@/lib/deadline-reminder";
import { removeDeadlineReminder, submitDeadlineReminder } from "@/lib/deadline-reminder.functions";
export default function DeadlineCalculator({
  initialCountry = "ca",
  initialFlightDate = "",
}: {
  initialCountry?: "ca" | "eu" | "uk" | "us";
  initialFlightDate?: string;
}) {
  const [country, setCountry] = useState(initialCountry);
  const [flightDate, setFlightDate] = useState(initialFlightDate);
  const [sent, setSent] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [msg, setMsg] = useState("");
  const [website, setWebsite] = useState("");
  const [busy, setBusy] = useState(false);
  const [deleteToken, setDeleteToken] = useState<string | null>(null);
  const r = useMemo(
    () => calculateDeadline({ country, flightDate, claimSentDate: sent }),
    [country, flightDate, sent],
  );
  const mailto = useMemo(() => {
    const body = [
      `Please remind me about my flight claim deadline.`,
      `Country rule: ${country.toUpperCase()}`,
      `Flight date: ${flightDate || "[add date]"}`,
      `Planning date: ${r.claimBy ?? "see calculator warning"}`,
      r.airlineReplyBy ? `Airline reply clock ends: ${r.airlineReplyBy}` : "",
      `My email address is: ${email || "[send from the address to use]"}`,
      "I consent to one deadline reminder and a follow-up about this claim only. I can ask you to delete my email at any time.",
    ]
      .filter(Boolean)
      .join("\n");
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Flight claim deadline reminder")}&body=${encodeURIComponent(body)}`;
  }, [country, flightDate, r, email]);
  return (
    <section className="card" aria-label="Flight claim deadline calculator">
      <h2>Claim deadline calculator</h2>
      <p className="note">
        Canada first, with actual dates. Europe, UK and USA warnings avoid false
        precision.
      </p>
      <div className="field">
        <label htmlFor="dc-country">Rule</label>
        <select
          id="dc-country"
          value={country}
          onChange={(e) => { setCountry(e.target.value as typeof country); setSent(""); }}
        >
          <option value="ca">Canada, APPR</option>
          <option value="eu">Europe, EU261</option>
          <option value="uk">UK, UK261</option>
          <option value="us">USA, refund and denied boarding</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="dc-flight">Flight date</label>
        <input
          id="dc-flight"
          type="date"
          value={flightDate}
          onChange={(e) => setFlightDate(e.target.value)}
        />
      </div>
      {country === "ca" ? (
        <div className="field">
          <label htmlFor="dc-sent">
            Date you sent your claim, if already sent
          </label>
          <input
            id="dc-sent"
            type="date"
            value={sent}
            onChange={(e) => setSent(e.target.value)}
          />
          <p className="hint">
            Used only to show the airline 30 day reply clock.
          </p>
        </div>
      ) : null}
      <p className="note">
        <strong>{r.label}</strong>
        {r.claimBy ? (
          <>
            {" "}
            Planning date <strong>{r.claimBy}</strong>.
          </>
        ) : null}
        {r.airlineReplyBy ? (
          <>
            {" "}
            Airline reply clock ends <strong>{r.airlineReplyBy}</strong>.
          </>
        ) : null}
      </p>
      <p className="hint">
        {r.warning} General information only, not legal advice. The airline
        decides your claim.
      </p>
      <h3>Email me this deadline</h3>
      <p className="hint">
        Save this deadline for one reminder and follow-up about this claim only.
        No newsletter. We store your email, flight date, deadline dates, rule
        and source tags until 90 days after the planning date, then purged.
        Reminder sending is not switched on yet, so keep your own calendar note
        too. Stop or delete any time with the delete button after saving, or
        email {CONTACT_EMAIL}.
      </p>
      <div className="field">
        <label htmlFor="dc-email">Your email address</label>
        <input id="dc-email" type="email" autoComplete="email" value={email}
          onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
      </div>
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px" }}>
        <label>Website<input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
      </div>
      <label className="checkline">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />{" "}
        {DEADLINE_CONSENT_TEXT}
      </label>
      <div className="btns">
        <button className="btn solid" type="button" disabled={busy}
          onClick={async () => {
            if (!consent) { setMsg("Tick the consent box first."); return; }
            if (!flightDate) { setMsg("Enter your flight date first."); return; }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setMsg("Enter a valid email address."); return; }
            if (country === "uk" || country === "us") { setMsg("UK and USA have no single planning date here. Use the email fallback."); return; }
            trackSiteEvent("deadline_capture_click", { country, method: "backend" });
            setBusy(true);
            try {
              const q = new URLSearchParams(window.location.search);
              const utm = (k: string) => (q.get(k) || "").replace(/[^A-Za-z0-9._~-]/g, "").slice(0, 120) || undefined;
              const res = await submitDeadlineReminder({ data: {
                email: email.trim(), consent: true, consentVersion: DEADLINE_CONSENT_VERSION,
                country, flightDate, claimSentDate: sent || undefined,
                claimByDate: r.claimByIso, airlineReplyByDate: r.airlineReplyByIso,
                utmSource: utm("utm_source"), utmMedium: utm("utm_medium"),
                utmCampaign: utm("utm_campaign"), utmContent: utm("utm_content"), website,
              }});
              setDeleteToken(res.deleteToken);
              trackSiteEvent("deadline_capture_submit", { country, method: "backend" });
              setMsg("Saved. Reminder sending is not switched on yet, so keep your own calendar note too.");
            } catch {
              setMsg("Could not save it here. Use the email fallback below.");
            } finally { setBusy(false); }
          }}>
          {busy ? "Saving..." : "Save my deadline reminder"}
        </button>
        {deleteToken ? (
          <button className="btn" type="button" onClick={async () => {
            try { await removeDeadlineReminder({ data: { token: deleteToken } }); setDeleteToken(null); setMsg("Deleted. We will not use that email for this reminder."); }
            catch { setMsg(`Delete failed here. Email ${CONTACT_EMAIL} to delete it.`); }
          }}>Delete my saved email</button>
        ) : null}
        <a className="btn" href={consent ? mailto : "#"} aria-disabled={!consent}
          onClick={(e) => { if (!consent) { e.preventDefault(); setMsg("Tick the consent box first."); return; }
            trackSiteEvent("deadline_capture_click", { country, method: "mailto" }); }}>
          Email fallback
        </a>
      </div>
      {msg ? (
        <p className="note" role="status">
          {msg}
        </p>
      ) : null}
    </section>
  );
}
