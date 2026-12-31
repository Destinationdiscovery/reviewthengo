export type DeadlineInput = {
  country: "ca" | "eu" | "uk" | "us";
  flightDate: string;
  claimSentDate?: string;
};
export type DeadlineResult = {
  claimBy: string | null;
  airlineReplyBy: string | null;
  claimByIso: string | null;
  airlineReplyByIso: string | null;
  label: string;
  warning: string;
};
const iso = (d: Date) => d.toISOString().slice(0, 10);
const fmt = (d: Date) =>
  d.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
const parse = (s: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return d.getUTCFullYear() === +m[1] &&
    d.getUTCMonth() === +m[2] - 1 &&
    d.getUTCDate() === +m[3]
    ? d
    : null;
};
const addYears = (d: Date, y: number) => {
  const x = new Date(d);
  const mo = x.getUTCMonth();
  x.setUTCFullYear(x.getUTCFullYear() + y);
  if (x.getUTCMonth() !== mo) x.setUTCDate(0);
  return x;
};
const addDays = (d: Date, n: number) => {
  const x = new Date(d);
  x.setUTCDate(x.getUTCDate() + n);
  return x;
};
export function calculateDeadline(i: DeadlineInput): DeadlineResult {
  const f = parse(i.flightDate);
  if (!f)
    return {
      claimBy: null,
      airlineReplyBy: null,
      claimByIso: null,
      airlineReplyByIso: null,
      label: "Enter your flight date.",
      warning: "No date entered yet.",
    };
  const sent = i.claimSentDate ? parse(i.claimSentDate) : null;
  if (i.country === "ca")
    return {
      claimBy: fmt(addYears(f, 1)),
      airlineReplyBy: sent ? fmt(addDays(sent, 30)) : null,
      claimByIso: iso(addYears(f, 1)),
      airlineReplyByIso: sent ? iso(addDays(sent, 30)) : null,
      label: "Canada: claim in writing within 1 year of your flight date.",
      warning:
        (f.getTime() > Date.now()
          ? "Flight date is in the future. Check it. "
          : "") +
        (sent && sent < f
          ? "Claim sent date is before flight date. Check it. "
          : "") +
        "The airline then has 30 days to pay or explain in writing. Keep proof of the date you sent your claim.",
    };
  if (i.country === "eu")
    return {
      claimBy: fmt(addYears(f, 2)),
      airlineReplyBy: null,
      claimByIso: iso(addYears(f, 2)),
      airlineReplyByIso: null,
      label: "Europe: safest early date shown is 2 years after your flight.",
      warning:
        "The real limit is set by national law and can be 2 to 6 years. Do not treat this as a guaranteed last day. Proposed EU reform would change filing windows from Oct 23, 2027 if adopted as reported. File early.",
    };
  if (i.country === "uk")
    return {
      claimBy: null,
      airlineReplyBy: null,
      claimByIso: null,
      airlineReplyByIso: null,
      label: "UK: no single fixed airline filing deadline is shown here.",
      warning:
        "File as soon as possible. Court time limits and evidence problems can still hurt a late claim.",
    };
  return {
    claimBy: null,
    airlineReplyBy: null,
    claimByIso: null,
    airlineReplyByIso: null,
    label: "USA: no fixed delay compensation deadline.",
    warning:
      "Refund and denied boarding rules are separate. Keep the airline notice and receipts, and file promptly.",
  };
}
