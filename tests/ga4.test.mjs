import assert from "node:assert/strict";
import test from "node:test";
import { GA_MEASUREMENT_ID, gtag, trackBeginCheckout } from "../lib/ga.ts";

test("GA_MEASUREMENT_ID matches the Satin Chef GA4 property", () => {
  assert.equal(GA_MEASUREMENT_ID, "G-9NFPQRJQLW");
});

test("trackBeginCheckout sends a GA4 begin_checkout event without personal data", () => {
  const calls = [];
  global.window = {
    dataLayer: [],
    gtag: (...args) => calls.push(args),
  };

  try {
    trackBeginCheckout({
      quantity: 2,
      value: 49.98,
      currency: "USD",
    });

    assert.equal(calls.length, 1);
    assert.equal(calls[0][0], "event");
    assert.equal(calls[0][1], "begin_checkout");
    assert.deepEqual(calls[0][2], {
      currency: "USD",
      value: 49.98,
      items: [
        {
          item_id: "prod_UzjsDw0hzgDKrA",
          item_name: "Satin-Lined Cooking Cap",
          price: 24.99,
          quantity: 2,
        },
      ],
    });
    assert.equal(JSON.stringify(calls[0][2]).includes("@"), false);
  } finally {
    delete global.window;
  }
});

test("gtag queues onto dataLayer when the GA script has not finished loading", () => {
  global.window = { dataLayer: [] };

  try {
    gtag("event", "begin_checkout", { value: 24.99 });
    assert.equal(window.dataLayer.length, 1);
    assert.deepEqual(window.dataLayer[0], [
      "event",
      "begin_checkout",
      { value: 24.99 },
    ]);
  } finally {
    delete global.window;
  }
});
