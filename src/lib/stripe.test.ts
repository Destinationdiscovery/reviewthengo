// Unit tests for the Claim Pack checkout rules. The shared edge-function
// logic is imported directly so the tested code is the code that runs in
// Supabase, not a copy.

import { describe, expect, it, vi } from "vitest";
import {
  CHECKOUT_TIERS,
  DOWNLOAD_TOKEN_MAX_DOWNLOADS,
  DOWNLOAD_TOKEN_TTL_DAYS,
  downloadTokenExpiry,
  evaluateDownloadToken,
  generateDownloadToken,
  hashDownloadToken,
  hashPackInputs,
  isCheckoutEnabled as isServerCheckoutEnabled,
  planWebhookEvent,
} from "../../supabase/functions/_shared/checkout";
import { CHECKOUT_PRICE_SPEC, isCheckoutEnabled, startCheckout } from "./stripe";
import { createClaimPackCheckout } from "./payments.functions";

vi.mock("./payments.functions", () => ({ createClaimPackCheckout: vi.fn() }));

describe("Premium stays coming soon", () => {
  it("refuses Premium before requesting any payment", async () => {
    await expect(startCheckout("claim-pack-premium")).rejects.toThrow("premium_coming_soon");
    expect(createClaimPackCheckout).not.toHaveBeenCalled();
  });
});

describe("price spec", () => {
  it("is USD 29 Claim Pack and USD 99 Premium everywhere", () => {
    expect(CHECKOUT_TIERS["claim-pack"].amountCents).toBe(2900);
    expect(CHECKOUT_TIERS["claim-pack-premium"].amountCents).toBe(9900);
    expect(CHECKOUT_TIERS["claim-pack"].currency).toBe("usd");
    expect(CHECKOUT_TIERS["claim-pack-premium"].currency).toBe("usd");
    expect(CHECKOUT_PRICE_SPEC["claim-pack"].amountCents).toBe(2900);
    expect(CHECKOUT_PRICE_SPEC["claim-pack-premium"].amountCents).toBe(9900);
    expect(CHECKOUT_PRICE_SPEC["claim-pack"].display).toBe("USD 29");
    expect(CHECKOUT_PRICE_SPEC["claim-pack-premium"].display).toBe("USD 99");
  });

  it("reads price IDs from named secrets, never from the repo", () => {
    expect(CHECKOUT_TIERS["claim-pack"].priceSecretName).toBe(
      "STRIPE_PRICE_CLAIM_PACK",
    );
    expect(CHECKOUT_TIERS["claim-pack-premium"].priceSecretName).toBe(
      "STRIPE_PRICE_PREMIUM",
    );
  });
});

describe("checkout disabled by default", () => {
  it("is off when the flag is missing or anything but exactly true", () => {
    for (const value of [undefined, null, "", "false", "1", "TRUE", "yes"]) {
      expect(isCheckoutEnabled(value)).toBe(false);
      expect(isServerCheckoutEnabled(value)).toBe(false);
    }
    expect(isCheckoutEnabled()).toBe(false); // no test-mode build flag set
  });

  it("is on only for exactly true", () => {
    expect(isCheckoutEnabled("true")).toBe(true);
    expect(isServerCheckoutEnabled("true")).toBe(true);
  });
});

