import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  PRODUCT_CURRENCY,
  PRODUCT_DESCRIPTION,
  PRODUCT_IMAGE_PATHS,
  PRODUCT_NAME,
  PRODUCT_PRICE,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from "./site";

import { SITE_TEMPLATE } from "./template";

const reviews = JSON.parse(
  readFileSync(join(process.cwd(), "public/data/cap-reviews.json"), "utf8"),
) as ReviewRecord[];

type ReviewRecord = {
  star_rating: number;
};

function reviewSummary() {
  const records = reviews;
  const reviewCount = records.length;
  if (reviewCount === 0) {
    return null;
  }

  const total = records.reduce((sum, review) => sum + review.star_rating, 0);
  const ratingValue = Math.round((total / reviewCount) * 10) / 10;

  return {
    "@type": "AggregateRating",
    ratingValue,
    reviewCount,
    bestRating: 5,
    worstRating: 1,
  };
}

export function organizationJsonLd() {
  const { location } = SITE_TEMPLATE.brand;
  const address: Record<string, string> = {
    "@type": "PostalAddress",
    addressLocality: location.locality,
    addressRegion: location.region,
    addressCountry: location.country,
  };

  if (location.streetAddress.trim()) {
    address.streetAddress = location.streetAddress.trim();
  }
  if (location.postalCode.trim()) {
    address.postalCode = location.postalCode.trim();
  }

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: absoluteUrl(SITE_TEMPLATE.brand.favicon),
    address,
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  };
}

function quantitativeDays(range: { minDays: number; maxDays: number }) {
  return {
    "@type": "QuantitativeValue",
    minValue: range.minDays,
    maxValue: range.maxDays,
    unitCode: "DAY",
  };
}

export function productJsonLd() {
  const aggregateRating = reviewSummary();
  const { offerPolicy, freeShippingOffer } = SITE_TEMPLATE.product;
  const { returnPolicy } = offerPolicy;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: PRODUCT_NAME,
    description: PRODUCT_DESCRIPTION,
    image: PRODUCT_IMAGE_PATHS.map((path) => absoluteUrl(path)),
    sku: offerPolicy.sku,
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
    offers: {
      "@type": "Offer",
      url: SITE_URL,
      price: PRODUCT_PRICE.toFixed(2),
      priceCurrency: PRODUCT_CURRENCY,
      availability: offerPolicy.availability,
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: freeShippingOffer.standardShippingRate,
          currency: PRODUCT_CURRENCY,
        },
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: offerPolicy.shippingDestinationCountry,
        },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: quantitativeDays(offerPolicy.handlingTimeDays),
          transitTime: quantitativeDays(offerPolicy.transitTimeDays),
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: returnPolicy.applicableCountry,
        returnPolicyCategory: returnPolicy.returnPolicyCategory,
        merchantReturnDays: returnPolicy.merchantReturnDays,
        returnMethod: returnPolicy.returnMethod,
        returnFees: returnPolicy.returnFees,
      },
    },
    ...(aggregateRating ? { aggregateRating } : {}),
  };
}

export function siteJsonLd() {
  return [organizationJsonLd(), websiteJsonLd(), productJsonLd()];
}
