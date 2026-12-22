import { useEffect, useState } from "react";

export const UNCLAIMED_PER_SECOND = 172;

/** Dollars unclaimed so far today, Toronto time, ticking $172/sec. */
export function unclaimedToday(now: Date = new Date()): number {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);
  const seconds = get("hour") * 3600 + get("minute") * 60 + get("second");
  return seconds * UNCLAIMED_PER_SECOND;
}

export default function MoneyTicker() {
  const [amount, setAmount] = useState(() => unclaimedToday());

  useEffect(() => {
    setAmount(unclaimedToday());
    const id = setInterval(() => setAmount(unclaimedToday()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="money-ticker-wrap">
      <p className="money-ticker" aria-label="Unclaimed today">
        <span className="money-ticker-tail" aria-hidden="true" />
        <span className="money-ticker-wing money-ticker-wing-top" aria-hidden="true" />
        <span className="money-ticker-wing money-ticker-wing-bottom" aria-hidden="true" />
        <span className="money-ticker-label">Unclaimed today</span>{" "}
        <strong suppressHydrationWarning>
          ${amount.toLocaleString("en-CA")}
        </strong>{" "}
        <span className="money-ticker-arrow" aria-hidden="true">↑</span>
        <span className="money-ticker-cockpit" aria-hidden="true" />
      </p>
    </div>
  );
}
