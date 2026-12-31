import { z } from "zod";

export const DEADLINE_CONSENT_VERSION = "2026-12-31-v1";
export const DEADLINE_CONSENT_TEXT =
  "I consent to one deadline reminder and follow-up about this claim only. No newsletter. I can stop or ask for deletion at any time.";

const dateOnly = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((s) => {
    const d = new Date(`${s}T00:00:00Z`);
    return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
  }, "Invalid date");

const utm = z.string().trim().max(120).regex(/^[A-Za-z0-9._~-]*$/).optional();

export const deadlineReminderInput = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  consent: z.literal(true),
  consentVersion: z.literal(DEADLINE_CONSENT_VERSION),
  country: z.enum(["ca", "eu", "uk", "us"]),
  flightDate: dateOnly,
  claimSentDate: dateOnly.optional().or(z.literal("")),
  claimByDate: dateOnly.nullable().optional(),
  airlineReplyByDate: dateOnly.nullable().optional(),
  utmSource: utm,
  utmMedium: utm,
  utmCampaign: utm,
  utmContent: utm,
  // Honeypot: real visitors leave this empty.
  website: z.string().max(200).optional(),
});

export type DeadlineReminderInput = z.infer<typeof deadlineReminderInput>;

export function retentionUntil(claimByDate: string | null | undefined, now = new Date()) {
  const base = claimByDate ? new Date(`${claimByDate}T00:00:00Z`) : now;
  const d = new Date(base);
  d.setUTCDate(d.getUTCDate() + 90);
  return d.toISOString();
}
