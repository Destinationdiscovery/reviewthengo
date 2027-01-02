// Pure helpers for moderating AI citation notes. No secrets here.
// Rule (Tommy, Jan 1 2027): only real outside AI citations publish.
// Our own blind-test / self notes must never publish as outside proof.

const SELF_MARKERS = [
  "muse",
  "blind search",
  "blind test",
  "blind-test",
  "self test",
  "self-test",
  "reviewthengo team",
  "brantfordtoprealtor team",
  "site owner",
  "tommy",
  "jude",
];

export function looksLikeSelfNote(assistant: string, note: string): boolean {
  const text = `${assistant} ${note}`.toLowerCase();
  return SELF_MARKERS.some((marker) => text.includes(marker));
}

export async function tokenMatches(provided: string | null, expected: string | undefined): Promise<boolean> {
  // Fail closed: no configured token, or a short one, means disabled.
  if (!provided || !expected || expected.length < 32) return false;
  const enc = new TextEncoder();
  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(provided)),
    crypto.subtle.digest("SHA-256", enc.encode(expected)),
  ]);
  const av = new Uint8Array(a);
  const bv = new Uint8Array(b);
  let diff = 0;
  for (let i = 0; i < av.length; i++) diff |= av[i] ^ bv[i];
  return diff === 0;
}

export function bearerToken(request: Request): string | null {
  const header = request.headers.get("authorization") ?? "";
  return header.startsWith("Bearer ") ? header.slice(7).trim() || null : null;
}

export type ModerationAction =
  | { ok: true; id: string; action: "approve" | "reject"; evidence: string }
  | { ok: false; error: string };

export function parseModeration(input: unknown): ModerationAction {
  const r = (input ?? {}) as Record<string, unknown>;
  const id = typeof r.id === "string" ? r.id.trim() : "";
  const action = r.action;
  const evidence = typeof r.evidence === "string" ? r.evidence.trim() : "";
  if (!/^[0-9a-f-]{36}$/i.test(id)) return { ok: false, error: "id must be the note uuid." };
  if (action !== "approve" && action !== "reject") return { ok: false, error: "action must be approve or reject." };
  // Approving requires Jude's outside-evidence note: where the real
  // outside citation was seen. Self-reported assistant name is not proof.
  if (action === "approve" && evidence.length < 20) {
    return { ok: false, error: "approve requires evidence (20+ chars): where the real outside citation was seen." };
  }
  return { ok: true, id, action, evidence };
}
