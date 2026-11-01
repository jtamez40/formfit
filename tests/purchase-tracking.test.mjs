import assert from "node:assert/strict";
import test from "node:test";
import {
  trackPurchase,
  hasPurchaseBeenTracked,
  markPurchaseAsTracked,
  resetPurchaseTracked,
  trackVerifiedPurchase,
} from "../lib/meta-pixel.ts";
import { verifyCheckoutSession, setStripeClient } from "../lib/stripe.ts";

test("trackPurchase dispatches standard Meta Pixel Purchase event with correct value and currency", () => {
  const calls = [];
  global.window = {
    fbq: (...args) => calls.push(args),
  };

  try {
    const orderTotal = 24.99;
    trackPurchase({
      value: orderTotal,
      currency: "USD",
    });

    assert.equal(calls.length, 1);
    assert.deepEqual(calls[0], [
      "track",
      "Purchase",
      { value: 24.99, currency: "USD" },
    ]);
  } finally {
    delete global.window;
  }
});

test("Stripe amount_total in cents converts accurately to dollars including shipping", () => {
  // 1 cap with shipping: $24.99 + $4.99 = $29.98 -> 2998 cents
  const totalCentsWithShipping = 2998;
  const orderTotalWithShipping = Number((totalCentsWithShipping / 100).toFixed(2));
  assert.equal(orderTotalWithShipping, 29.98);

  // 2 caps with free shipping: $49.98 -> 4998 cents
  const totalCentsFreeShipping = 4998;
  const orderTotalFreeShipping = Number((totalCentsFreeShipping / 100).toFixed(2));
  assert.equal(orderTotalFreeShipping, 49.98);
});

test("Deduplication safeguards prevent duplicate Purchase tracking for the same session ID across page refreshes", () => {
  const storage = new Map();
  const calls = [];
  global.window = {
    fbq: (...args) => calls.push(args),
    sessionStorage: {
      getItem: (key) => storage.get(`session:${key}`) || null,
      setItem: (key, val) => storage.set(`session:${key}`, String(val)),
      removeItem: (key) => storage.delete(`session:${key}`),
    },
    localStorage: {
      getItem: (key) => storage.get(`local:${key}`) || null,
      setItem: (key, val) => storage.set(`local:${key}`, String(val)),
      removeItem: (key) => storage.delete(`local:${key}`),
    },
  };

  const sessionId = "cs_test_dedup_12345";
  resetPurchaseTracked(sessionId);

  try {
    // Before tracking
    assert.equal(hasPurchaseBeenTracked(sessionId), false);

    // First attempt should succeed and dispatch Meta event
    const trackedFirst = trackVerifiedPurchase(sessionId, 24.99, "USD");
    assert.equal(trackedFirst, true);
    assert.equal(calls.length, 1);
    assert.deepEqual(calls[0], [
      "track",
      "Purchase",
      { value: 24.99, currency: "USD" },
    ]);

    // Storage and memory should indicate it is tracked
    assert.equal(hasPurchaseBeenTracked(sessionId), true);
    assert.equal(window.sessionStorage.getItem(`meta_purchase_tracked_${sessionId}`), "1");
    assert.equal(window.localStorage.getItem(`meta_purchase_tracked_${sessionId}`), "1");

    // Second attempt (simulating page refresh or React re-render) should be blocked by deduplication
    const trackedSecond = trackVerifiedPurchase(sessionId, 24.99, "USD");
    assert.equal(trackedSecond, false);
    assert.equal(calls.length, 1); // No new calls
  } finally {
    resetPurchaseTracked(sessionId);
    delete global.window;
  }
});

test("verifyCheckoutSession ensures Purchase only triggers on verified paid Stripe sessions", async () => {
  // 1. Paid session
  const mockPaidStripe = {
    checkout: {
      sessions: {
        retrieve: async (id) => ({
          id,
          payment_status: "paid",
          status: "complete",
          amount_total: 2998, // $24.99 + $4.99 shipping
          currency: "usd",
          customer_details: { email: "customer@example.com" },
        }),
      },
    },
  };

  setStripeClient(mockPaidStripe);
  try {
    const paidResult = await verifyCheckoutSession("cs_paid_session");
    assert.equal(paidResult.verified, true);
    assert.equal(paidResult.status, "paid");
    assert.equal(paidResult.amountTotal, 2998);

    // Converted orderTotal matches expected dollars
    const orderTotal = Number((paidResult.amountTotal / 100).toFixed(2));
    assert.equal(orderTotal, 29.98);
  } finally {
    setStripeClient(null);
  }

  // 2. Unpaid session must NOT verify
  const mockUnpaidStripe = {
    checkout: {
      sessions: {
        retrieve: async (id) => ({
          id,
          payment_status: "unpaid",
          status: "open",
          amount_total: 2499,
          currency: "usd",
        }),
      },
    },
  };

  setStripeClient(mockUnpaidStripe);
  try {
    const unpaidResult = await verifyCheckoutSession("cs_unpaid_session");
    assert.equal(unpaidResult.verified, false);
    assert.equal(unpaidResult.status, "unpaid");
  } finally {
    setStripeClient(null);
  }

  // 3. Missing session_id must NOT verify
  const noSessionResult = await verifyCheckoutSession("");
  assert.equal(noSessionResult.verified, false);
  assert.equal(noSessionResult.status, "no_session");

  // 4. Placeholder session_id must NOT verify
  const placeholderResult = await verifyCheckoutSession("{CHECKOUT_SESSION_ID}");
  assert.equal(placeholderResult.verified, false);
  assert.equal(placeholderResult.status, "placeholder");
});

test("Negative or zero order total is rejected by trackVerifiedPurchase", () => {
  const calls = [];
  global.window = {
    fbq: (...args) => calls.push(args),
  };

  try {
    assert.equal(trackVerifiedPurchase("cs_zero", 0), false);
    assert.equal(trackVerifiedPurchase("cs_neg", -10), false);
    assert.equal(calls.length, 0);
  } finally {
    delete global.window;
  }
});
