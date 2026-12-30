export const GA_MEASUREMENT_ID = "G-9NFPQRJQLW";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function gtag(...args: unknown[]): void {
  if (typeof window === "undefined") {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === "function") {
    window.gtag(...args);
    return;
  }

  window.dataLayer.push(args);
}

export interface BeginCheckoutParams {
  quantity: number;
  value: number;
  currency?: string;
  itemId?: string;
  itemName?: string;
  price?: number;
}

/**
 * GA4 begin_checkout. Checkout starts on satinchef.com, then continues to Stripe.
 * Do not include customer name, email, phone, or address.
 */
export function trackBeginCheckout({
  quantity,
  value,
  currency = "USD",
  itemId = "prod_UzjsDw0hzgDKrA",
  itemName = "Satin-Lined Cooking Cap",
  price = 24.99,
}: BeginCheckoutParams): void {
  if (!Number.isFinite(quantity) || quantity < 1 || !Number.isFinite(value) || value <= 0) {
    return;
  }

  gtag("event", "begin_checkout", {
    currency,
    value,
    items: [
      {
        item_id: itemId,
        item_name: itemName,
        price,
        quantity,
      },
    ],
  });
}
