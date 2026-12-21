import { describe, expect, it } from "vitest";
import { checkFlight, DEFAULT_INPUT, type CheckerInput } from "@/lib/checker";

const TODAY = "2026-12-09";

function input(over: Partial<CheckerInput>): CheckerInput {
  return { ...DEFAULT_INPUT, flightDate: "2026-11-01", cause: "within", notice: "under7", intraRegion: false, reroute: "none", usTrip: "domestic", deniedDelay: "4plus", ...over };
}

describe("checker, exact result wording", () => {
  it("Canada large airline, 3 to 6 hours late, is eligible for $400 with a 1 year deadline", () => {
    const r = checkFlight(
      input({ country: "ca", size: "large", delay: "3to6" }),
      TODAY,
    );
    expect(r.eligible).toBe(true);
    expect(r.sentence).toBe(
      "Based on the information you entered, you may be eligible for $400 (large airline), with a deadline of November 1, 2027 (1 year from your flight date, the airline has 30 days to reply) to submit.",
    );
    expect(r.sentence).not.toContain("owed");
    expect(r.sentence).not.toContain("will get");
  });

  it("Canada small airline, 9 hours or more late, is eligible for $500", () => {
    const r = checkFlight(
      input({ country: "ca", size: "small", delay: "9plus" }),
      TODAY,
    );
    expect(r.eligible).toBe(true);
    expect(r.sentence).toContain("$500 (small airline)");
  });

  it("Canada denied boarding, 6 to 9 hours late, is eligible for $1,800", () => {
    const r = checkFlight(
      input({ country: "ca", issue: "bumped", delay: "6to9" }),
      TODAY,
    );
    expect(r.eligible).toBe(true);
    expect(r.sentence).toContain("$1,800");
  });

  it("Canada under 3 hours late is not eligible, with a reason", () => {
    const r = checkFlight(input({ country: "ca", delay: "under3" }), TODAY);
    expect(r.eligible).toBe(false);
    expect(r.sentence).toBe(
      "Sorry, it appears you are not eligible based on the information you entered. Reason: Your flight arrived less than 3 hours late.",
    );
  });

  it("Canada missed deadline is not eligible, with the passed date as the reason", () => {
    const r = checkFlight(
      input({ country: "ca", flightDate: "2025-06-01", delay: "9plus" }),
      TODAY,
    );
    expect(r.eligible).toBe(false);
    expect(r.sentence).toContain(
      "The 1 year deadline to claim passed on June 1, 2026.",
    );
  });

  it("Europe long haul, 9 hours or more late, is eligible for 600 euros, with no invented date", () => {
    const r = checkFlight(
      input({ country: "eu", distance: "long", delay: "9plus" }),
      TODAY,
    );
    expect(r.eligible).toBe(true);
    expect(r.sentence).toContain("600 euros");
    expect(r.sentence).toContain("national limit");
    // Safest earliest date: flight date plus 2 years.
    expect(r.sentence).toContain("November 1, 2028");
    expect(r.deadline).toContain("safest earliest date");
    expect(r.deadline).toContain("October 23, 2027");
    expect(r.deadline).toContain("does not mean you should wait");
    expect(r.deadline).toContain("does not extend");
  });

  it("Europe under 3 hours late is not eligible", () => {
    const r = checkFlight(input({ country: "eu", delay: "under3" }), TODAY);
    expect(r.eligible).toBe(false);
    expect(r.sentence).toContain("Your flight arrived less than 3 hours late.");
  });

  it("UK medium distance is eligible for 350 pounds with a 6 year deadline", () => {
    const r = checkFlight(
      input({ country: "uk", distance: "medium", delay: "6to9" }),
      TODAY,
    );
    expect(r.eligible).toBe(true);
    expect(r.sentence).toContain("350 pounds");
    expect(r.sentence).toContain("November 1, 2032");
  });

  it("UK cancellation with 14 days or more notice is not eligible", () => {
    const r = checkFlight(
      input({ country: "uk", issue: "cancel", notice: "over14" }),
      TODAY,
    );
    expect(r.eligible).toBe(false);
    expect(r.sentence).toContain(
      "You were told 14 days or more before the cancellation.",
    );
  });

  it("USA delay alone is not eligible, there is no fixed delay payment", () => {
    const r = checkFlight(
      input({ country: "us", issue: "delay", delay: "9plus" }),
      TODAY,
    );
    expect(r.eligible).toBe(false);
    expect(r.sentence).toContain("The USA has no fixed delay payment.");
  });

  it("USA cancellation with no rebooking accepted is eligible for a refund of the ticket price", () => {
    const r = checkFlight(
      input({
        country: "us",
        issue: "cancel",
        acceptedRebooking: false,
        ticketPrice: "412",
      }),
      TODAY,
    );
    expect(r.eligible).toBe(true);
    expect(r.sentence).toContain("a refund of $412");
    expect(r.sentence).toContain("no claim deadline");
  });

  it("USA cancellation with a rebooking accepted is not eligible", () => {
    const r = checkFlight(
      input({ country: "us", issue: "cancel", acceptedRebooking: true }),
      TODAY,
    );
    expect(r.eligible).toBe(false);
    expect(r.sentence).toContain(
      "You accepted the rebooking, credit, or voucher.",
    );
  });

  it("USA denied boarding uses the exact eligible template, with no invented submit date", () => {
    const r = checkFlight(
      input({ country: "us", issue: "bumped", delay: "9plus" }),
      TODAY,
    );
    expect(r.eligible).toBe(true);
    expect(r.sentence).toContain(
      "Based on the information you entered, you may be eligible for",
    );
    expect(r.sentence).toContain("400% of your one-way fare, up to $2,150");
    expect(r.sentence).toContain("no separate submit deadline");
  });

  it("missing flight date asks for more information instead of guessing a deadline", () => {
    const r = checkFlight(input({ flightDate: "" }), TODAY);
    expect(r.eligible).toBe("unclear");
    expect(r.sentence).toContain("We cannot tell yet");
  });
});

