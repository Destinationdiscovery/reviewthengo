import { describe, expect, it } from "vitest";
import { DEADLINE_CONSENT_VERSION, deadlineReminderInput, retentionUntil } from "./deadline-reminder";

const base = {
  email: "Person@Example.com",
  consent: true as const,
  consentVersion: DEADLINE_CONSENT_VERSION,
  country: "ca" as const,
  flightDate: "2026-12-20",
  claimByDate: "2027-12-20",
};
describe("deadline reminder input", () => {
  it("valid submit normalizes email", () => {
    expect(deadlineReminderInput.parse(base).email).toBe("person@example.com");
  });
  it("invalid email blocked", () => {
    expect(() => deadlineReminderInput.parse({ ...base, email: "nope" })).toThrow();
  });
  it("no consent blocked", () => {
    expect(() => deadlineReminderInput.parse({ ...base, consent: false })).toThrow();
  });
  it("retention is claim-by plus 90 days", () => {
    expect(retentionUntil("2027-12-20")).toBe("2028-03-19T00:00:00.000Z");
  });
});
