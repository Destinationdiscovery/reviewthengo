// Private moderation endpoint. GET lists pending AI citation notes,
// POST {id, action: "approve"|"reject", evidence} decides one.
// Bearer AI_NOTE_ADMIN_TOKEN required; disabled (401) until that
// server env is set. Never linked publicly, noindex by nature (API).
import { createFileRoute } from "@tanstack/react-router";
import { listPendingAiNotes, moderateAiNote } from "@/lib/ai-note-admin.server";

export const Route = createFileRoute("/api/admin/ai-notes")({
  server: {
    handlers: {
      GET: async ({ request }) => listPendingAiNotes(request),
      POST: async ({ request }) => moderateAiNote(request),
    },
  },
});
