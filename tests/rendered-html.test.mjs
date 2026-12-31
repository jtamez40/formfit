import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import test from "node:test";
import { setTimeout as delay } from "node:timers/promises";

const developmentPreviewMeta =
  /<meta(?=[^>]*\bname=["']codex-preview["'])(?=[^>]*\bcontent=["']development["'])[^>]*>/i;

async function waitForServer(url, attempts = 40) {
  for (let i = 0; i < attempts; i += 1) {
    try {
      const response = await fetch(url);
      if (response.ok || response.status === 404) {
        return;
      }
    } catch {
      // Server is still starting.
    }
    await delay(250);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

test("production HTML includes SEO tags and omits preview metadata and the store phone number", async (t) => {
  const port = 3456;
  const origin = `http://127.0.0.1:${port}`;
  const server = spawn("npx", ["next", "start", "-p", String(port)], {
    cwd: new URL("..", import.meta.url),
    stdio: "ignore",
    env: { ...process.env, NODE_ENV: "production" },
  });

  t.after(() => {
    server.kill("SIGTERM");
  });

  await waitForServer(origin);

  const home = await fetch(origin);
  const html = await home.text();
  assert.equal(home.status, 200);
  assert.doesNotMatch(html, developmentPreviewMeta);
  assert.match(html, /<link rel="canonical" href="https:\/\/satinchef.com"/);
  assert.match(html, /property="og:url" content="https:\/\/satinchef.com"/);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /G-9NFPQRJQLW/);
  assert.doesNotMatch(html, /2106668888|210-666-8888|\(210\) 666-8888/);
  assert.doesNotMatch(html, /123 Main St/);
  assert.match(html, /1706 McCullough Ave, San Antonio, TX 78212/);
  assert.doesNotMatch(html, /0 out of 5 based on 0 customer ratings/);
  assert.match(html, /4\.8 out of 5 based on 25 customer ratings/);

  const jsonLdMatch = html.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
  );
  assert.ok(jsonLdMatch);
  const parsed = JSON.parse(jsonLdMatch[1]);
  const graphs = Array.isArray(parsed) ? parsed : [parsed];
  const types = graphs.map((entry) => entry["@type"]);
  assert.deepEqual(types, ["Organization", "WebSite", "Product"]);
  const organization = graphs.find((entry) => entry["@type"] === "Organization");
  assert.equal(organization.address.streetAddress, "1706 McCullough Ave");
  assert.equal(organization.address.addressLocality, "San Antonio");
  assert.equal(organization.address.addressRegion, "TX");
  assert.equal(organization.address.postalCode, "78212");
  assert.equal(organization.address.addressCountry, "US");
  const product = graphs.find((entry) => entry["@type"] === "Product");
  assert.equal(product.name, "Satin-Lined Cooking Cap");
  assert.equal(product.brand.name, "Satin Chef");
  assert.equal(product.sku, "prod_UzjsDw0hzgDKrA");
  assert.equal(product.offers.price, "24.99");
  assert.equal(product.offers.priceCurrency, "USD");
  assert.equal(product.offers.url, "https://satinchef.com");
  assert.equal(product.offers.availability, "https://schema.org/InStock");
  assert.equal(product.offers.shippingDetails.shippingRate.value, 4.99);
  assert.equal(product.offers.shippingDetails.shippingRate.currency, "USD");
  assert.equal(product.offers.shippingDetails.shippingDestination.addressCountry, "US");
  assert.equal(product.offers.hasMerchantReturnPolicy.merchantReturnDays, 30);
  assert.equal(
    product.offers.hasMerchantReturnPolicy.returnFees,
    "https://schema.org/ReturnFeesCustomerResponsibility",
  );
  assert.equal(product.aggregateRating.reviewCount, 25);
  assert.equal(product.aggregateRating.ratingValue, 4.8);
  assert.equal(product.review, undefined);

  const robots = await fetch(`${origin}/robots.txt`);
  const robotsText = await robots.text();
  assert.equal(robots.status, 200);
  assert.match(robotsText, /Allow: \//);
  assert.match(robotsText, /Sitemap: https:\/\/satinchef.com\/sitemap.xml/);

  const sitemap = await fetch(`${origin}/sitemap.xml`);
  const sitemapText = await sitemap.text();
  assert.equal(sitemap.status, 200);
  assert.match(sitemapText, /<loc>https:\/\/satinchef.com<\/loc>/);
  assert.match(sitemapText, /<lastmod>/);
});
