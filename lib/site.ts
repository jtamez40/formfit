import { SITE_TEMPLATE } from "./template";

export const SITE_URL = SITE_TEMPLATE.brand.siteUrl;
export const SITE_NAME = SITE_TEMPLATE.brand.name;
export const PRODUCT_ID = SITE_TEMPLATE.product.id;
export const PRODUCT_NAME = SITE_TEMPLATE.product.name;
export const PRODUCT_PRICE = SITE_TEMPLATE.product.price;
export const PRODUCT_CURRENCY = SITE_TEMPLATE.product.currency;
export const PRODUCT_DESCRIPTION = SITE_TEMPLATE.product.description;
export const PRODUCT_IMAGE_PATHS = SITE_TEMPLATE.product.imagePaths;

export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") {
    return SITE_URL;
  }
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
