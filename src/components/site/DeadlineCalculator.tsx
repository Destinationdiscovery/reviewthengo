import { useMemo, useState } from "react";
import { calculateDeadline } from "@/lib/deadline";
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
  const r = useMemo(
    () => calculateDeadline({ country, flightDate, claimSentDate: sent }),
    [country, flightDate, sent],
  );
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
      {/* Deadline reminder email form hidden Jan 1 2027 until sending actually works with provider and double opt-in proof. Do not collect addresses before then. */}
    </section>
  );
}