describe("checker, numeric amount for party totals", () => {
  it("Canada large airline carries a numeric CAD amount", () => {
    const r = checkFlight(
      input({ country: "ca", size: "large", delay: "3to6" }),
      TODAY,
    );
    expect(r.amountValue).toBe(400);
    expect(r.amountCurrency).toBe("CAD");
  });

  it("Canada unsure size carries no single numeric amount", () => {
    const r = checkFlight(input({ country: "ca", size: "unsure", delay: "4to6" }), TODAY);
    expect(r.amountValue).toBeNull();
    expect(r.amountCurrency).toBeNull();
  });

  it("Canada denied boarding carries a numeric CAD amount", () => {
    const r = checkFlight(
      input({ country: "ca", issue: "bumped", delay: "6to9" }),
      TODAY,
    );
    expect(r.amountValue).toBe(1800);
    expect(r.amountCurrency).toBe("CAD");
  });

  it("Europe long haul half pay carries 300 euros", () => {
    const r = checkFlight(
      input({ country: "eu", distance: "long", delay: "3to6" }),
      TODAY,
    );
    expect(r.amountValue).toBe(300);
    expect(r.amountCurrency).toBe("EUR");
  });

  it("Europe long haul, 3 to 4 hours late, may be eligible for half pay", () => {
    const r = checkFlight(
      input({ country: "eu", distance: "long", delay: "3to4" }),
      TODAY,
    );
    expect(r.amountValue).toBe(300);
    expect(r.amountCurrency).toBe("EUR");
  });

  it("Europe long haul, 4 to 6 hours late, may be eligible for the full amount", () => {
    const r = checkFlight(
      input({ country: "eu", distance: "long", delay: "4to6" }),
      TODAY,
    );
    expect(r.amountValue).toBe(600);
    expect(r.amountCurrency).toBe("EUR");
    expect(r.sentence).toContain("you may be eligible for 600 euros");
  });

  it("UK long haul, 4 to 6 hours late, may be eligible for the full amount", () => {
    const r = checkFlight(
      input({ country: "uk", distance: "long", delay: "4to6" }),
      TODAY,
    );
    expect(r.amountValue).toBe(520);
    expect(r.amountCurrency).toBe("GBP");
  });

  it("UK medium distance carries 350 pounds", () => {
    const r = checkFlight(
      input({ country: "uk", distance: "medium", delay: "6to9" }),
      TODAY,
    );
    expect(r.amountValue).toBe(350);
    expect(r.amountCurrency).toBe("GBP");
  });

  it("USA denied boarding percentage carries no numeric amount", () => {
    const r = checkFlight(
      input({ country: "us", issue: "bumped", delay: "9plus" }),
      TODAY,
    );
    expect(r.amountValue).toBeNull();
    expect(r.amountCurrency).toBeNull();
  });

  it("USA refund carries no numeric amount", () => {
    const r = checkFlight(
      input({
        country: "us",
        issue: "cancel",
        acceptedRebooking: false,
        ticketPrice: "412",
      }),
      TODAY,
    );
    expect(r.amountValue).toBeNull();
    expect(r.amountCurrency).toBeNull();
  });

  it("not eligible results carry no numeric amount", () => {
    const r = checkFlight(input({ country: "ca", delay: "under3" }), TODAY);
    expect(r.amountValue).toBeNull();
    expect(r.amountCurrency).toBeNull();
  });

  it("default passenger count is 1", () => {
    expect(DEFAULT_INPUT.passengers).toBe(1);
  });
});

