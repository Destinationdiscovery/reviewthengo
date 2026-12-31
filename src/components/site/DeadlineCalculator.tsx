import { useMemo, useState } from "react";
import { calculateDeadline } from "@/lib/deadline";
import { CONTACT_EMAIL, trackSiteEvent } from "@/lib/site";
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
          onChange={(e) => setCountry(e.target.value as typeof country)}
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
        Honest route: this opens your own email app with a prefilled message to{" "}
        {CONTACT_EMAIL}. This site does not store your email itself, and nothing
        is sent until you press send there. We use it only for this deadline
        reminder and follow-up about this claim. No newsletter. Ask us to delete
        it at any time.
      </p>
      <div className="field">
        <label htmlFor="dc-email">
          Your email address, optional in the message
        </label>
        <input
          id="dc-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
      </div>
      <label className="checkline">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
        />{" "}
        I consent to one deadline reminder and follow-up about this claim only.
      </label>
      <div className="btns">
        <a
          className="btn solid"
          href={consent ? mailto : "#"}
          aria-disabled={!consent || !flightDate}
          onClick={(e) => {
            if (!consent) {
              e.preventDefault();
              setMsg("Tick the consent box first.");
              return;
            }
            trackSiteEvent("deadline_capture_click", {
              country,
              method: "mailto",
            });
            setMsg(
              "Your email app should open. Press send there to ask for the reminder.",
            );
          }}
        >
          Open my email app for a reminder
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
