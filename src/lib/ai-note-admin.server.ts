// Server-only moderation for AI citation notes.
// Protected by AI_NOTE_ADMIN_TOKEN (server env, 32+ chars). When the
// env is absent the endpoint is disabled: fail closed, nothing lists,
// nothing changes status. Jude operates this daily; Tommy does not
// manage a screen. Only real outside AI citations may be approved.
import { bearerToken, looksLikeSelfNote, parseModeration, tokenMatches } from "@/lib/ai-note-admin";
async function dbClient() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

async function authorized(request: Request): Promise<boolean> {
  return tokenMatches(bearerToken(request), process.env["AI_NOTE_ADMIN_TOKEN"]);
}

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "cache-control": "no-store" } });

export async function listPendingAiNotes(request: Request): Promise<Response> {
  if (!(await authorized(request))) return json({ error: "unauthorized or moderation disabled" }, 401);
  const db = await dbClient();
  if (!db) return json({ error: "storage unavailable" }, 503);
  const { data, error } = await db
    .from("ai_notes" as never)
    .select("id,created_at,assistant,page_path,note,status")
    .eq("status", "pending")
    .order("created_at", { ascending: true })
    .limit(100);
  if (error) return json({ error: "list failed" }, 503);
  const notes = ((data ?? []) as unknown as Record<string, unknown>[]).map((row) => ({
    ...row,
    selfNoteSuspected: looksLikeSelfNote(String(row.assistant ?? ""), String(row.note ?? "")),
  }));
  return json({ pending: notes });
}

export async function moderateAiNote(request: Request): Promise<Response> {
  if (!(await authorized(request))) return json({ error: "unauthorized or moderation disabled" }, 401);
  let input: unknown;
  try {
    const text = await request.text();
    if (text.length > 4096) return json({ error: "body too large" }, 413);
    input = JSON.parse(text);
  } catch {
    return json({ error: "send JSON {id, action, evidence}" }, 400);
  }
  const parsed = parseModeration(input);
  if (!parsed.ok) return json({ error: parsed.error }, 400);
  const db = await dbClient();
  if (!db) return json({ error: "storage unavailable" }, 503);
  const { data: row, error: readError } = await db
    .from("ai_notes" as never)
    .select("id,assistant,note,status")
    .eq("id", parsed.id)
    .maybeSingle();
  if (readError || !row) return json({ error: "note not found" }, 404);
  const note = row as unknown as { assistant: string; note: string; status: string };
  if (note.status !== "pending") return json({ error: `note already ${note.status}` }, 409);
  if (parsed.action === "approve" && looksLikeSelfNote(note.assistant, note.note)) {
    return json({ error: "self/blind-test notes cannot be approved as outside proof; reject it" }, 422);
  }
  const status = parsed.action === "approve" ? "approved" : "rejected";
  const { error } = await db
    .from("ai_notes" as never)
    .update({ status } as never)
    .eq("id", parsed.id)
    .eq("status", "pending");
  if (error) return json({ error: "update failed" }, 503);
  // Evidence is returned to the operator log, never stored on the note
  // or published. The public log shows assistant, page, note, date only.
  return json({ ok: true, id: parsed.id, status, evidenceRecordedByOperator: parsed.evidence || null });
}
