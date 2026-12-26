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

export default function MoneyTicker({ variant = "plain" }: { variant?: "plane" | "plain" } = {}) {
  const [amount, setAmount] = useState(() => unclaimedToday());

  useEffect(() => {
    setAmount(unclaimedToday());
    const id = setInterval(() => setAmount(unclaimedToday()), 1000);
    return () => clearInterval(id);
  }, []);

  if (variant === "plain") {
    return (
      <p className="money-ticker-plain" aria-label="Unclaimed today">
        <span>Unclaimed today</span>{" "}
        <strong suppressHydrationWarning>${amount.toLocaleString("en-CA")}</strong>{" "}
        <span aria-hidden="true">↑</span>
      </p>
    );
  }
  return (
    <div className="money-ticker-wrap">
      <p className="money-ticker" aria-label="Unclaimed today">
        <svg className="money-ticker-plane" viewBox="0 0 920 240" aria-hidden="true" focusable="false">
          <path d="M742 92 L826 18 Q846 2 852 28 L846 112 L790 128 Z" fill="#eef3f7" stroke="#cbd8e2" strokeWidth="4" strokeLinejoin="round" />
          <path d="M792 126 L902 104 Q918 102 912 116 L884 140 L796 142 Z" fill="#e83a2f" />
          <path d="M92 92 Q150 54 270 48 L688 62 Q790 68 838 104 Q858 120 838 140 Q790 178 680 184 L250 190 Q128 188 78 150 Q48 126 92 92 Z" fill="#ffffff" stroke="#cbd8e2" strokeWidth="4" />
          <path d="M78 146 Q190 184 360 186 L680 182 Q790 176 838 140 Q820 172 700 192 L260 198 Q130 196 78 146 Z" fill="#7fc4e8" opacity=".9" />
          <path d="M62 116 Q72 96 104 84 L118 142 Q76 142 62 116 Z" fill="#e83a2f" />
          <path d="M126 82 Q158 62 196 60 L214 88 Q168 96 132 98 Z" fill="#9be7ef" stroke="#cbd8e2" strokeWidth="3" />
          <g fill="#a9c8d8">
            <circle cx="268" cy="88" r="7" /><circle cx="306" cy="88" r="7" /><circle cx="344" cy="88" r="7" />
            <circle cx="632" cy="88" r="7" /><circle cx="670" cy="88" r="7" /><circle cx="708" cy="90" r="7" />
          </g>
          <path d="M392 142 L520 104 L590 112 L492 178 L420 184 Z" fill="#dbe7ef" stroke="#b9cbd8" strokeWidth="4" strokeLinejoin="round" />
          <g>
            <rect x="356" y="154" width="92" height="58" rx="24" fill="#2f7fc4" stroke="#1d5f99" strokeWidth="4" />
            <rect x="470" y="158" width="104" height="64" rx="27" fill="#3b93d6" stroke="#1d5f99" strokeWidth="4" />
            <path d="M448 158 Q462 184 448 210" fill="none" stroke="#e83a2f" strokeWidth="5" />
            <path d="M574 162 Q590 190 574 218" fill="none" stroke="#e83a2f" strokeWidth="5" />
          </g>
          <path d="M690 150 L742 126 L764 142 L716 168 Z" fill="#2f7fc4" />
        </svg>
        <span className="money-ticker-copy">
          <span className="money-ticker-label">Unclaimed today</span>{" "}
          <strong suppressHydrationWarning>
            ${amount.toLocaleString("en-CA")}
          </strong>{" "}
          <span className="money-ticker-arrow" aria-hidden="true">↑</span>
        </span>
      </p>
    </div>
  );
}
