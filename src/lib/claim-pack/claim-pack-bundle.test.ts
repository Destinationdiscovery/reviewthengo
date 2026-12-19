import { describe, expect, it } from "vitest";
import {
  buildPackArchive as bundledBuild,
  checkPackInputs as bundledCheck,
} from "../../../supabase/functions/_shared/claimPackBundle.js";
import { buildPackArchive, checkPackInputs } from "./edge";

const TODAY = "2026-12-18";

// Shape the checkout form stores on the order.
const INPUTS = {
  passenger: { fullName: "Jamie Example", email: "jamie@example.com" },
  additionalPassengers: ["Sam Example"],
  airline: "Example Air",
  flightNumber: "EX123",
  flightDate: "2026-11-01",
  departure: "Toronto Pearson (YYZ)",
  arrival: "Vancouver (YVR)",
  checker: {
    country: "ca",
    issue: "delay",
    delay: "9plus",
    distance: "long",
    size: "large",
    notice: "under7",
    cause: "within",
    ticketPrice: "",
    acceptedRebooking: null,
  },
};

describe("paid order pack archive", () => {
  it("holds the complete pack as PDF and DOCX plus each document", () => {
    const { bytes, fileNames } = buildPackArchive("claim-pack", INPUTS, TODAY);
    expect(fileNames).toContain("00-complete-claim-pack.pdf");
    expect(fileNames).toContain("00-complete-claim-pack.docx");
    expect(fileNames.filter((n) => n.endsWith(".pdf")).length).toBe(
      fileNames.filter((n) => n.endsWith(".docx")).length,
    );
    // Zip local file header signature.
    expect(Array.from(bytes.slice(0, 4))).toEqual([0x50, 0x4b, 0x03, 0x04]);
  });

  it("gives Premium more documents than the Claim Pack", () => {
    const standard = buildPackArchive("claim-pack", INPUTS, TODAY);
    const premium = buildPackArchive("claim-pack-premium", INPUTS, TODAY);
    expect(premium.fileNames.length).toBeGreaterThan(standard.fileNames.length);
  });

  it("refuses checkout when required flight details are missing", () => {
    expect(checkPackInputs("claim-pack", {}, TODAY)).toEqual({
      ok: false,
      reason: "pack_details_invalid",
    });
    expect(
      checkPackInputs("claim-pack", { ...INPUTS, airline: " " }, TODAY),
    ).toEqual({ ok: false, reason: "pack_details_invalid" });
  });

  it("refuses checkout when the checker does not show the flight may be eligible", () => {
    const shortDelay = {
      ...INPUTS,
      checker: { ...INPUTS.checker, delay: "under3" },
    };
    expect(checkPackInputs("claim-pack", shortDelay, TODAY)).toEqual({
      ok: false,
      reason: "pack_not_eligible",
    });
    expect(checkPackInputs("claim-pack", INPUTS, TODAY)).toEqual({ ok: true });
  });

  it("edge function bundle is up to date with the source generator", () => {
    // If this fails, run: bun run build:pack-bundle
    const fromSource = buildPackArchive("claim-pack-premium", INPUTS, TODAY);
    const fromBundle = bundledBuild("claim-pack-premium", INPUTS, TODAY);
    expect(fromBundle.fileNames).toEqual(fromSource.fileNames);
    expect(Buffer.from(fromBundle.bytes).equals(Buffer.from(fromSource.bytes))).toBe(true);
    expect(bundledCheck("claim-pack", {}, TODAY).ok).toBe(false);
  });
});
