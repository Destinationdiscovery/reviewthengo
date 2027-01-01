import { readFileSync, readdirSync } from "fs";
import { describe, expect, it } from "vitest";
import { pageHead } from "@/lib/seo";

function constValues(kind: string) {
  const values = new Map<string, string>();
  for (const file of readdirSync("src/routes")) {
    if (!file.endsWith(".tsx")) continue;
    const text = readFileSync(`src/routes/${file}`, "utf8");
    const match = text.match(new RegExp(`const ${kind} =\\s*(?:"([^"]*)"|\\n\\s*"([^"]*)")`));
    const value = match?.[1] ?? match?.[2];
    if (value) values.set(file, value);
  }
  return values;
}

describe("seo", () => {
  it("every page has its own title and description", () => {
    for (const kind of ["TITLE", "DESCRIPTION"]) {
      const values = [...constValues(kind).values()];
      expect(values.length).toBeGreaterThan(30);
      expect(new Set(values).size).toBe(values.length);
    }
  });

  it("video data has contentUrl and no embedUrl", () => {
    const head = pageHead({
      title: "t",
      description: "d",
      path: "/my-flight-was-cancelled",
      modified: "2027-01-01",
      video: {
        name: "n",
        description: "d",
        uploadDate: "2026-12-12",
        duration: "PT48S",
        contentPath: "/videos/x.mp4",
        thumbnailPath: "/videos/x.jpg",
      },
    });
    const json = head.scripts?.[0]?.children ?? "";
    expect(json).toContain("contentUrl");
    expect(json).not.toContain("embedUrl");
  });
});
