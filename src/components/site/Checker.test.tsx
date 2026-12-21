import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Checker from "@/components/site/Checker";

function setSelect(label: string, value: string) {
  const el = screen.getByLabelText(label) as HTMLSelectElement;
  fireEvent.change(el, { target: { value } });
}

function setDate(value: string) {
  const el = screen.getByLabelText("Flight date (required)") as HTMLInputElement;
  fireEvent.change(el, { target: { value } });
}

function pickCountry(label: string) {
  fireEvent.click(screen.getByRole("button", { name: new RegExp(label) }));
  setSelect("What happened to your flight? (required)", "delay");
}

function submit() {
  fireEvent.click(screen.getByRole("button", { name: "Check compensation" }));
}

describe("Checker component", () => {
  it("Canada large airline, 4 to 6 hours late, shows the exact eligible sentence and the free guide link", () => {
    render(<Checker />);
    pickCountry("Canada, APPR");
    setDate("2026-11-01");
    setSelect("How late did you arrive at your final destination? (required)", "4to6");
    setSelect("Airline size in Canada", "large");
    setSelect("What cause category did the airline give?", "within");
    setSelect("How much notice did the airline give you?", "under7");
    submit();
    expect(
      screen.getByText(
        "Based on the information you entered, you may be eligible for $400 (large airline), with a deadline of November 1, 2027 (1 year from your flight date, the airline has 30 days to reply) to submit.",
      ),
    ).toBeTruthy();
    expect(screen.getByText("Read the free guide")).toBeTruthy();
    expect(
      screen.getByText(
        "General information only, not legal advice. The airline decides your claim.",
      ),
    ).toBeTruthy();
  });

  it("Canada under 3 hours late shows the exact not eligible sentence and the free guide link", () => {
    render(<Checker />);
    pickCountry("Canada, APPR");
    setDate("2026-11-01");
    setSelect("How late did you arrive at your final destination? (required)", "under3");
    submit();
    expect(
      screen.getByText(
        "Sorry, it appears you are not eligible based on the information you entered. Reason: Your flight arrived less than 3 hours late.",
      ),
    ).toBeTruthy();
    expect(screen.getByText("Read the free guide")).toBeTruthy();
  });

  it("USA denied boarding shows the exact eligible template, with no invented submit date", () => {
    render(<Checker />);
    pickCountry("USA, US DOT");
    setDate("2026-11-01");
    setSelect("What happened to your flight? (required)", "bumped");
    setSelect("Domestic or international flight?", "domestic");
    setSelect("How late did substitute transport get you there?", "1to2");
    submit();
    expect(
      screen.getByText(
        "Based on the information you entered, you may be eligible for 200% of your one-way fare, up to $1,075, with a deadline of no separate submit deadline, the airline must pay denied boarding compensation at the airport to submit.",
      ),
    ).toBeTruthy();
    expect(screen.getByText("Read the free guide")).toBeTruthy();
  });

  it("USA delay alone shows the not eligible sentence about no fixed delay payment", () => {
    render(<Checker />);
    pickCountry("USA, US DOT");
    setDate("2026-11-01");
    submit();
    expect(
      screen.getByText(
        "Sorry, it appears you are not eligible based on the information you entered. Reason: The USA has no fixed delay payment. You may be eligible for a refund only if the flight was cancelled or significantly changed and you chose not to travel.",
      ),
    ).toBeTruthy();
  });

  it("shows the progress cue, the relabelled size option, and the lookback line", () => {
    render(<Checker />);
    pickCountry("Canada, APPR");
    expect(screen.getByText("Step 1 of 2")).toBeTruthy();
    expect(screen.getByText("Step 2 of 2")).toBeTruthy();
    expect(screen.queryByText("Your result will show here")).toBeNull();
    expect(screen.getByText(/Canada, APPR questions\./)).toBeTruthy();
    expect(screen.queryByText(/Question \d+ of \d+/)).toBeNull();
    expect(screen.getAllByText("Choose how late you arrived").length).toBeGreaterThan(0);
    expect(screen.getByText("Not sure, show both amounts")).toBeTruthy();
    expect(
      screen.getByText(
        "You can check a flight from up to 1 year ago, the APPR claim deadline.",
      ),
    ).toBeTruthy();

  });

  it("Europe result for 2 passengers shows the party total and the CAD approximate", () => {
    render(<Checker />);
    pickCountry("Europe, EU261");
    setDate("2026-11-01");
    setSelect("How late did you arrive at your final destination? (required)", "9plus");
    setSelect("Flight distance (required)", "long");
    setSelect("Were both airports inside the EU?", "no");
    const passengers = screen.getByLabelText(
      "How many passengers are claiming?",
    ) as HTMLInputElement;
    fireEvent.change(passengers, { target: { value: "2" } });
    submit();
    expect(screen.getByText("Per passenger:")).toBeTruthy();
    expect(screen.getByText("For your party of 2:")).toBeTruthy();
    expect(
      screen.getByText(
        "about CAD $932 at the Bank of Canada rate of Dec 10, 2026",
        { exact: false },
      ),
    ).toBeTruthy();
    expect(screen.getByText("Copy result link")).toBeTruthy();
    expect(screen.getByText("Print result")).toBeTruthy();
    expect(
      screen.getAllByText(
        "Nothing you type is sent or saved. It runs in your browser.",
      ),
    ).toBeTruthy();
  });

  it("a shared result link pre-fills the form but never shows a result before Check", () => {
    window.history.pushState(
      {},
      "",
      "/claim-checker?country=eu&issue=delay&date=2026-11-01&delay=9plus&distance=long&passengers=2&intra=no",
    );
    try {
      render(<Checker />);
      // Pre-filled, but no result until Check is pressed.
      expect(screen.queryByText(/you may be eligible for 600 euros/)).toBeNull();
      submit();
      expect(
        screen.getByText(/you may be eligible for 600 euros, with a deadline of November 1, 2028 \(the safest earliest date/),
      ).toBeTruthy();
      expect(screen.getAllByText(/does not mean you should wait/).length).toBeGreaterThan(0);
      expect(screen.getByText("For your party of 2:")).toBeTruthy();
    } finally {
      window.history.pushState({}, "", "/");
    }
  });

  it("asks for country first and shows no flight questions until one is picked", () => {
    render(<Checker />);
    expect(
      screen.getByLabelText("Where did your flight start?"),
    ).toBeTruthy();
    expect(
      screen.getByText(
        "Flights to, from, and within Canada, including connecting flights.",
      ),
    ).toBeTruthy();
    expect(
      screen.getByText(
        "Flights departing from the EU, and flights to the EU on an EU airline.",
      ),
    ).toBeTruthy();
    expect(screen.queryByLabelText("Flight date (required)")).toBeNull();
    expect(
      screen.queryByRole("button", { name: "Check compensation" }),
    ).toBeNull();
  });

  it("dropdown selection shows only that regime's questions, and change country switches regime", () => {
    render(<Checker />);
    setSelect("Where did your flight start?", "ca");
    expect(screen.getByLabelText("Airline size in Canada")).toBeTruthy();
    expect(screen.queryByLabelText("Flight distance (required)")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Change country" }));
    setSelect("Where did your flight start?", "eu");
    expect(screen.getByLabelText("Flight distance (required)")).toBeTruthy();
    expect(screen.queryByLabelText("Airline size in Canada")).toBeNull();
  });

  it("country query parameter preselects the regime for deep links", () => {
    window.history.pushState({}, "", "/claim-checker?country=uk");
    try {
      render(<Checker />);
      expect(screen.getByText(/Checking under/)).toBeTruthy();
      expect(screen.getByLabelText("Flight distance (required)")).toBeTruthy();
      expect(screen.queryByLabelText("Airline size in Canada")).toBeNull();
    } finally {
      window.history.pushState({}, "", "/");
    }
  });

  it("USA cancellation shows refund questions only, no distance, size, or notice", () => {
    render(<Checker />);
    pickCountry("USA, US DOT");
    setSelect("What happened to your flight? (required)", "cancel");
    expect(
      screen.getByLabelText(
        "Did you accept a rebooking, credit, or voucher?",
      ),
    ).toBeTruthy();
    expect(screen.queryByLabelText("Flight distance (required)")).toBeNull();
    expect(screen.queryByLabelText("Airline size in Canada")).toBeNull();
    expect(
      screen.queryByLabelText("How much notice did the airline give you? (required)"),
    ).toBeNull();
  });

  it("result links to the matching video page, no travel insurance", () => {
    render(<Checker />);
    pickCountry("Canada, APPR");
    setSelect("What happened to your flight? (required)", "cancel");
    setDate("2026-11-01");
    expect(screen.queryByLabelText("How late did you arrive at your final destination? (required)")).toBeNull();
    setSelect("What happened after the cancellation? (required)", "4to6");
    setSelect("How much notice did the airline give you? (required)", "under7");
    submit();
    expect(screen.queryByText("Travel insurance help")).toBeNull();
    expect(
      screen.getByText(
        "Watch: my flight was cancelled, what happens now",
      ),
    ).toBeTruthy();
    expect(screen.getAllByRole("button", { name: "Change country" })).toHaveLength(2);
  });

  it("changing any answer clears the result until Check is pressed again", () => {
    render(<Checker />);
    pickCountry("Canada, APPR");
    setDate("2026-11-01");
    setSelect("How late did you arrive at your final destination? (required)", "4to6");
    setSelect("Airline size in Canada", "large");
    setSelect("What cause category did the airline give?", "within");
    setSelect("How much notice did the airline give you?", "under7");
    submit();
    expect(screen.getByText(/you may be eligible for \$400/)).toBeTruthy();
    setSelect("How late did you arrive at your final destination? (required)", "under3");
    expect(screen.queryByText(/you may be eligible for \$400/)).toBeNull();
    submit();
    expect(screen.getByText(/usually no fixed compensation/)).toBeTruthy();
  });

  it("unsure answers give a neutral unclear badge, never green", () => {
    const { container } = render(<Checker />);
    pickCountry("Europe, EU261");
    setDate("2026-11-01");
    setSelect("How late did you arrive at your final destination? (required)", "unsure");
    setSelect("Flight distance (required)", "unsure");
    submit();
    expect(screen.getByText("Need more information")).toBeTruthy();
    const badge = container.querySelector(".board-legend .board-badge");
    expect(badge?.className).toContain("board-badge-under1h");
    expect(badge?.className).not.toContain("board-badge-3h");
  });

  it("board arrival collapses Step 1, preloads distance, leaves notice and rerouting to choose", () => {
    window.history.pushState({}, "", "/claim-checker?country=eu&issue=cancel&date=2026-12-18&from=board&flight=AM4&origin=CDG&destination=MEX&distance=long&intra=no&passengers=1#checker-step-2");
    try {
      render(<Checker />);
      expect(screen.getByText("Step 1 of 2, done")).toBeTruthy();
      expect(screen.queryByRole("heading", { name: "Where did your flight start?" })).toBeNull();
      expect(screen.getByText(/Step 1 is done and the flight details are pre-filled/)).toBeTruthy();
      expect((screen.getByLabelText("What happened to your flight? (required)") as HTMLSelectElement).value).toBe("cancel");
      expect((screen.getByLabelText("Flight date (required)") as HTMLInputElement).value).toBe("2026-12-18");
      expect((screen.getByLabelText("Flight distance (required)") as HTMLSelectElement).value).toBe("long");
      expect(screen.getByText(/Worked out from CDG to MEX/)).toBeTruthy();
      expect((screen.getByLabelText("How many passengers are claiming?") as HTMLInputElement).value).toBe("1");
      expect((screen.getByLabelText("How much notice did the airline give you? (required)") as HTMLSelectElement).value).toBe("");
      // Change country reopens the full Step 1 picker.
      fireEvent.click(screen.getAllByRole("button", { name: "Change country" })[0]!);
      expect(screen.getByRole("heading", { name: "Where did your flight start?" })).toBeTruthy();
    } finally {
      window.history.pushState({}, "", "/");
    }
  });

  it("board link shows the flight identity banner and carries answers plus identity to the Claim Pack", () => {
    window.history.pushState(
      {},
      "",
      "/claim-checker?country=ca&issue=delay&date=2026-12-18&delay=6to9&from=board&flight=AC123&origin=YYZ&destination=YVR",
    );
    try {
      const { container } = render(<Checker />);
      expect(screen.getAllByText(/Your flight from the board/).length).toBeGreaterThan(0);
      expect(screen.getByText("AC123")).toBeTruthy();
      expect(screen.getByText(/YYZ to YVR/)).toBeTruthy();
      expect(screen.queryByText(/you may be eligible/)).toBeNull();
      setSelect("Airline size in Canada", "large");
      setSelect("What cause category did the airline give?", "within");
      setSelect("How much notice did the airline give you?", "under7");
      submit();
      expect(screen.getByText(/you may be eligible for \$700/)).toBeTruthy();
      const pack = container.querySelector('a[href^="/claim-pack?"]');
      expect(pack).toBeTruthy();
      const href = pack?.getAttribute("href") ?? "";
      for (const part of [
        "country=ca", "issue=delay", "date=2026-12-18", "delay=6to9",
        "distance=unsure", "passengers=1", "flight=AC123", "origin=YYZ",
        "destination=YVR", "cause=within", "reroute=unsure", "size=large",
        "notice=under7", "ustrip=unsure", "denieddelay=unsure",
      ]) {
        expect(href).toContain(part);
      }
    } finally {
      window.history.pushState({}, "", "/");
    }
  });

  it("preloaded board arrival fires view, start, step2 and result once, categories only", () => {
    const gtag = vi.fn();
    (window as unknown as { gtag?: unknown }).gtag = gtag;
    window.history.pushState(
      {},
      "",
      "/claim-checker?country=eu&issue=cancel&date=2026-12-18&delay=4to6&distance=long&intra=no&from=board&flight=AM4&origin=CDG&destination=MEX",
    );
    try {
      render(<Checker />);
      setSelect("How much notice did the airline give you? (required)", "under7");
      setSelect("Were you rerouted? (required)", "none");
      submit();
      const events = gtag.mock.calls
        .filter((c) => c[0] === "event")
        .map((c) => [c[1], c[2]]);
      expect(events).toContainEqual([
        "checker_view",
        { entry: "board", country: "eu", prefilled: "yes" },
      ]);
      expect(events.filter(([n]) => n === "checker_start")).toEqual([
        ["checker_start", { country: "eu", entry: "board" }],
      ]);
      expect(events.filter(([n]) => n === "checker_step2")).toEqual([
        ["checker_step2", { country: "eu", entry: "board" }],
      ]);
      expect(events).toContainEqual([
        "checker_result_shown",
        {
          country: "eu",
          issue: "cancel",
          eligible: "yes",
          flag: "cancelled",
          entry: "board",
        },
      ]);
      // No typed details in any event payload.
      expect(JSON.stringify(events)).not.toMatch(/2026-12-18|AM4|CDG|MEX/);
    } finally {
      window.history.pushState({}, "", "/");
      delete (window as unknown as { gtag?: unknown }).gtag;
    }
  });

  it("Europe cancelled long haul asks no arrival time, reroute choice sets full or half pay", () => {
    render(<Checker />);
    pickCountry("Europe, EU261");
    setSelect("What happened to your flight? (required)", "cancel");
    setDate("2026-12-18");
    expect(screen.queryByLabelText("How late did you arrive at your final destination? (required)")).toBeNull();
    setSelect("Flight distance (required)", "long");
    setSelect("Were both airports inside the EU?", "no");
    setSelect("How much notice did the airline give you? (required)", "atAirport");
    setSelect("Were you rerouted? (required)", "none");
    submit();
    expect(screen.getByText(/you may be eligible for 600 euros/)).toBeTruthy();
    setSelect("Were you rerouted? (required)", "half");
    submit();
    expect(screen.getByText(/you may be eligible for 300 euros/)).toBeTruthy();
  });

  it("Canada cancelled refund path asks no arrival time and pays flat minimum", () => {
    render(<Checker />);
    pickCountry("Canada, APPR");
    setSelect("What happened to your flight? (required)", "cancel");
    setDate("2026-11-01");
    expect(screen.queryByLabelText("How late did you arrive at your final destination? (required)")).toBeNull();
    setSelect("What happened after the cancellation? (required)", "refund");
    setSelect("Airline size in Canada", "large");
    setSelect("What cause category did the airline give?", "within");
    setSelect("How much notice did the airline give you? (required)", "under7");
    submit();
    expect(screen.getByText(/you may be eligible for \$400 \(large airline\)/)).toBeTruthy();
  });

  it("flight-number lookup finds a verified archived flight and pre-fills Step 2", async () => {
    const gtag = vi.fn();
    (window as unknown as { gtag?: unknown }).gtag = gtag;
    const fetchMock = vi.fn(async (url: string) => ({
      ok: true,
      json: async () => url.includes("index")
        ? { dates: ["2026-12-18"], airports: [{ iata: "CDG", region: "Europe" }] }
        : { flights: [{ region: "Europe", flight: "AM4", origin: "CDG", destination: "MEX", date: "2026-12-18", status: "cancelled", delayMinutes: null }] },
    }));
    vi.stubGlobal("fetch", fetchMock);
    try {
      render(<Checker />);
      fireEvent.change(screen.getByLabelText("Flight number"), { target: { value: "am 4" } });
      fireEvent.change(screen.getByLabelText("Flight date"), { target: { value: "2026-12-18" } });
      fireEvent.click(screen.getByRole("button", { name: "Find my flight" }));
      await waitFor(() => expect(screen.getByText(/verified cancelled in our records/)).toBeTruthy());
      const lookupEvents = gtag.mock.calls
        .filter((c) => c[0] === "event" && c[1] === "flight_lookup")
        .map((c) => [c[1], c[2]]);
      expect(lookupEvents).toEqual([
        ["flight_lookup", { result: "found", age_bucket: "archive_range" }],
      ]);
      // Broad categories only: no flight, date or route values.
      expect(JSON.stringify(lookupEvents)).not.toMatch(/AM4|2026-12-18|CDG|MEX/i);
      fireEvent.click(screen.getByRole("button", { name: "Use this flight" }));
      expect(screen.getByText(/Step 1 of 2, done/)).toBeTruthy();
      expect(screen.queryByLabelText("How late did you arrive at your final destination? (required)")).toBeNull();
      expect((screen.getByLabelText("Flight distance (required)") as HTMLSelectElement).value).toBe("long");
    } finally {
      vi.unstubAllGlobals();
      delete (window as unknown as { gtag?: unknown }).gtag;
    }
  });

  it("flight-number lookup is honest when a 6-month-old flight is not in records", async () => {
    const gtag = vi.fn();
    (window as unknown as { gtag?: unknown }).gtag = gtag;
    vi.stubGlobal("fetch", vi.fn(async () => ({
      ok: true, json: async () => ({ dates: ["2026-12-18", "2026-12-19"], airports: [] }),
    })));
    try {
      render(<Checker />);
      fireEvent.change(screen.getByLabelText("Flight number"), { target: { value: "AC123" } });
      fireEvent.change(screen.getByLabelText("Flight date"), { target: { value: "2026-06-18" } });
      fireEvent.click(screen.getByRole("button", { name: "Find my flight" }));
      await waitFor(() => expect(screen.getByText(/Not in our records yet/)).toBeTruthy());
      expect(screen.getByText(/archive starts 2026-12-18/)).toBeTruthy();
      expect(screen.getByText(/does not mean it did not happen or cannot qualify/)).toBeTruthy();
      const lookupEvents = gtag.mock.calls
        .filter((c) => c[0] === "event" && c[1] === "flight_lookup")
        .map((c) => [c[1], c[2]]);
      expect(lookupEvents).toEqual([
        ["flight_lookup", { result: "not_found", age_bucket: "before_archive" }],
      ]);
      // Broad categories only: no flight or date values.
      expect(JSON.stringify(lookupEvents)).not.toMatch(/AC123|2026-06-18/);
    } finally {
      vi.unstubAllGlobals();
      delete (window as unknown as { gtag?: unknown }).gtag;
    }
  });
});
