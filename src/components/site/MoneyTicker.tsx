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
    <p className="money-ticker" aria-label="Unclaimed today">
      Unclaimed today{" "}
      <strong suppressHydrationWarning>
        ${amount.toLocaleString("en-CA")}
      </strong>{" "}
      <span aria-hidden="true">↑</span>
    </p>
  );
}
