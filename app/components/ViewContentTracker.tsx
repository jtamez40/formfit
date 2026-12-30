"use client";

import { useEffect, useRef } from "react";
import { trackViewContent } from "@/lib/meta-pixel";
import {
  PRODUCT_CURRENCY,
  PRODUCT_ID,
  PRODUCT_NAME,
  PRODUCT_PRICE,
} from "@/lib/site";

export default function ViewContentTracker() {
  const hasTrackedRef = useRef(false);

  useEffect(() => {
    if (hasTrackedRef.current) {
      return;
    }

    const fireViewContent = () => {
      if (typeof window !== "undefined" && typeof window.fbq === "function") {
        if (hasTrackedRef.current) {
          return true;
        }
        hasTrackedRef.current = true;
        trackViewContent({
          content_ids: [PRODUCT_ID],
          content_name: PRODUCT_NAME,
          content_type: "product",
          value: PRODUCT_PRICE,
          currency: PRODUCT_CURRENCY,
        });
        return true;
      }
      return false;
    };

    if (!fireViewContent()) {
      // Pixel script loads afterInteractive, so fbq may not exist on first paint.
      const interval = setInterval(() => {
        if (fireViewContent()) {
          clearInterval(interval);
        }
      }, 100);
      const timeout = setTimeout(() => clearInterval(interval), 3000);
      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }
  }, []);

  return null;
}
