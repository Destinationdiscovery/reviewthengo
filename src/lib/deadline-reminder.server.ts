import { createHash, randomBytes } from "node:crypto";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { calculateDeadline } from "./deadline";
import {
  DEADLINE_CONSENT_TEXT,
  retentionUntil,
  type DeadlineReminderInput,
} from "./deadline-reminder";

const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");

// Deadline reminder capture. Private table, service role only.
// No email is sent here. Sending stays disabled until Tommy approves
// provider, double opt-in, sender identity and unsubscribe.
export async function saveDeadlineReminder(data: DeadlineReminderInput) {
  if (data.website) return { ok: true as const, deleteToken: null };
  if (data.country === "uk" || data.country === "us")
    throw new Error("Use the email fallback for UK and USA deadlines.");
  const flight = new Date(`${data.flightDate}T00:00:00Z`);
  const now = new Date();
  if (flight.getTime() > now.getTime() + 86400000 || flight.getUTCFullYear() < 2020)
    throw new Error("Check the flight date.");
  const calc = calculateDeadline({
    country: data.country,
    flightDate: data.flightDate,
    claimSentDate: data.country === "ca" ? data.claimSentDate || undefined : undefined,
  });
  if (!calc.claimByIso || new Date(`${calc.claimByIso}T00:00:00Z`) < now)
    throw new Error("That planning deadline has passed.");

  // Opportunistic purge: hard-delete expired and deleted rows.
  await supabaseAdmin.from("deadline_reminders" as never).delete().lt("retention_until", now.toISOString());
  await supabaseAdmin.from("deadline_reminders" as never).delete().eq("status", "deleted");

  const emailHash = sha256(data.email);
  const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const perEmail = await supabaseAdmin
    .from("deadline_reminders" as never)
    .select("id", { count: "exact", head: true })
    .eq("email_hash", emailHash)
    .gte("created_at", since);
  if (perEmail.error || (perEmail.count ?? 0) >= 5)
    throw new Error("Too many reminder requests. Try again later.");
  const global = await supabaseAdmin
    .from("deadline_reminders" as never)
    .select("id", { count: "exact", head: true })
    .gte("created_at", since);
  if (global.error || (global.count ?? 0) >= 100)
    throw new Error("Reminder saving is busy. Use the email fallback.");

  const deleteToken = randomBytes(32).toString("base64url");
  const row = {
    email: data.email,
    email_hash: emailHash,
    consent_at: now.toISOString(),
    consent_version: data.consentVersion,
    consent_text: DEADLINE_CONSENT_TEXT,
    country: data.country,
    flight_date: data.flightDate,
    claim_sent_date: data.country === "ca" ? data.claimSentDate || null : null,
    claim_by_date: calc.claimByIso,
    airline_reply_by_date: calc.airlineReplyByIso,
    utm_source: data.utmSource || null,
    utm_medium: data.utmMedium || null,
    utm_campaign: data.utmCampaign || null,
    utm_content: data.utmContent || null,
    status: "active",
    delete_token_hash: sha256(deleteToken),
    retention_until: retentionUntil(calc.claimByIso),
    reminder_due_at: new Date(
      new Date(`${calc.claimByIso}T00:00:00Z`).getTime() - 30 * 86400000,
    ).toISOString(),
  };
  const { error } = await supabaseAdmin.from("deadline_reminders" as never).insert(row as never);
  if (error) {
    if ((error as { code?: string }).code === "23505")
      return { ok: true as const, deleteToken: null };
    throw new Error("Reminder could not be saved. Use the email fallback.");
  }
  return { ok: true as const, deleteToken };
}

export async function deleteDeadlineReminder(token: string) {
  const { data, error } = await supabaseAdmin
    .from("deadline_reminders" as never)
    .delete()
    .eq("delete_token_hash", sha256(token))
    .select("id");
  if (error) throw new Error("Delete failed. Email us to delete it.");
  return { ok: true as const, deleted: Array.isArray(data) && data.length > 0 };
}
