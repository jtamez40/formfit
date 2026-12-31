import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  SITE_TEMPLATE,
  calculateShippingCost,
  formatBusinessAddress,
  getCheckoutHref,
  getThemeCssVars,
  qualifiesForFreeShipping,
} from "../lib/template.ts";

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
  assert.equal(SITE_TEMPLATE.product.price, 24.99);
  assert.match(checkout, /PRODUCT_PRICE/);
  assert.match(home, /PRODUCT_PRICE/);
});

test("placeholder 123 Main St business address is removed from site pages and structured data", () => {
  const files = [
    "../app/page.tsx",
    "../app/checkout/page.tsx",
    "../app/order-success/page.tsx",
    "../app/order-cancel/page.tsx",
    "../app/components/SiteChrome.tsx",
    "../lib/structured-data.ts",
    "../lib/template.ts",
  ];
  for (const rel of files) {
    const content = readFileSync(new URL(rel, import.meta.url), "utf8");
    assert.doesNotMatch(content, /123 Main St,/);
  }
  assert.equal(
    formatBusinessAddress({
      streetAddress: "",
      locality: "San Antonio",
      region: "TX",
      postalCode: "",
      country: "US",
    }),
    "San Antonio, TX",
  );
  assert.equal(
    formatBusinessAddress({
      streetAddress: "PO Box 100",
      locality: "San Antonio",
      region: "TX",
      postalCode: "78205",
      country: "US",
    }),
    "PO Box 100, San Antonio, TX 78205",
  );
  assert.equal(SITE_TEMPLATE.brand.location.streetAddress, "1706 McCullough Ave");
  assert.equal(SITE_TEMPLATE.brand.location.locality, "San Antonio");
  assert.equal(SITE_TEMPLATE.brand.location.region, "TX");
  assert.equal(SITE_TEMPLATE.brand.location.postalCode, "78212");
  assert.equal(SITE_TEMPLATE.brand.location.country, "US");
  assert.equal(formatBusinessAddress(), "1706 McCullough Ave, San Antonio, TX 78212");
});

test("review section imports static reviews and hides empty state", () => {
  const reviewSection = readFileSync(
    new URL("../app/components/ReviewSection.tsx", import.meta.url),
    "utf8",
  );
  assert.match(reviewSection, /cap-reviews\.json/);
  assert.doesNotMatch(reviewSection, /fetch\(["']\/data\/cap-reviews\.json["']\)/);
  assert.match(reviewSection, /if\s*\(!reviews\s*\|\|\s*reviews\.length === 0\)\s*\{\s*return null;/);
});

test("reusable DTC micro-site template helpers support swappable checkout, shipping, and theme", () => {
  assert.equal(getCheckoutHref(2), "/checkout?productId=prod_UzjsDw0hzgDKrA&quantity=2");
  assert.equal(
    getCheckoutHref(3, { ...SITE_TEMPLATE.product, checkoutUrl: "https://buy.stripe.com/test_123" }),
    "https://buy.stripe.com/test_123",
  );
  assert.equal(qualifiesForFreeShipping(1), false);
  assert.equal(qualifiesForFreeShipping(2), true);
  assert.equal(calculateShippingCost(1), 4.99);
  assert.equal(calculateShippingCost(2), 0);

  const vars = getThemeCssVars({
    ...SITE_TEMPLATE.theme,
    accent: "#0055ff",
  });
  assert.equal(vars["--orange"], "#0055ff");
  assert.equal(vars["--announcement-bg"], SITE_TEMPLATE.theme.announcementBg);
});

test("product JSON-LD includes merchant offer availability, shipping, returns, and sku", () => {
  const { offerPolicy, freeShippingOffer, currency, id } = SITE_TEMPLATE.product;
  const structuredData = readFileSync(new URL("../lib/structured-data.ts", import.meta.url), "utf8");

  assert.equal(id, "prod_UzjsDw0hzgDKrA");
  assert.equal(offerPolicy.sku, "prod_UzjsDw0hzgDKrA");
  assert.equal(offerPolicy.availability, "https://schema.org/InStock");
  assert.equal(freeShippingOffer.standardShippingRate, 4.99);
  assert.equal(currency, "USD");
  assert.equal(offerPolicy.shippingDestinationCountry, "US");
  assert.deepEqual(offerPolicy.handlingTimeDays, { minDays: 0, maxDays: 1 });
  assert.deepEqual(offerPolicy.transitTimeDays, { minDays: 1, maxDays: 7 });
  assert.equal(offerPolicy.returnPolicy.applicableCountry, "US");
  assert.equal(
    offerPolicy.returnPolicy.returnPolicyCategory,
    "https://schema.org/MerchantReturnFiniteReturnWindow",
  );
  assert.equal(offerPolicy.returnPolicy.merchantReturnDays, 30);
  assert.equal(offerPolicy.returnPolicy.returnMethod, "https://schema.org/ReturnByMail");
  assert.equal(
    offerPolicy.returnPolicy.returnFees,
    "https://schema.org/ReturnFeesCustomerResponsibility",
  );

  assert.match(structuredData, /sku:\s*offerPolicy\.sku/);
  assert.match(structuredData, /availability:\s*offerPolicy\.availability/);
  assert.match(structuredData, /"@type":\s*"OfferShippingDetails"/);
  assert.match(structuredData, /"@type":\s*"MonetaryAmount"/);
  assert.match(structuredData, /value:\s*freeShippingOffer\.standardShippingRate/);
  assert.match(structuredData, /currency:\s*PRODUCT_CURRENCY/);
  assert.match(structuredData, /"@type":\s*"DefinedRegion"/);
  assert.match(structuredData, /addressCountry:\s*offerPolicy\.shippingDestinationCountry/);
  assert.match(structuredData, /"@type":\s*"ShippingDeliveryTime"/);
  assert.match(structuredData, /handlingTime:\s*quantitativeDays\(offerPolicy\.handlingTimeDays\)/);
  assert.match(structuredData, /transitTime:\s*quantitativeDays\(offerPolicy\.transitTimeDays\)/);
  assert.match(structuredData, /"@type":\s*"MerchantReturnPolicy"/);
  assert.match(structuredData, /applicableCountry:\s*returnPolicy\.applicableCountry/);
  assert.match(structuredData, /returnPolicyCategory:\s*returnPolicy\.returnPolicyCategory/);
  assert.match(structuredData, /merchantReturnDays:\s*returnPolicy\.merchantReturnDays/);
  assert.match(structuredData, /returnMethod:\s*returnPolicy\.returnMethod/);
  assert.match(structuredData, /returnFees:\s*returnPolicy\.returnFees/);
  assert.doesNotMatch(structuredData, /returnShippingFeesAmount/);
});
