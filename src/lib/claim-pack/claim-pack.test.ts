import { describe, expect, it } from "vitest";
import { DEFAULT_INPUT } from "@/lib/checker";
import { generateClaimPack, type ClaimPackInput } from "@/lib/claim-pack";
import { AIRLINE_CLAIM_ROUTES, matchAirlineClaimRoute } from "@/lib/claim-pack/airlines";

const TODAY = "2026-12-18";

function base(over: Partial<ClaimPackInput>): ClaimPackInput {
  return {
    tier: "standard",
    passenger: {
      fullName: "Jamie Example",
      email: "jamie@example.com",
      address: "1 Example Street, Brantford, Ontario",
    },
    airline: "Example Air",
    flightNumber: "EX123",
    flightDate: "2026-11-01",
    departure: "Toronto Pearson (YYZ)",
    arrival: "Vancouver (YVR)",
    bookingReference: "ABC123",
    letterDate: TODAY,
    today: TODAY,
    checker: { ...DEFAULT_INPUT, country: "ca", size: "large", delay: "9plus", cause: "within", notice: "under7" },
    ...over,
  };
}

const REGION_CASES: Array<{
  name: string;
  input: Partial<ClaimPackInput>;
  amount: string;
  deadline: string;
  regulator: string;
}> = [
  {
    name: "Canada APPR",
    input: {},
    amount: "$1,000",
    deadline: "November 1, 2027",
    regulator: "Canadian Transportation Agency (CTA)",
  },
  {
    name: "Europe EU261",
    input: {
      departure: "Frankfurt (FRA)",
      arrival: "Toronto Pearson (YYZ)",
      checker: {
        ...DEFAULT_INPUT,
        country: "eu",
        distance: "long",
        delay: "9plus",
        intraRegion: false,
      },
    },
    amount: "600 euros",
    deadline: "national limit",
    regulator: "national enforcement body (NEB)",
  },
  {
    name: "UK UK261",
    input: {
      departure: "London Heathrow (LHR)",
      arrival: "Toronto Pearson (YYZ)",
      checker: {
        ...DEFAULT_INPUT,
        country: "uk",
        distance: "long",
        delay: "9plus",
      },
    },
    amount: "520 pounds",
    deadline: "November 1, 2032",
    regulator: "Civil Aviation Authority (CAA)",
  },
  {
    name: "USA DOT denied boarding",
    input: {
      departure: "Chicago O'Hare (ORD)",
      arrival: "Toronto Pearson (YYZ)",
      checker: {
        ...DEFAULT_INPUT,
        country: "us",
        issue: "bumped",
        delay: "9plus",
        usTrip: "international",
        deniedDelay: "4plus",
      },
    },
    amount: "400% of your one-way fare, up to $2,150",
    deadline: "pay denied boarding compensation at the airport",
    regulator: "US Department of Transportation (DOT)",
  },
];

const BANNED_PROMISE_WORDING = [
  "you are owed",
  "you will get",
  "you will be paid",
  "guaranteed payment",
  "guaranteed payout",
  "we guarantee",
  "payout is guaranteed",
  "payment is guaranteed",
];

function decode(bytes: Uint8Array): string {
  return new TextDecoder("latin1").decode(bytes);
}