describe("checker, Dec 19 2026 accuracy fixes", () => {
  it("US domestic bumped 1to2 pays 200, 2to4 pays 400, under1 none", () => {
    expect(checkFlight(input({country:"us",issue:"bumped",usTrip:"domestic",deniedDelay:"1to2"}),TODAY).sentence).toContain("200%");
    expect(checkFlight(input({country:"us",issue:"bumped",usTrip:"domestic",deniedDelay:"2to4"}),TODAY).sentence).toContain("400%");
    expect(checkFlight(input({country:"us",issue:"bumped",usTrip:"domestic",deniedDelay:"under1"}),TODAY).eligible).toBe(false);
  });
  it("US international bumped 2to4 pays 200, 4plus pays 400", () => {
    expect(checkFlight(input({country:"us",issue:"bumped",usTrip:"international",deniedDelay:"2to4"}),TODAY).sentence).toContain("200%");
    expect(checkFlight(input({country:"us",issue:"bumped",usTrip:"international",deniedDelay:"4plus"}),TODAY).sentence).toContain("400%");
  });
  it("EU intra long pays 400 not 600, UK long pays 520 distance only", () => {
    expect(checkFlight(input({country:"eu",distance:"long",delay:"9plus",intraRegion:true}),TODAY).amountValue).toBe(400);
    expect(checkFlight(input({country:"uk",distance:"long",delay:"9plus",intraRegion:true}),TODAY).amountValue).toBe(520);
  });
  it("EU and UK reroute exception removes cancellation compensation, unsure is unclear", () => {
    expect(checkFlight(input({country:"eu",issue:"cancel",notice:"7to14",reroute:"exception",distance:"medium"}),TODAY).eligible).toBe(false);
    expect(checkFlight(input({country:"uk",issue:"cancel",notice:"under7",reroute:"exception",distance:"medium"}),TODAY).eligible).toBe(false);
    expect(checkFlight(input({country:"eu",issue:"cancel",notice:"under7",reroute:"unsure",distance:"medium"}),TODAY).eligible).toBe("unclear");
  });
  it("Canada weather and safety no compensation, unsure unclear, refund flat 400", () => {
    expect(checkFlight(input({country:"ca",cause:"outside",delay:"9plus"}),TODAY).eligible).toBe(false);
    expect(checkFlight(input({country:"ca",cause:"safety",delay:"9plus"}),TODAY).eligible).toBe(false);
    expect(checkFlight(input({country:"ca",cause:"unsure",delay:"9plus"}),TODAY).eligible).toBe("unclear");
    const r=checkFlight(input({country:"ca",cause:"within",size:"large",delay:"9plus",acceptedRebooking:false}),TODAY);
    expect(r.amountValue).toBe(400);
  });
  it("UK deadline wording is court limit not filing deadline", () => {
    expect(checkFlight(input({country:"uk",distance:"medium",delay:"6to9"}),TODAY).deadline).toContain("court limit");
  });
});

