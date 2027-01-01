/// <reference types="node" />
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { formatRuleDate, RULE_DATES } from "./rule-dates";

// Files that must read their dates from rule-dates.ts, never type them in.
const SHARED = [
  "src/components/site/SiteFooter.tsx",
  "src/components/site/CheckerTables.tsx",
  "src/components/site/DenialHelp.tsx",
  "src/routes/about.tsx",
  "src/routes/diy-vs-claims-company.tsx",
  "src/routes/index.tsx",
  "src/routes/method-and-not-eligible.tsx",
  "src/routes/refund-vs-compensation.tsx",
];

describe("rule dates", () => {
  it("formats a date without shifting the day", () => {
    expect(formatRuleDate("2026-12-09")).toBe("Dec 9, 2026");
    expect(formatRuleDate("2027-01-31")).toBe("Jan 31, 2027");
    expect(formatRuleDate("soon")).toBe("soon");
  });

  it("holds real dates that are not in the future", () => {
    for (const date of Object.values(RULE_DATES)) {
      expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Date.parse(date)).toBeLessThanOrEqual(Date.now());
    }
  });

  it("has no typed-in rule date in the shared places", () => {
    for (const file of SHARED) {
      const text = readFileSync(file, "utf8").replace(/\s+/g, " ");
      expect(text, file).not.toMatch(
        /(rules|amounts|fees|source,?) (last )?checked:? (\d{1,2} )?[A-Z][a-z]{2} \d/i,
      );
    }
  });
});
