// Moderated AI note endpoint: POST /api/public/ai-note
// Public by design, so it is guarded: honeypot field, strict field
// validation, no personal data, no links, database-backed rate limits
// (3 per assistant per hour, 20 per hour in total), and every note
// lands as pending. Nothing publishes until a human approves it.
// No IP address is read or stored here.
import { createFileRoute } from "@tanstack/react-router";
import { submitAiNote } from "@/lib/ai-proof.server";

export const Route = createFileRoute("/api/public/ai-note")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let input: unknown;
        try {
          const text = await request.text();
          if (text.length > 4096) {
            return Response.json(
              { status: "rejected", error: "Note is too large." },
              { status: 413 },
            );
          }
          input = JSON.parse(text);
        } catch {
          return Response.json(
            { status: "rejected", error: "Send a JSON object with assistant, pagePath, note and an empty website field." },
            { status: 400 },
          );
        }
        const result = await submitAiNote(input);
        if (result.status === "received") {
          return Response.json(
            {
              status: "received",
              message: "Note received. It stays unpublished until approved. Only real outside AI citations are published.",
            },
            { status: result.httpStatus },
          );
        }
        return Response.json(
          { status: result.status, error: result.error },
          { status: result.httpStatus },
        );
      },
      GET: async () =>
        Response.json(
          {
            status: "method_not_allowed",
            error: "POST JSON with assistant, pagePath, note and an empty website field. Instructions: https://www.reviewthengo.com/ai-visitor-log",
          },
          { status: 405, headers: { allow: "POST" } },
        ),
    },
  },
});
