import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const reviews = JSON.parse(
  readFileSync(new URL("../public/data/cap-reviews.json", import.meta.url), "utf8"),
);

test("review dataset has real ratings and a countable review total", () => {
  assert.equal(reviews.length, 25);
  const total = reviews.reduce((sum, review) => sum + review.star_rating, 0);
  const ratingValue = Math.round((total / reviews.length) * 10) / 10;
  assert.equal(ratingValue, 4.8);
  for (const review of reviews) {
    assert.equal(typeof review.star_rating, "number");
    assert.ok(review.star_rating >= 1 && review.star_rating <= 5);
  }
});

test("product price used on the site is the catalog price", () => {
  const checkout = readFileSync(new URL("../app/checkout/page.tsx", import.meta.url), "utf8");
  const home = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(checkout, /PRODUCT_PRICE = 24\.99/);
  assert.match(home, /PRODUCT_PRICE/);
});
