"use client";

import { useEffect, useRef } from "react";
import {
  hasPurchaseBeenTracked,
  trackVerifiedPurchase,
} from "@/lib/meta-pixel";

export interface PurchaseTrackerProps {
  sessionId: string;
  orderTotal: number;
  currency?: string;
}

export default function PurchaseTracker({
  sessionId,
  orderTotal,
  currency = "USD",
}: PurchaseTrackerProps) {
  const hasTrackedRef = useRef(false);

  useEffect(() => {
    if (!sessionId || typeof orderTotal !== "number" || orderTotal <= 0) {
      return;
    }

    // 1. In-memory guard against React strict-mode double effects and re-renders
    if (hasTrackedRef.current || hasPurchaseBeenTracked(sessionId)) {
      return;
    }

    const firePurchase = () => {
      if (typeof window !== "undefined" && typeof window.fbq === "function") {
        hasTrackedRef.current = true;
        return trackVerifiedPurchase(sessionId, orderTotal, currency);
      }
      return false;
    };

    if (!firePurchase()) {
      // In case fbq is still initializing asynchronously, poll briefly
      const interval = setInterval(() => {
        if (typeof window !== "undefined" && typeof window.fbq === "function") {
          firePurchase();
          clearInterval(interval);
        }
      }, 100);
      const timeout = setTimeout(() => clearInterval(interval), 3000);
      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }
  }, [sessionId, orderTotal, currency]);

  return null;
}
