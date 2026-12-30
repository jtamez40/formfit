import Link from "next/link";
import { SITE_TEMPLATE, formatBusinessAddress } from "@/lib/template";

export function AnnouncementBar() {
  const { freeShippingOffer } = SITE_TEMPLATE.product;
  if (!freeShippingOffer.enabled || !freeShippingOffer.bannerText) {
    return null;
  }
  return <div className="announcement">{freeShippingOffer.bannerText}</div>;
}

export function SiteHeader({ homeHref = "/" }: { homeHref?: string }) {
  const { name, wordmarkPrimary, wordmarkSecondary, headerProof } = SITE_TEMPLATE.brand;
  const isHashLink = homeHref.startsWith("#");

  return (
    <header className="site-header">
      {isHashLink ? (
        <a className="brand" href={homeHref} aria-label={`${name} home`}>
          <span>{wordmarkPrimary}</span> {wordmarkSecondary}
        </a>
      ) : (
        <Link className="brand" href={homeHref} aria-label={`${name} home`}>
          <span>{wordmarkPrimary}</span> {wordmarkSecondary}
        </Link>
      )}
      {headerProof && (
        <div className="header-proof">
          <span className="stars">★★★★★</span> {headerProof}
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  const { name, wordmarkPrimary, wordmarkSecondary, copyrightYear, location } = SITE_TEMPLATE.brand;
  const addressLine = formatBusinessAddress(location);

  return (
    <footer>
      <div className="brand">
        <span>{wordmarkPrimary} </span> {wordmarkSecondary}
      </div>
      {addressLine && <div>{addressLine}</div>}
      <div>
        © {copyrightYear} {name}. All rights reserved.
      </div>
    </footer>
  );
}
