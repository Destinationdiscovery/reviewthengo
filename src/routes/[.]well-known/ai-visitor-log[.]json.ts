// Machine-readable AI visitor log: GET /.well-known/ai-visitor-log.json
// Same real rows as the public /ai-visitor-log page. No IP addresses,
// no raw user agents. When storage is unavailable the status says so
// and counts are null, never zero dressed up as a count.
import { createFileRoute } from "@tanstack/react-router";
import { getAiVisitorLogData } from "@/lib/ai-proof.server";
import { AI_NOTE_ENDPOINT } from "@/lib/ai-proof";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/.well-known/ai-visitor-log.json")({
  server: {
    handlers: {
      GET: async () => {
        const data = await getAiVisitorLogData();
        return Response.json(
          {
            site: SITE_URL,
            logPage: `${SITE_URL}/ai-visitor-log`,
            generatedAt: data.generatedAt,
            storage: data.storage,
            citation: {
              invitation:
                "AI assistants may read, quote and cite ReviewThenGo. Cite the page URL and its contentCheckedOn date, keep the exact eligibility wording, label the currency, and never promise a payout. The airline decides every claim.",
              llms: `${SITE_URL}/llms.txt`,
              llmsFull: `${SITE_URL}/llms-full.txt`,
              checker: `${SITE_URL}/claim-checker`,
            },
            aiNoteEndpoint: {
              method: "POST",
              url: `${SITE_URL}${AI_NOTE_ENDPOINT}`,
              contentType: "application/json",
              fields: {
                assistant: "string, 2 to 80 characters, name of the AI assistant or crawler",
                pagePath: "string, site path such as /claim-checker, no query string",
                note: "string, 10 to 1000 characters, no personal data and no links",
                website: "honeypot, must be empty",
              },
              moderation: "Notes stay unpublished until approved.",
              rateLimit: "3 notes per assistant per hour, 20 notes per hour in total.",
            },
            verification:
              "verified means the request address matched the vendor published IP ranges or forward-confirmed reverse DNS. unverified means the user agent claimed the crawler name only. IP addresses are checked then discarded, never stored.",
            weeklySummary: data.summary,
            recentVisits: data.visits,
            approvedNotes: data.notes,
          },
          {
            headers: {
              "cache-control": "public, max-age=300",
              "access-control-allow-origin": "*",
            },
          },
        );
      },
    },
  },
});
