import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Checker from "@/components/site/Checker";

function setSelect(label: string, value: string) {
  const el = screen.getByLabelText(label) as HTMLSelectElement;
  fireEvent.change(el, { target: { value } });
}

function setDate(value: string) {
  const el = screen.getByLabelText("Flight date") as HTMLInputElement;
  fireEvent.change(el, { target: { value } });
}

function pickCountry(label: string) {
  fireEvent.click(screen.getByRole("button", { name: new RegExp(label) }));
}

function submit() {
  fireEvent.click(screen.getByRole("button", { name: "Check my flight" }));
}

describe("Checker component", () => {
  it("Canada large airline, 4 to 6 hours late, shows the exact eligible sentence and the free guide link", () => {
    render(<Checker />);
    pickCountry("Canada, APPR");
    setDate("2026-11-01");
    setSelect("How late did you arrive at your final destination?", "4to6");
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
    setSelect("How late did you arrive at your final destination?", "under3");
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
    setSelect("What happened to your flight?", "bumped");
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
    expect(screen.getByText(/Step 1 of 2: where did your flight start?/)).toBeTruthy();
    expect(screen.getByText(/Canada, APPR questions. Question 1 of 6/)).toBeTruthy();
    expect(screen.getByText("Not sure, show both amounts")).toBeTruthy();
    expect(
      screen.getByText(
        "You can check a flight from up to 1 year ago, the APPR claim deadline.",
      ),
    ).toBeTruthy();
    expect(
      screen.getByText(
        "After your result, read the free guide for your flight and send your claim yourself.",
      ),
    ).toBeTruthy();
  });

  it("Europe result for 2 passengers shows the party total and the CAD approximate", () => {
    render(<Checker />);
    pickCountry("Europe, EU261");
    setDate("2026-11-01");
    setSelect("How late did you arrive at your final destination?", "9plus");
    setSelect("Flight distance", "long");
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

  it("a shared result link pre-fills the form and runs the check on mount", () => {
    window.history.pushState(
      {},
      "",
      "/claim-checker?country=eu&issue=delay&date=2026-11-01&delay=9plus&distance=long&passengers=2&intra=no",
    );
    try {
      render(<Checker />);
      expect(
        screen.getByText(
          "Based on the information you entered, you may be eligible for 600 euros, with a deadline of the national limit (court limit) in your country, often 2 to 6 years from your flight date; file with the airline now, and note a 9 month request rule applies from October 23, 2027 to submit.",
        ),
      ).toBeTruthy();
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
    expect(screen.queryByLabelText("Flight date")).toBeNull();
    expect(
      screen.queryByRole("button", { name: "Check my flight" }),
    ).toBeNull();
  });

  it("dropdown selection shows only that regime's questions, and change country switches regime", () => {
    render(<Checker />);
    setSelect("Where did your flight start?", "ca");
    expect(screen.getByLabelText("Airline size in Canada")).toBeTruthy();
    expect(screen.queryByLabelText("Flight distance")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Change country" }));
    setSelect("Where did your flight start?", "eu");
    expect(screen.getByLabelText("Flight distance")).toBeTruthy();
    expect(screen.queryByLabelText("Airline size in Canada")).toBeNull();
  });

  it("country query parameter preselects the regime for deep links", () => {
    window.history.pushState({}, "", "/claim-checker?country=uk");
    try {
      render(<Checker />);
      expect(screen.getByText(/Checking under/)).toBeTruthy();
      expect(screen.getByLabelText("Flight distance")).toBeTruthy();
      expect(screen.queryByLabelText("Airline size in Canada")).toBeNull();
    } finally {
      window.history.pushState({}, "", "/");
    }
  });

  it("USA cancellation shows refund questions only, no distance, size, or notice", () => {
    render(<Checker />);
    pickCountry("USA, US DOT");
    setSelect("What happened to your flight?", "cancel");
    expect(
      screen.getByLabelText(
        "Did you accept a rebooking, credit, or voucher?",
      ),
    ).toBeTruthy();
    expect(screen.queryByLabelText("Flight distance")).toBeNull();
    expect(screen.queryByLabelText("Airline size in Canada")).toBeNull();
    expect(
      screen.queryByLabelText("How much notice did the airline give you?"),
    ).toBeNull();
  });

  it("result links to travel insurance help and the matching video page", () => {
    render(<Checker />);
    pickCountry("Canada, APPR");
    setSelect("What happened to your flight?", "cancel");
    setDate("2026-11-01");
    submit();
    expect(screen.getByText("Travel insurance help")).toBeTruthy();
    expect(
      screen.getByText(
        "Watch: my flight was cancelled, what happens now",
      ),
    ).toBeTruthy();
    expect(screen.getAllByRole("button", { name: "Change country" })).toHaveLength(2);
  });
});
