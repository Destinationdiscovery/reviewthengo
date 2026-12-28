import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import FlightBoard from "@/components/site/FlightBoard";
import FlightSearch from "@/components/site/FlightSearch";

function stubEvents() {
  const gtag = vi.fn();
  (window as unknown as { gtag?: unknown }).gtag = gtag;
  return () =>
    gtag.mock.calls.filter((c) => c[0] === "event").map((c) => [c[1], c[2]] as const);
}
afterEach(() => {
  delete (window as unknown as { gtag?: unknown }).gtag;
  vi.unstubAllGlobals();
});

describe("board search click tracking", () => {
  it("mouse selection fires board_search_click once, double click does not double-count", () => {
    const get = stubEvents();
    const { container } = render(<FlightSearch />);
    const input = container.querySelector("#flight-search") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "Toronto" } });
    const link = container.querySelector(".flight-search-results a");
    expect(link).toBeTruthy();
    fireEvent.click(link as HTMLAnchorElement);
    fireEvent.click(link as HTMLAnchorElement);
    const clicks = get().filter(([n]) => n === "board_search_click");
    expect(clicks).toHaveLength(1);
    expect(JSON.stringify(clicks)).not.toMatch(/Toronto|YYZ/);
  });

  it("keyboard Enter selection fires board_search_click once", () => {
    const get = stubEvents();
    const { container } = render(<FlightSearch />);
    const input = container.querySelector("#flight-search") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "Toronto" } });
    fireEvent.keyDown(input, { key: "Enter" });
    const clicks = get().filter(([n]) => n === "board_search_click");
    expect(clicks).toHaveLength(1);
    expect(clicks[0]?.[1]).toMatchObject({ region: "All" });
  });

  it("search region and date filters fire board_filter only on change, no date sent", () => {
    const get = stubEvents();
    const { container } = render(<FlightSearch />);
    const europe = screen.getByRole("button", { name: "Europe" });
    fireEvent.click(europe);
    fireEvent.click(europe);
    const dateSelect = container.querySelector(
      ".flight-search-date select",
    ) as HTMLSelectElement;
    const someDate = dateSelect.options[1]?.value ?? "";
    fireEvent.change(dateSelect, { target: { value: someDate } });
    fireEvent.change(dateSelect, { target: { value: someDate } });
    const filters = get().filter(([n]) => n === "board_filter");
    expect(filters).toEqual([
      ["board_filter", { filter: "search_region", state: "europe" }],
      ["board_filter", { filter: "search_date", state: "selected" }],
    ]);
    expect(JSON.stringify(filters)).not.toContain(someDate);
  });
});

describe("board filter tracking", () => {
  it("status and region filters fire only when state actually changes", () => {
    const get = stubEvents();
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve({ ok: true, json: () => Promise.resolve({}) }),
      ),
    );
    render(<FlightBoard variant="status" />);
    const delayed = screen.getByRole("button", { name: /^Delayed \d/ });
    fireEvent.click(delayed);
    fireEvent.click(delayed);
    const europe = screen.getByRole("button", { name: /Filter rows to Europe/ });
    fireEvent.click(europe);
    fireEvent.click(europe);
    const filters = get().filter(([n]) => n === "board_filter");
    expect(filters).toEqual([
      ["board_filter", { filter: "delayed", state: "delayed" }],
      ["board_filter", { filter: "region_Europe", state: "on" }],
      ["board_filter", { filter: "region_Europe", state: "off" }],
    ]);
  });
});
