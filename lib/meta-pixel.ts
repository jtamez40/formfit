export const FB_PIXEL_ID =
  process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID || "1518467476766399";

/**
 * Trigger Meta Pixel standard PageView event.
 */
export const pageview = (): void => {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", "PageView");
  }
};

/**
 * Trigger custom or standard Meta Pixel events.
 */
export const event = (
  name: string,
  options: Record<string, unknown> = {}
): void => {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", name, options);
  }
};

export interface ViewContentParams {
  content_name?: string;
  content_category?: string;
  content_ids?: string[];
  content_type?: string;
  value?: number;
  currency?: string;
  [key: string]: unknown;
}

export interface InitiateCheckoutParams {
  content_name?: string;
  content_category?: string;
  content_ids?: string[];
  content_type?: string;
  contents?: Array<{ id: string; quantity: number; item_price?: number }>;
  currency?: string;
  num_items?: number;
  value?: number;
  [key: string]: unknown;
}

export interface PurchaseParams {
  content_name?: string;
  content_category?: string;
  content_ids?: string[];
  content_type?: string;
  contents?: Array<{ id: string; quantity: number; item_price?: number }>;
  currency?: string;
  num_items?: number;
  value?: number;
  [key: string]: unknown;
}

/**
 * Track ViewContent event when viewing a product or key page content.
 */
export const trackViewContent = (params?: ViewContentParams): void => {
  event("ViewContent", params as Record<string, unknown>);
};

/**
 * Track InitiateCheckout event when a user enters the checkout funnel.
 */
export const trackInitiateCheckout = (params?: InitiateCheckoutParams): void => {
  event("InitiateCheckout", params as Record<string, unknown>);
};

/**
 * Track Purchase event on verified transactions.
 * Triggered when Stripe Checkout confirms a successful payment.
 */
export const trackPurchase = (params?: PurchaseParams): void => {
  event("Purchase", params as Record<string, unknown>);
};

// Module-level in-memory cache to prevent duplicate executions across client component lifecycles
const memoryTrackedSessions = new Set<string>();

/**
 * Checks whether a purchase event for a given session ID has already been recorded.
 */
export function hasPurchaseBeenTracked(sessionId: string): boolean {
  if (!sessionId) return false;
  if (memoryTrackedSessions.has(sessionId)) return true;
  if (typeof window === "undefined") return false;
  try {
    const storageKey = `meta_purchase_tracked_${sessionId}`;
    return (
      window.sessionStorage.getItem(storageKey) === "1" ||
      window.localStorage.getItem(storageKey) === "1"
    );
  } catch {
    return false;
  }
}

/**
 * Marks a session ID as tracked in memory and browser storage.
 */
export function markPurchaseAsTracked(sessionId: string): void {
  if (!sessionId) return;
  memoryTrackedSessions.add(sessionId);
  if (typeof window !== "undefined") {
    try {
      const storageKey = `meta_purchase_tracked_${sessionId}`;
      window.sessionStorage.setItem(storageKey, "1");
      window.localStorage.setItem(storageKey, "1");
    } catch {
      // Storage access may be restricted in sandboxed iframes or private browsing modes
    }
  }
}

/**
 * Clears deduplication markers (useful for testing environments).
 */
export function resetPurchaseTracked(sessionId?: string): void {
  if (sessionId) {
    memoryTrackedSessions.delete(sessionId);
    if (typeof window !== "undefined") {
      try {
        const storageKey = `meta_purchase_tracked_${sessionId}`;
        window.sessionStorage.removeItem(storageKey);
        window.localStorage.removeItem(storageKey);
      } catch {
        // ignore
      }
    }
  } else {
    memoryTrackedSessions.clear();
  }
}

/**
 * Track Purchase event on verified transactions with deduplication safeguards.
 */
export function trackVerifiedPurchase(
  sessionId: string,
  orderTotal: number,
  currency: string = "USD"
): boolean {
  if (!sessionId || typeof orderTotal !== "number" || orderTotal <= 0) {
    return false;
  }

  if (hasPurchaseBeenTracked(sessionId)) {
    return false;
  }

  markPurchaseAsTracked(sessionId);

  trackPurchase({
    value: orderTotal,
    currency,
  });

  return true;
}