describe("claim pack generator, all regions and tiers", () => {
  for (const regionCase of REGION_CASES) {
    for (const tier of ["standard", "premium"] as const) {
      it(`${regionCase.name}, ${tier}: valid PDF and DOCX files with amount, deadline and regulator`, () => {
        const pack = generateClaimPack(base({ ...regionCase.input, tier }));

        const expectedDocs = tier === "premium" ? 11 : 8;
        expect(pack.documents).toHaveLength(expectedDocs);
        expect(pack.files).toHaveLength(expectedDocs * 2 + 2);
        expect(pack.amountLabel).toContain(regionCase.amount);
        expect(pack.deadlineLabel).toContain(regionCase.deadline);

        const allText = pack.documents.map((doc) => doc.plainText).join("\n");
        expect(allText).toContain(regionCase.amount);
        expect(allText).toContain(regionCase.deadline);
        expect(allText).toContain(regionCase.regulator);
        expect(allText).toContain("Jamie Example");
        expect(allText).toContain("EX123");
        expect(allText).toContain(
          "General information only, not legal advice. The airline decides your claim.",
        );
        expect(allText).toContain("No amount");
        expect(allText).not.toContain("—");
        for (const banned of BANNED_PROMISE_WORDING) {
          expect(allText.toLowerCase()).not.toContain(banned);
        }

        for (const file of pack.files) {
          expect(file.bytes.length).toBeGreaterThan(500);
          if (file.format === "pdf") {
            const text = decode(file.bytes);
            expect(text.startsWith("%PDF-")).toBe(true);
            expect(text).toContain("%%EOF");
            expect(text).toContain("/Type /Catalog");
          } else {
            // DOCX is a zip: local header signature and the main part.
            expect(Array.from(file.bytes.slice(0, 4))).toEqual([
              0x50, 0x4b, 0x03, 0x04,
            ]);
            const text = decode(file.bytes);
            expect(text).toContain("word/document.xml");
            expect(text).toContain("[Content_Types].xml");
            expect(text).toContain("ReviewThenGo");
            if (file.documentId === "complete-pack") {
              expect(text).toContain("Jamie Example");
              expect(text).toContain(regionCase.amount.split(",")[0]);
            }
          }
        }

        // The complete pack PDF carries the amount and deadline as text.
        const completePdf = pack.files.find(
          (file) => file.fileName === "00-complete-claim-pack.pdf",
        );
        expect(completePdf).toBeDefined();
        const pdfText = decode(completePdf!.bytes);
        expect(pdfText).toContain(regionCase.amount.split(",")[0]);
        expect(pdfText).toContain("No amount");
      });
    }
  }

  it("standard tier has the eight core documents and no premium extras", () => {
    const pack = generateClaimPack(base({}));
    expect(pack.documents.map((doc) => doc.id)).toEqual([
      "claim-letter",
      "escalation-letter-1",
      "escalation-letter-2",
      "regulator-complaint",
      "deadline-sheet",
      "evidence-checklist",
      "common-refusal-replies",
      "rule-summary",
    ]);
  });

  it("premium tier adds reply review, regulator follow-up and priority support", () => {
    const pack = generateClaimPack(base({ tier: "premium" }));
    const ids = pack.documents.map((doc) => doc.id);
    expect(ids).toContain("airline-reply-review-templates");
    expect(ids).toContain("regulator-follow-up-letter");
    expect(ids).toContain("priority-support-note");
    const allText = pack.documents.map((doc) => doc.plainText).join("\n");
    expect(allText).toContain("support@reviewthengo.com");
    expect(allText).toContain("not a filing service");
  });

  it("party total uses the checker numeric amount and passenger count", () => {
    const pack = generateClaimPack(
      base({
        additionalPassengers: ["Alex Example", "Sam Example", "Jo Example"],
      }),
    );
    const letter = pack.documents.find((doc) => doc.id === "claim-letter");
    expect(letter?.plainText).toContain("$1,000 (large airline) per passenger");
    expect(letter?.plainText).toContain("a total of CAD 4,000");
  });

  it("USA refund pack carries the ticket price and refund timing", () => {
    const pack = generateClaimPack(
      base({
        checker: {
          ...DEFAULT_INPUT,
          country: "us",
          issue: "cancel",
          acceptedRebooking: false,
          ticketPrice: "412",
        },
      }),
    );
    expect(pack.amountLabel).toBe("a refund of $412");
    const allText = pack.documents.map((doc) => doc.plainText).join("\n");
    expect(allText).toContain("7 business days");
    expect(allText).toContain("20 calendar days");
  });

  it("refuses to generate a pack when the checker says not eligible", () => {
    expect(() =>
      generateClaimPack(
        base({
          checker: {
            ...DEFAULT_INPUT,
            country: "ca",
            size: "large",
            delay: "under3",
          },
        }),
      ),
    ).toThrow(/does not say this flight may be eligible/);
  });

  it("refuses mismatched checker and letter flight dates", () => {
    expect(() =>
      generateClaimPack(
        base({
          checker: {
            ...DEFAULT_INPUT,
            country: "ca",
            size: "large",
            delay: "9plus",
            flightDate: "2026-10-01",
          },
        }),
      ),
    ).toThrow(/must match flightDate/);
  });
});

describe("airline claims directory", () => {
  it("has at least 40 airlines with official https pages", () => {
    expect(AIRLINE_CLAIM_ROUTES.length).toBeGreaterThanOrEqual(40);
    for (const route of AIRLINE_CLAIM_ROUTES) {
      expect(route.url.startsWith("https://")).toBe(true);
      expect(route.url).not.toContain("airhelp");
    }
  });

  it("matches by name, alias, code and flight number prefix", () => {
    expect(matchAirlineClaimRoute("Aeromexico", "AM4")?.name).toBe("Aeromexico");
    expect(matchAirlineClaimRoute("Example Air", "AM4")?.name).toBe("Aeromexico");
    expect(matchAirlineClaimRoute("AC", "AC123")?.name).toBe("Air Canada");
    expect(matchAirlineClaimRoute("easy jet", "U2123")?.name).toBe("easyJet");
    expect(matchAirlineClaimRoute("Example Air", "EX123")).toBeNull();
  });

  it("matched pack tells the buyer where to send it and carries the directory, still 8 documents", () => {
    const pack = generateClaimPack(base({ airline: "Aeromexico", flightNumber: "AM4" }));
    expect(pack.documents).toHaveLength(8);
    const letter = pack.documents.find((doc) => doc.id === "claim-letter");
    expect(letter?.plainText).toContain("Where to send it");
    expect(letter?.plainText).toContain("https://aeromexico.com/en-us/contact-us");
    const sheet = pack.documents.find((doc) => doc.id === "deadline-sheet");
    expect(sheet?.plainText).toContain("Appendix: airline claims directory");
    expect(sheet?.plainText).toContain("Air Canada (AC):");
    expect(sheet?.plainText).toContain("December 20, 2026");
  });

  it("unmatched airline gets generic instructions plus the directory", () => {
    const pack = generateClaimPack(base({}));
    const letter = pack.documents.find((doc) => doc.id === "claim-letter");
    expect(letter?.plainText).toContain("could not match");
    const sheet = pack.documents.find((doc) => doc.id === "deadline-sheet");
    expect(sheet?.plainText).toContain("Appendix: airline claims directory");
  });
});
