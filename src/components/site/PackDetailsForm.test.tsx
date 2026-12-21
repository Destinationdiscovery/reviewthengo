import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import PackDetailsForm from "./PackDetailsForm";

describe("Pack details form trust copy", () => {
  it("states the honest 6+3 count and collapsed optional fields", () => {
    render(<PackDetailsForm onChange={() => {}} />);
    expect(
      screen.getByText(/6 letter fields, plus 3 eligibility answers/),
    ).toBeTruthy();
    expect(
      screen.getByText(/Optional letter details \(9 fields, skip any\)/),
    ).toBeTruthy();
    expect(screen.getByText(/travelled in this page/)).toBeTruthy();
  });

  it("warns USA delay alone has no fixed payment before checkout", () => {
    render(<PackDetailsForm onChange={() => {}} />);
    fireEvent.change(screen.getByLabelText(/Where did your flight start/), {
      target: { value: "us" },
    });
    fireEvent.change(screen.getByLabelText(/What happened to your flight/), {
      target: { value: "delay" },
    });
    expect(
      screen.getByText(/no fixed payment for\s+a delay alone in the USA/),
    ).toBeTruthy();
    expect(screen.getByText(/should not buy a pack for it/)).toBeTruthy();
  });

  it("not-sure answers get a recovery route, not a dead end", () => {
    render(<PackDetailsForm onChange={() => {}} />);
    fireEvent.change(screen.getByLabelText(/Where did your flight start/), {
      target: { value: "eu" },
    });
    fireEvent.change(screen.getByLabelText(/What happened to your flight/), {
      target: { value: "delay" },
    });
    fireEvent.change(screen.getByLabelText(/How late did you arrive/), {
      target: { value: "unsure" },
    });
    expect(
      screen.getByText(/Not sure yet\? That is fine, and nothing is charged/),
    ).toBeTruthy();
    expect(screen.getByText("free checker")).toBeTruthy();
    expect(screen.getByText(/do not buy the pack/)).toBeTruthy();
  });
});
