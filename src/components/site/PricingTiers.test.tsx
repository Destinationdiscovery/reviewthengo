import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import PricingTiers, { PRICING_TIERS, validatePackInputs } from "./PricingTiers";
import { detailsFromSearch } from "./PackDetailsForm";

describe("Claim Pack pricing tiers", () => {
  it("has free, target, and decoy premium in order", () => {
    expect(PRICING_TIERS.map((t) => t.id)).toEqual([
      "free-guide",
      "claim-pack",
      "claim-pack-premium",
    ]);
    expect(PRICING_TIERS[1].featured).toBe(true);
  });
  it("keeps anchor maths correct at 35 percent", () => {
    expect(600 * 0.35).toBe(210);
    expect(520 * 0.35).toBe(182);
    expect(1000 * 0.35).toBe(350);
    expect(2150 * 0.35).toBe(752.5);
  });
  it("shows coming soon and no buy buttons by default", () => {
    render(<PricingTiers />);
    expect(screen.getByText(/Coming soon\. Not for sale yet/)).toBeTruthy();
    expect(screen.queryByRole("button", { name: /Buy the/ })).toBeNull();
    expect(screen.getAllByText("Join the waitlist")).toHaveLength(1);
  });
  it("shows only $29 buy button when checkout is enabled, Premium coming soon", () => {
    render(<PricingTiers checkoutEnabled />);
    expect(
      screen.getByRole("button", { name: "Buy the Claim Pack: $29 one time fee" }),
    ).toBeTruthy();
    expect(screen.queryByRole("button", { name: /Premium/ })).toBeNull();
    expect(screen.getByText(/Claim Pack Premium: Coming soon/)).toBeTruthy();
    expect(screen.queryByText(/Coming soon\. Not for sale yet/)).toBeNull();
  });
});

const COMPLETE = {
  passenger: { fullName: "Ada Lovelace" },
  airline: "Example Air",
  flightNumber: "EX123",
  flightDate: "2026-12-01",
  departure: "Toronto",
  arrival: "London",
  checker: { country: "ca", issue: "delay", delay: "4to6", distance: "" },
};

describe("validatePackInputs", () => {
  it("passes the 6 required fields plus chosen eligibility answers", () => {
    expect(validatePackInputs(COMPLETE)).toEqual([]);
  });
  it("lists every missing required field with its pd-* id", () => {
    expect(validatePackInputs({}).map((f) => f.id)).toEqual([
      "pd-name", "pd-airline", "pd-flight", "pd-date", "pd-from", "pd-to",
      "pd-country", "pd-issue", "pd-delay",
    ]);
  });
  it("treats checker unsure delay/distance as not chosen, distance EU/UK only", () => {
    const eu = { ...COMPLETE, checker: { country: "eu", issue: "delay", delay: "unsure", distance: "unsure" } };
    expect(validatePackInputs(eu).map((f) => f.id)).toEqual(["pd-delay", "pd-distance"]);
    const ca = { ...COMPLETE, checker: { country: "ca", issue: "delay", delay: "9plus", distance: "unsure" } };
    expect(validatePackInputs(ca)).toEqual([]);
  });
  it("buy with missing fields lists them and highlights the first, no checkout", () => {
    render(
      <>
        <input id="pd-name" data-required="Your full name" />
        <PricingTiers checkoutEnabled packInputs={{}} />
      </>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Buy the Claim Pack: $29 one time fee" }));
    expect(screen.getByText(/Before checkout, fill in these required fields/)).toBeTruthy();
    expect(screen.getByRole("link", { name: "Your full name" })).toBeTruthy();
    const name = document.getElementById("pd-name")!;
    expect(name.classList.contains("field-error")).toBe(true);
    expect(name.getAttribute("aria-invalid")).toBe("true");
    expect(document.activeElement).toBe(name);
  });
  it("shows $29 and refund trust beside Buy, no seller or conversion copy", () => {
    render(<PricingTiers checkoutEnabled packInputs={COMPLETE} />);
    expect(screen.queryByText(/Life Hacks|local currency|conversion fee/)).toBeNull();
    expect(screen.getAllByText(/\$29 one time fee/)[0]).toBeTruthy();
    expect(screen.getByText(/14-day refund/)).toBeTruthy();
    expect(screen.getByText(/7 days, up to 5 downloads/)).toBeTruthy();
  });
});

describe("pack form checker prefill", () => {
  it("starts unselected with no params, never Canada by default", () => {
    const d = detailsFromSearch("");
    expect([d.country, d.issue, d.delay, d.distance]).toEqual(["", "", "", ""]);
  });
  it("prefills every checker param defensively", () => {
    const d = detailsFromSearch(
      "?country=eu&issue=cancel&date=2026-11-02&delay=unsure&distance=long" +
      "&passengers=3&flight=EX123&origin=Toronto&destination=London&cause=within" +
      "&intra=yes&reroute=none&size=large&notice=under7&ustrip=domestic&denieddelay=2to4",
    );
    expect(d).toMatchObject({
      country: "eu", issue: "cancel", flightDate: "2026-11-02", delay: "unsure",
      distance: "long", passengerCount: 3, flightNumber: "EX123",
      departure: "Toronto", arrival: "London", cause: "within",
      intraRegion: "yes", reroute: "none", size: "large", notice: "under7",
      usTrip: "domestic", deniedDelay: "2to4",
    });
    expect(detailsFromSearch("?country=xx&delay=banana&date=nope").country).toBe("");
  });
  it("prefills airline name from the 2-character flight code, not BA8", () => {
    expect(detailsFromSearch("?flight=BA811").airline).toBe("British Airways");
    expect(detailsFromSearch("?flight=AM4").airline).toBe("Aeromexico");
    expect(detailsFromSearch("?flight=AC119").airline).toBe("Air Canada");
    expect(detailsFromSearch("?flight=U2123").airline).toBe("easyJet");
    expect(detailsFromSearch("?flight=EX123").airline).toBe("EX");
  });
});
