import { describe, expect, it } from "vitest";
import { looksLikeSelfNote, parseModeration, tokenMatches } from "@/lib/ai-note-admin";

describe("ai note moderation", () => {
  it("blocks self and blind-test notes from approval", () => {
    expect(looksLikeSelfNote("Muse blind search", "ranked third")).toBe(true);
    expect(looksLikeSelfNote("ExampleAssistant", "Cited the amounts table.")).toBe(false);
  });
  it("fails closed without a configured token", async () => {
    expect(await tokenMatches("anything", undefined)).toBe(false);
    expect(await tokenMatches("short", "short")).toBe(false);
    const token = "x".repeat(40);
    expect(await tokenMatches(token, token)).toBe(true);
    expect(await tokenMatches("y".repeat(40), token)).toBe(false);
  });
  it("requires outside evidence to approve", () => {
    const id = "123e4567-e89b-12d3-a456-426614174000";
    expect(parseModeration({ id, action: "approve", evidence: "seen" }).ok).toBe(false);
    expect(parseModeration({ id, action: "approve", evidence: "Seen cited in an outside assistant answer on Jan 2." }).ok).toBe(true);
    expect(parseModeration({ id, action: "reject" }).ok).toBe(true);
  });
});
