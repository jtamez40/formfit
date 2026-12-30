export const SITE_URL = "https://satinchef.com";
export const SITE_NAME = "Satin Chef";
export const PRODUCT_ID = "prod_UzjsDw0hzgDKrA";
export const PRODUCT_NAME = "Satin-Lined Cooking Cap";
export const PRODUCT_PRICE = 24.99;
export const PRODUCT_CURRENCY = "USD";
export const PRODUCT_DESCRIPTION =
  "Stay comfortable in the kitchen with Satin Chef's satin-lined cooking caps. Designed to protect your hair while keeping you cool and comfortable during every shift.";

export const PRODUCT_IMAGE_PATHS = [
  "/products/satinLined.jpeg",
  "/products/breathableMesh.jpeg",
  "/products/elasticBand.jpeg",
  "/products/heightWide.jpeg",
  "/products/lengthWide.jpeg",
  "/products/heightZoom.jpeg",
  "/products/lenghtZoom.jpeg",
] as const;

export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") {
    return SITE_URL;
  }
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