describe("download tokens", () => {
  it("generates 32-byte url-safe tokens that differ each time", () => {
    const a = generateDownloadToken();
    const b = generateDownloadToken();
    expect(a).not.toBe(b);
    expect(a).toMatch(/^[A-Za-z0-9_-]+$/);
    expect(a.length).toBeGreaterThanOrEqual(43); // 32 bytes, base64url
  });

  it("hashes tokens for storage, deterministically, never storing plaintext", async () => {
    const token = generateDownloadToken();
    const hash = await hashDownloadToken(token);
    expect(hash).toMatch(/^[0-9a-f]{64}$/);
    expect(hash).not.toContain(token);
    expect(await hashDownloadToken(token)).toBe(hash);
    expect(await hashDownloadToken(`${token}x`)).not.toBe(hash);
  });

  it("expires 7 days after issue", () => {
    const issued = new Date("2026-12-18T12:00:00Z");
    expect(DOWNLOAD_TOKEN_TTL_DAYS).toBe(7);
    expect(downloadTokenExpiry(issued).toISOString()).toBe(
      "2026-12-25T12:00:00.000Z",
    );
  });

  const base = {
    expiresAt: "2026-12-25T12:00:00Z",
    downloadCount: 0,
    maxDownloads: DOWNLOAD_TOKEN_MAX_DOWNLOADS,
    revokedAt: null,
  };
  const now = new Date("2026-12-20T12:00:00Z");

  it("allows a fresh token and counts down remaining downloads", () => {
    expect(DOWNLOAD_TOKEN_MAX_DOWNLOADS).toBe(5);
    expect(evaluateDownloadToken(base, now)).toEqual({
      ok: true,
      downloadsRemaining: 4,
    });
    expect(evaluateDownloadToken({ ...base, downloadCount: 4 }, now)).toEqual({
      ok: true,
      downloadsRemaining: 0,
    });
  });

  it("blocks the 6th download", () => {
    expect(evaluateDownloadToken({ ...base, downloadCount: 5 }, now)).toEqual({
      ok: false,
      reason: "download_limit_reached",
    });
  });

  it("blocks expired tokens, including exactly at expiry", () => {
    expect(
      evaluateDownloadToken(base, new Date("2026-12-25T12:00:01Z")),
    ).toEqual({ ok: false, reason: "expired" });
    expect(
      evaluateDownloadToken(base, new Date("2026-12-25T12:00:00Z")),
    ).toEqual({ ok: false, reason: "expired" });
  });

  it("blocks revoked tokens first, even if unexpired with downloads left", () => {
    expect(
      evaluateDownloadToken(
        { ...base, revokedAt: "2026-12-19T12:00:00Z" },
        now,
      ),
    ).toEqual({ ok: false, reason: "revoked" });
  });
});

describe("pack inputs hash", () => {
  it("is stable across key order and changes with the answers", async () => {
    const a = await hashPackInputs({ airline: "AC", flightDate: "2026-12-01" });
    const b = await hashPackInputs({ flightDate: "2026-12-01", airline: "AC" });
    const c = await hashPackInputs({ airline: "WS", flightDate: "2026-12-01" });
    expect(a).toBe(b);
    expect(a).not.toBe(c);
    expect(a).toMatch(/^[0-9a-f]{64}$/);
  });
});

describe("webhook idempotency plan", () => {
  it("acknowledges an already-processed event as a duplicate, whatever its type", () => {
    for (const type of [
      "checkout.session.completed",
      "charge.refunded",
      "charge.dispute.created",
    ]) {
      expect(planWebhookEvent(type, true)).toEqual({ action: "duplicate" });
    }
  });

  it("processes a recorded but unfinished event again on Stripe retry", () => {
    expect(planWebhookEvent("checkout.session.completed", false)).toEqual({
      action: "fulfil_order",
    });
  });

  it("fulfils when a delayed payment settles after checkout", () => {
    expect(
      planWebhookEvent("checkout.session.async_payment_succeeded", false),
    ).toEqual({ action: "fulfil_order" });
  });
  it("maps refund and chargeback to revocation, expiry to expire, rest ignored", () => {
    expect(planWebhookEvent("charge.refunded", false)).toEqual({
      action: "revoke_for_refund",
    });
    expect(planWebhookEvent("charge.dispute.created", false)).toEqual({
      action: "revoke_for_dispute",
    });
    expect(planWebhookEvent("checkout.session.expired", false)).toEqual({
      action: "expire_order",
    });
    expect(planWebhookEvent("payment_intent.created", false)).toEqual({
      action: "ignore",
    });
  });
});