describe("checker, no generic defaults", () => {
  it("defaults delay and distance to unsure, never a guessed band", () => {
    expect(DEFAULT_INPUT.delay).toBe("unsure");
    expect(DEFAULT_INPUT.distance).toBe("unsure");
  });
  it("Canada unsure delay is unclear, distance unsure does not matter", () => {
    expect(checkFlight(input({ country: "ca", delay: "unsure" }), TODAY).eligible).toBe("unclear");
    expect(checkFlight(input({ country: "ca", delay: "4to6", distance: "unsure", size: "large" }), TODAY).eligible).toBe(true);
  });
  it("EU and UK unsure distance or delay is unclear", () => {
    expect(checkFlight(input({ country: "eu", delay: "9plus", distance: "unsure" }), TODAY).eligible).toBe("unclear");
    expect(checkFlight(input({ country: "eu", delay: "unsure", distance: "medium" }), TODAY).eligible).toBe("unclear");
    expect(checkFlight(input({ country: "uk", delay: "9plus", distance: "unsure" }), TODAY).eligible).toBe("unclear");
    expect(checkFlight(input({ country: "uk", delay: "unsure", distance: "short" }), TODAY).eligible).toBe("unclear");
  });
  it("EU cancel with a known short distance does not need the delay band", () => {
    expect(checkFlight(input({ country: "eu", issue: "cancel", delay: "unsure", distance: "short" }), TODAY).eligible).toBe(true);
  });
  it("USA unsure delay and distance do not block the refund answer", () => {
    const r = checkFlight(input({ country: "us", issue: "cancel", delay: "unsure", distance: "unsure", acceptedRebooking: false, ticketPrice: "412" }), TODAY);
    expect(r.eligible).toBe(true);
  });
  it("EU safest date already passed says file immediately, still not a wait", () => {
    const r = checkFlight(input({ country: "eu", flightDate: "2023-01-15", delay: "9plus", distance: "medium" }), TODAY);
    expect(r.eligible).toBe(true);
    expect(r.deadline).toContain("January 15, 2025");
    expect(r.deadline).toContain("file with the airline immediately");
    expect(r.deadline).toContain("does not extend");
  });
});

describe("checker, Dec 20 2026 flow fixes", () => {
  it("Canada exactly 14 days notice still counts, more than 14 does not", () => {
    // Exactly 14 is the "7to14" band for Canada; the form label says so.
    const exact = checkFlight(input({ country: "ca", issue: "cancel", notice: "7to14", delay: "4to6", size: "large" }), TODAY);
    expect(exact.eligible).toBe(true);
    expect(exact.amountValue).toBe(400);
    const over = checkFlight(input({ country: "ca", issue: "cancel", notice: "over14", delay: "4to6", size: "large" }), TODAY);
    expect(over.eligible).toBe(false);
    expect(over.sentence).toContain("more than 14 days");
  });
  it("Europe and UK exactly 14 days is 14 days or more, under 14 can pay", () => {
    expect(checkFlight(input({ country: "eu", issue: "cancel", notice: "7to14", distance: "medium" }), TODAY).eligible).toBe(true);
    expect(checkFlight(input({ country: "eu", issue: "cancel", notice: "over14", distance: "medium" }), TODAY).eligible).toBe(false);
    expect(checkFlight(input({ country: "uk", issue: "cancel", notice: "7to14", distance: "medium" }), TODAY).eligible).toBe(true);
    expect(checkFlight(input({ country: "uk", issue: "cancel", notice: "over14", distance: "medium" }), TODAY).eligible).toBe(false);
  });
  it("not sure answers give a conditional amount and name the missing field", () => {
    const cause = checkFlight(input({ country: "ca", cause: "unsure", delay: "4to6", size: "large" }), TODAY);
    expect(cause.eligible).toBe("unclear");
    expect(cause.missingField).toBe("cause");
    expect(cause.conditionalAmount).toContain("$400");
    const notice = checkFlight(input({ country: "ca", notice: "unsure", delay: "4to6", size: "large" }), TODAY);
    expect(notice.missingField).toBe("notice");
    expect(notice.conditionalAmount).toContain("$400");
    const delay = checkFlight(input({ country: "ca", delay: "unsure", size: "large" }), TODAY);
    expect(delay.missingField).toBe("delay");
    expect(delay.conditionalAmount).toContain("$400 to $1,000");
    const distance = checkFlight(input({ country: "eu", delay: "9plus", distance: "unsure" }), TODAY);
    expect(distance.missingField).toBe("distance");
    expect(distance.conditionalAmount).toContain("250 to 600 euros");
    const reroute = checkFlight(input({ country: "eu", issue: "cancel", notice: "under7", reroute: "unsure", distance: "medium" }), TODAY);
    expect(reroute.missingField).toBe("reroute");
    expect(reroute.conditionalAmount).toContain("400 euros");
    const ukDistance = checkFlight(input({ country: "uk", delay: "9plus", distance: "unsure" }), TODAY);
    expect(ukDistance.conditionalAmount).toContain("220 to 520 pounds");
  });
  it("no conditional amount when another answer already rules compensation out", () => {
    const r = checkFlight(input({ country: "ca", cause: "unsure", notice: "over14", delay: "4to6", size: "large" }), TODAY);
    expect(r.eligible).toBe("unclear");
    expect(r.conditionalAmount).toBeNull();
  });
});
