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

  it("Europe result for 2 passengers shows native amount only, no CAD conversion", () => {
    render(<Checker />);
    pickCountry("Europe, EU261");
    setDate("2026-11-01");
    setSelect("How late did you arrive at your final destination? (required)", "9plus");
    setSelect("Flight distance (required)", "long");
    setSelect("Were both airports inside the EU?", "no");
    // Passengers are not asked before eligibility.
    expect(screen.queryByLabelText("How many passengers are claiming?")).toBeNull();
    submit();
    const passengers = screen.getByLabelText(
      "How many passengers are claiming?",
    ) as HTMLInputElement;
    fireEvent.change(passengers, { target: { value: "2" } });
    expect(screen.getByText("Per passenger:")).toBeTruthy();
    expect(screen.getByText("For your party of 2:")).toBeTruthy();
    expect(screen.queryByText(/about CAD|Bank of Canada/)).toBeNull();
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
      screen.getByRole("heading", { name: "Flight compensation checker" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("group", { name: "Which rule covers your flight?" }),
    ).toBeTruthy();
    expect(screen.getByText(/Flew into Europe on a/)).toBeTruthy();
    expect(screen.queryByLabelText("Where did your flight start?")).toBeNull();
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

  it("card selection shows only that regime's questions, and tapping another card switches regime", () => {
    render(<Checker />);
    fireEvent.click(screen.getByRole("button", { name: /Canada, APPR/ }));
    expect(screen.getByLabelText("Airline size in Canada")).toBeTruthy();
    expect(screen.queryByLabelText("Flight distance (required)")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /Europe, EU261/ }));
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
    expect(screen.getAllByRole("button", { name: "Change country" })).toHaveLength(1);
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
      expect(screen.queryByRole("heading", { name: "Flight compensation checker" })).toBeNull();
      expect(screen.getByText(/Step 1 is done and the flight details are pre-filled/)).toBeTruthy();
      expect((screen.getByLabelText("What happened to your flight? (required)") as HTMLSelectElement).value).toBe("cancel");
      expect((screen.getByLabelText("Flight date (required)") as HTMLInputElement).value).toBe("2026-12-18");
      expect((screen.getByLabelText("Flight distance (required)") as HTMLSelectElement).value).toBe("long");
      expect(screen.getByText(/Worked out from CDG to MEX/)).toBeTruthy();
      expect(screen.queryByLabelText("How many passengers are claiming?")).toBeNull();
      expect((screen.getByLabelText("How much notice did the airline give you? (required)") as HTMLSelectElement).value).toBe("");
      // Change country reopens the full Step 1 picker.
      fireEvent.click(screen.getAllByRole("button", { name: "Change country" })[0]!);
      expect(screen.getByRole("heading", { name: "Flight compensation checker" })).toBeTruthy();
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
      expect(screen.getAllByText(/Flight being checked/).length).toBeGreaterThan(0);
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
      setSelect("Were you put on another flight? (required)", "none");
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
        "checker_result",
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
    setSelect("Were you put on another flight? (required)", "none");
    submit();
    expect(screen.getByText(/you may be eligible for 600 euros/)).toBeTruthy();
    setSelect("Were you put on another flight? (required)", "half");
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
      fireEvent.click(screen.getByRole("button", { name: "Search our records" }));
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

  it("pre-archive flight gets a final message and Continue carries date and flight, with no search", async () => {
    const gtag = vi.fn();
    (window as unknown as { gtag?: unknown }).gtag = gtag;
    const fetchMock = vi.fn(async () => ({
      ok: true, json: async () => ({ dates: ["2026-12-18", "2026-12-19"], airports: [] }),
    }));
    vi.stubGlobal("fetch", fetchMock);
    try {
      render(<Checker />);
      fireEvent.change(screen.getByLabelText("Flight number"), { target: { value: "AC123" } });
      fireEvent.change(screen.getByLabelText("Flight date"), { target: { value: "2026-06-18" } });
      fireEvent.click(screen.getByRole("button", { name: "Search our records" }));
      await waitFor(() => expect(screen.getByText(/That flight is not in our records/)).toBeTruthy());
      expect(screen.getByText(/final answer from our records/)).toBeTruthy();
      expect(screen.getByText(/does not mean the flight did not happen or cannot qualify/)).toBeTruthy();
      expect(fetchMock).not.toHaveBeenCalled();
      fireEvent.click(screen.getByRole("button", { name: "Continue to the checker" }));
      expect(screen.getByText(/Flight being checked/)).toBeTruthy();
      expect(screen.getByText("AC123")).toBeTruthy();
      pickCountry("Canada, APPR");
      expect((screen.getByLabelText("Flight date (required)") as HTMLInputElement).value).toBe("2026-06-18");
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

  it("Canada notice labels put exactly 14 days in the paying band, Europe labels do not", () => {
    render(<Checker />);
    pickCountry("Canada, APPR");
    expect(screen.getByText("7 to 14 days (exactly 14 counts here)")).toBeTruthy();
    expect(screen.getByText("More than 14 days")).toBeTruthy();
    expect(screen.getByText(/exactly 14 days still counts/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Europe, EU261/ }));
    setSelect("What happened to your flight? (required)", "cancel");
    expect(screen.getByText("7 days to under 14 days")).toBeTruthy();
    expect(screen.getByText("14 days or more")).toBeTruthy();
    expect(screen.getByText(/Told at the airport counts as under 7 days/)).toBeTruthy();
  });

  it("USA selection warns up front that a delay alone has no fixed payment", () => {
    render(<Checker />);
    pickCountry("USA, US DOT");
    expect(screen.getByText(/a delay alone has no fixed payment/)).toBeTruthy();
  });

  it("not sure distance shows a conditional range and recovery focuses the missing field", async () => {
    render(<Checker />);
    pickCountry("Europe, EU261");
    setDate("2026-11-01");
    setSelect("How late did you arrive at your final destination? (required)", "9plus");
    setSelect("Flight distance (required)", "unsure");
    submit();
    expect(screen.getByText("Need more information")).toBeTruthy();
    expect(screen.getByText(/250 to 600 euros, depending on flight distance/)).toBeTruthy();
    expect(screen.getByText("This answer is needed to finish the check.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Answer the missing question" }));
    await waitFor(() => expect(document.activeElement?.id).toBe("ck-distance"));
  });

  it("eligible result puts the free guide first, pack link quieter with privacy note, no waitlist", () => {
    const { container } = render(<Checker />);
    pickCountry("Canada, APPR");
    setDate("2026-11-01");
    setSelect("How late did you arrive at your final destination? (required)", "4to6");
    setSelect("Airline size in Canada", "large");
    setSelect("What cause category did the airline give?", "within");
    setSelect("How much notice did the airline give you?", "under7");
    submit();
    const guide = screen.getByText("Read the free guide");
    expect(guide.className).toContain("solid");
    const pack = container.querySelector('a[href^="/claim-pack?"]');
    expect(pack).toBeTruthy();
    expect(pack?.className ?? "").not.toContain("solid");
    expect(screen.getByText(/carries your checker answers and/)).toBeTruthy();
    expect(screen.queryByText(/waitlist/i)).toBeNull();
    // Utilities sit below the guide and pack actions in the card.
    const text = container.textContent ?? "";
    expect(text.indexOf("Read the free guide")).toBeLessThan(text.indexOf("Copy result link"));
  });
});

describe("Checker funnel tracking order and once rules", () => {
  function stubEvents() {
    const gtag = vi.fn();
    (window as unknown as { gtag?: unknown }).gtag = gtag;
    return () =>
      gtag.mock.calls.filter((c) => c[0] === "event").map((c) => [c[1], c[2]] as const);
  }
  function cleanup() {
    window.history.pushState({}, "", "/");
    delete (window as unknown as { gtag?: unknown }).gtag;
  }
  const funnelNames = (ev: readonly (readonly [unknown, unknown])[]) =>
    ev.map(([n]) => n).filter((n) => String(n).startsWith("checker_"));

  it("direct arrival fires view only until country pick, then start and step2 once", () => {
    const get = stubEvents();
    try {
      render(<Checker />);
      expect(funnelNames(get())).toEqual(["checker_view"]);
      expect(get()[0]).toEqual([
        "checker_view",
        { entry: "direct", country: "none", prefilled: "no" },
      ]);
      fireEvent.click(screen.getByRole("button", { name: /Canada, APPR/ }));
      setSelect("What happened to your flight? (required)", "delay");
      fireEvent.click(screen.getByRole("button", { name: /Europe, EU261/ }));
      expect(funnelNames(get())).toEqual([
        "checker_view",
        "checker_start",
        "checker_step2",
      ]);
    } finally {
      cleanup();
    }
  });

  it("preloaded country arrival fires view, start, step2 in order before any interaction", () => {
    const get = stubEvents();
    window.history.pushState({}, "", "/claim-checker?country=eu");
    try {
      render(<Checker />);
      expect(get()).toEqual([
        ["checker_view", { entry: "preloaded_country", country: "eu", prefilled: "yes" }],
        ["checker_start", { country: "eu", entry: "preloaded_country" }],
        ["checker_step2", { country: "eu", entry: "preloaded_country" }],
      ]);
    } finally {
      cleanup();
    }
  });

  it("board arrival fires view, start, step2 in order before any interaction", () => {
    const get = stubEvents();
    window.history.pushState(
      {},
      "",
      "/claim-checker?country=ca&issue=cancel&from=board&flight=AC123&origin=YYZ&destination=YVR",
    );
    try {
      render(<Checker />);
      expect(funnelNames(get())).toEqual([
        "checker_view",
        "checker_start",
        "checker_step2",
      ]);
      expect(JSON.stringify(get())).not.toMatch(/AC123|YYZ|YVR/);
    } finally {
      cleanup();
    }
  });

  it("shared result link arrival fires view, start, step2 in order, no typed values sent", () => {
    const get = stubEvents();
    window.history.pushState(
      {},
      "",
      "/claim-checker?country=uk&issue=delay&date=2026-11-10&delay=6to9&distance=long&passengers=3&price=450",
    );
    try {
      render(<Checker />);
      expect(funnelNames(get())).toEqual([
        "checker_view",
        "checker_start",
        "checker_step2",
      ]);
      expect(JSON.stringify(get())).not.toMatch(/2026-11-10|450|passengers/);
    } finally {
      cleanup();
    }
  });

  it("validation error submit fires missing view, start, step2 before the error", () => {
    const get = stubEvents();
    // Checker below the fold: view has not fired when Check is pressed.
    const RealIO = window.IntersectionObserver;
    window.IntersectionObserver = class {
      observe() {}
      disconnect() {}
      unobserve() {}
    } as unknown as typeof IntersectionObserver;
    window.history.pushState({}, "", "/claim-checker?country=eu");
    try {
      render(<Checker />);
      expect(funnelNames(get())).toEqual([]);
      submit();
      expect(funnelNames(get())).toEqual([
        "checker_view",
        "checker_start",
        "checker_step2",
        "checker_validation_error",
      ]);
    } finally {
      window.IntersectionObserver = RealIO;
      cleanup();
    }
  });

  it("one check sends one start and one result; result re-fires only after answers change", () => {
    const get = stubEvents();
    try {
      render(<Checker />);
      pickCountry("Canada, APPR");
      setDate("2026-11-01");
      setSelect("How late did you arrive at your final destination? (required)", "4to6");
      submit();
      submit();
      const results = () => get().filter(([n]) => n === "checker_result").length;
      expect(results()).toBe(1);
      expect(funnelNames(get()).filter((n) => n === "checker_start")).toHaveLength(1);
      setSelect("How late did you arrive at your final destination? (required)", "6to9");
      submit();
      expect(results()).toBe(2);
      expect(funnelNames(get()).filter((n) => n === "checker_start")).toHaveLength(1);
      expect(funnelNames(get()).filter((n) => n === "checker_step2")).toHaveLength(1);
      expect(JSON.stringify(get())).not.toMatch(/2026-11-01/);
    } finally {
      cleanup();
    }
  });
});
