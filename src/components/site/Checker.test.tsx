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

function submit() {
  fireEvent.click(screen.getByRole("button", { name: "Check my flight" }));
}

describe("Checker component", () => {
  it("Canada large airline, 3 to 6 hours late, shows the exact eligible sentence and the free guide link", () => {
    render(<Checker />);
    setDate("2026-11-01");
    setSelect("How late did you arrive at your final destination?", "3to6");
    setSelect("Airline size in Canada", "large");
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
    fireEvent.click(screen.getByRole("tab", { name: "USA, US DOT" }));
    setDate("2026-11-01");
    setSelect("What happened to your flight?", "bumped");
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
    fireEvent.click(screen.getByRole("tab", { name: "USA, US DOT" }));
    setDate("2026-11-01");
    submit();
    expect(
      screen.getByText(
        "Sorry, it appears you are not eligible based on the information you entered. Reason: The USA has no fixed delay payment. You may be eligible for a refund only if the flight was cancelled or significantly changed and you chose not to travel.",
      ),
    ).toBeTruthy();
  });
});
