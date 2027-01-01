// The dates the rules behind the site were last checked, in one place.
// The footer, home page, About page, free guide, checker tables, method page
// and refused-claim box all read from here, so they cannot disagree.
//
// Change a date only after someone has really read the official sources again.
// Never set one from a build, a script or today's date.
//
// Pages that made their own later check (the airline pages, the strike page,
// the Christmas page and so on) keep that date next to what was checked.
// Pure module with no imports.

export const RULE_DATES = {
  // The site-wide check of the Europe, UK, Canada and USA rules. Pages showed
  // both 9 and 12 Dec 2026 before this file; the older one is used until the
  // next full review.
  rules: "2026-12-09",
  // The amounts table on the checker and the refund page.
  amounts: "2026-12-10",
  // Claims companies' own price pages.
  companyFees: "2026-12-10",
  // Canadian Transportation Agency guidance on refused claims, and the
  // method page.
  denial: "2026-12-31",
  method: "2026-12-31",
} as const;

export const NEXT_FULL_REVIEW = "first week of Jan 2027";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

// "2026-12-09" -> "Dec 9, 2026", by hand so no time zone can shift the day.
export function formatRuleDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  const name = month ? MONTHS[month - 1] : undefined;
  return year && name && day ? `${name} ${day}, ${year}` : iso;
}
