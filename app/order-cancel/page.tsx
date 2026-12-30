import type { Metadata } from "next";
import Link from "next/link";
import { AnnouncementBar, SiteFooter, SiteHeader } from "@/app/components/SiteChrome";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Order Canceled",
  description: `Your ${SITE_NAME} checkout was canceled.`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function OrderCancelPage() {
  return (
    <main>
      <AnnouncementBar />
      <SiteHeader />

      <section className="order-success-container">
        <div className="order-success-card">
          <div className="cancel-icon-badge" aria-hidden="true">
            <svg
              width="38"
              height="38"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
          </div>

          <p className="kicker kicker-neutral">CHECKOUT</p>
          <h1>Checkout Canceled.</h1>
          <p className="lead-text">
            Your order was not completed and you have not been charged. If you ran into an issue or simply want to try again, your order is ready whenever you are.
          </p>

          <div className="store-info-box">
            <div className="store-info-header">Need Assistance?</div>
            <div className="store-info-details">
              <b>We are here to help</b>
              <p>Have questions about sizing, bulk orders, or product details?</p>
            </div>
          </div>

          <div className="order-actions">
            <Link href="/#top" className="btn-primary">
              Try Again
            </Link>
            <Link href="/" className="btn-secondary">
              Back to Home
            </Link>
          </div>

          <p className="email-note">
            No payment has been processed. You can return to our shop at any time.
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
