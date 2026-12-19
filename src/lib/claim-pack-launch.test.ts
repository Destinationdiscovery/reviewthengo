import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("./payments.functions", () => ({ createClaimPackCheckout: vi.fn() }));

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("owner-approved Claim Pack launch", () => {
  it("shows buying with a live payments token even without a custom build flag", async () => {
    vi.stubEnv("VITE_PAYMENTS_CLIENT_TOKEN", "pk_live_test_fixture");
    vi.stubEnv("VITE_CHECKOUT_ENABLED", "");
    const { isClaimPackCheckoutVisible, paymentsEnvironment } = await import("./stripe");
    expect(paymentsEnvironment()).toBe("live");
    expect(isClaimPackCheckoutVisible()).toBe(true);
  });

  it("keeps buying closed without a configured payments token", async () => {
    vi.stubEnv("VITE_PAYMENTS_CLIENT_TOKEN", "");
    const { isClaimPackCheckoutVisible } = await import("./stripe");
    expect(isClaimPackCheckoutVisible()).toBe(false);
  });
});