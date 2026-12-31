export interface MediaItem {
  type: "video" | "image";
  src: string;
  poster?: string;
  alt: string;
}

export interface FeatureItem {
  eyebrow: string;
  title: string;
  body: string;
  src: string;
  alt: string;
}

export interface ProofStripItem {
  label: string;
  detail: string;
}

export type FAQBlock =
  | { type: "p"; text: string }
  | { type: "ol"; items: string[] }
  | { type: "ul"; items: string[] };

export interface FAQItemConfig {
  question: string;
  blocks: FAQBlock[];
}

export interface BusinessLocationConfig {
  /** Real business street address or PO Box (leave empty until verified; never use a fake placeholder). */
  streetAddress: string;
  locality: string;
  region: string;
  postalCode: string;
  country: string;
}

export interface FreeShippingOfferConfig {
  enabled: boolean;
  minUnits: number;
  standardShippingRate: number;
  bannerText: string;
}

export interface DayRangeConfig {
  minDays: number;
  maxDays: number;
}

export interface MerchantReturnPolicyConfig {
  applicableCountry: string;
  returnPolicyCategory: string;
  merchantReturnDays: number;
  returnMethod: string;
  returnFees: string;
}

export interface ProductOfferPolicyConfig {
  sku: string;
  availability: string;
  shippingDestinationCountry: string;
  handlingTimeDays: DayRangeConfig;
  transitTimeDays: DayRangeConfig;
  returnPolicy: MerchantReturnPolicyConfig;
}

export interface SiteThemeConfig {
  ink: string;
  muted: string;
  line: string;
  paper: string;
  soft: string;
  accent: string;
  success: string;
  announcementBg: string;
  starColor: string;
}

export interface SiteTemplateConfig {
  brand: {
    name: string;
    wordmarkPrimary: string;
    wordmarkSecondary: string;
    siteUrl: string;
    titleDefault: string;
    titleTemplate: string;
    favicon: string;
    ogImage: string;
    ogImageAlt: string;
    headerProof: string;
    copyrightYear: number;
    location: BusinessLocationConfig;
  };
  theme: SiteThemeConfig;
  product: {
    id: string;
    name: string;
    checkoutName: string;
    checkoutMeta: string;
    unitLabel: string;
    price: number;
    currency: string;
    description: string;
    imagePaths: readonly string[];
    /** Optional external checkout URL (e.g., Stripe Payment Link). Leave empty to use built-in /checkout. */
    checkoutUrl: string;
    freeShippingOffer: FreeShippingOfferConfig;
    offerPolicy: ProductOfferPolicyConfig;
    checkoutTrustItems: readonly { icon: string; text: string }[];
  };
  media: readonly MediaItem[];
  copy: {
    hero: {
      kicker: string;
      headline: string;
      lead: string;
      trustBadges: readonly string[];
      ctaLabel: string;
    };
    proofStrip: readonly ProofStripItem[];
    storyIntro: {
      kicker: string;
      title: string;
      body: string;
    };
    features: readonly FeatureItem[];
    closingCta: {
      kicker: string;
      title: string;
      body: string;
      ctaLabel: string;
      subtext: string;
    };
  };
  reviews: {
    heading: string;
    attribution: string;
    featuredReviewer: string;
  };
  faq: {
    heading: string;
    subtitle: string;
    items: readonly FAQItemConfig[];
  };
}

/**
 * Reusable single-product DTC micro-site configuration.
 * To launch a new private-label SKU, swap brand identity, theme colors, photos,
 * product copy, FAQ items, checkout link, and multi-unit free-shipping offer here.
 */
export const SITE_TEMPLATE: SiteTemplateConfig = {
  brand: {
    name: "Satin Chef",
    wordmarkPrimary: "SATIN",
    wordmarkSecondary: "CHEF",
    siteUrl: "https://satinchef.com",
    titleDefault: "Satin Chef | Satin-Lined Cooking Caps",
    titleTemplate: "%s | Satin Chef",
    favicon: "/favicon.svg",
    ogImage: "/products/satinLined.jpeg",
    ogImageAlt: "Satin Chef Satin-Lined Cooking Cap",
    headerProof: "Made for real kitchen shifts",
    copyrightYear: 2026,
    location: {
      // Optional env overrides; otherwise use the verified Satin Chef business address.
      streetAddress: process.env.NEXT_PUBLIC_BUSINESS_STREET_ADDRESS?.trim() || "1706 McCullough Ave",
      locality: "San Antonio",
      region: "TX",
      postalCode: process.env.NEXT_PUBLIC_BUSINESS_POSTAL_CODE?.trim() || "78212",
      country: "US",
    },
  },
  theme: {
    ink: "#111317",
    muted: "#62676f",
    line: "#dfe2e7",
    paper: "#ffffff",
    soft: "#f4f3f0",
    accent: "#f28b30",
    success: "#16764b",
    announcementBg: "#15171b",
    starColor: "#f2a635",
  },
  product: {
    id: "prod_UzjsDw0hzgDKrA",
    name: "Satin-Lined Cooking Cap",
    checkoutName: "Form Fit Satin-Lined Cooking Cap",
    checkoutMeta: "Black · Shallow Fit · Satin Lined",
    unitLabel: "Cap",
    price: 24.99,
    currency: "USD",
    description:
      "Stay comfortable in the kitchen with Satin Chef's satin-lined cooking caps. Designed to protect your hair while keeping you cool and comfortable during every shift.",
    imagePaths: [
      "/products/satinLined.jpeg",
      "/products/breathableMesh.jpeg",
      "/products/elasticBand.jpeg",
      "/products/heightWide.jpeg",
      "/products/lengthWide.jpeg",
      "/products/heightZoom.jpeg",
      "/products/lenghtZoom.jpeg",
    ],
    checkoutUrl: "",
    freeShippingOffer: {
      enabled: true,
      minUnits: 2,
      standardShippingRate: 4.99,
      bannerText: "FREE U.S. SHIPPING ON 2+ CAPS",
    },
    offerPolicy: {
      sku: "prod_UzjsDw0hzgDKrA",
      availability: "https://schema.org/InStock",
      shippingDestinationCountry: "US",
      // FAQ: most orders leave within 24 hours; postal delivery is about 1–7 business days.
      handlingTimeDays: { minDays: 0, maxDays: 1 },
      transitTimeDays: { minDays: 1, maxDays: 7 },
      returnPolicy: {
        applicableCountry: "US",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 30,
        returnMethod: "https://schema.org/ReturnByMail",
        // Customer pays actual return shipping; Google maps that to customer responsibility.
        returnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
      },
    },
    checkoutTrustItems: [
      { icon: "🛡️", text: "30-Day Kitchen Shift Guarantee" },
      { icon: "✨", text: "Friction-Free Satin Interior Protection" },
      { icon: "💨", text: "Breathable Micro-Perforated Crown" },
    ],
  },
  media: [
    {
      type: "video",
      src: "/products/capVideo.mp4",
      poster: "/products/breathableMesh.jpeg",
      alt: "Product demonstration video",
    },
    { type: "image", src: "/products/breathableMesh.jpeg", alt: "Close view of the breathable black mesh crown" },
    { type: "image", src: "/products/satinLined.jpeg", alt: "Smooth satin lining inside the cap" },
    { type: "image", src: "/products/elasticBand.jpeg", alt: "Expandable elastic band and hair pouch" },
    { type: "image", src: "/products/heightWide.jpeg", alt: "Shallow cap height shown beside a measuring tape" },
    { type: "image", src: "/products/lengthWide.jpeg", alt: "Form-fitting cap width shown beside a measuring tape" },
    { type: "image", src: "/products/heightZoom.jpeg", alt: "Detailed cap height measurement" },
    { type: "image", src: "/products/lenghtZoom.jpeg", alt: "Detailed cap width measurement" },
  ],
  copy: {
    hero: {
      kicker: "SATIN-LINED • SHALLOW FIT • BREATHABLE",
      headline: "The Kitchen Cap That Actually Fits Smaller Heads.",
      lead: "No bulky fabric. No visible mesh. No extra bonnet underneath. Just a secure, high-and-tight fit built for long shifts.",
      trustBadges: ["✓ Hair-friendly satin", "✓ Non-see-through mesh", "✓ Secure elastic fit"],
      ctaLabel: "Order Now",
    },
    proofStrip: [
      { label: "SHALLOW FIT", detail: "Less unnecessary fabric" },
      { label: "SATIN LINED", detail: "Gentler on your hair" },
      { label: "BREATHABLE", detail: "Made for hot kitchens" },
      { label: "SECURE", detail: "Built for active shifts" },
    ],
    storyIntro: {
      kicker: "WHY WE MADE IT",
      title: "Work headwear shouldn’t be something you simply put up with.",
      body: "Generic caps are built to fit the widest range of people, ONE SIZE does NOT fit ALL. Satin Chef was designed around the real problems restaurant workers face: excess fabric, trapped heat, slipping caps, and hair damage after long shifts.",
    },
    features: [
      {
        eyebrow: "FORM-FITTING DESIGN",
        title: "Finally, a work cap made for smaller heads.",
        body: "Most work caps use a generic “one size fits most” shape, leaving extra fabric that looks bulky and feels awkward. We raised the band and reduced the circumference for a shallower, closer fit that stays professional through your entire shift.",
        src: "/products/heightWide.jpeg",
        alt: "Shallow cap profile measured beside a tape",
      },
      {
        eyebrow: "SATIN-LINED INTERIOR",
        title: "Take care of your hair while you work.",
        body: "Ordinary cap fabrics can create friction and absorb moisture during long shifts. The smooth satin lining helps retain your hair’s natural moisture while reducing friction, dryness, frizz, and hat hair. Without needing a separate bonnet underneath.",
        src: "/products/satinLined.jpeg",
        alt: "Satin-lined interior of the cooking cap",
      },
      {
        eyebrow: "BREATHABLE MESH",
        title: "Cooling airflow. Nothing showing through.",
        body: "The micro-perforated crown promotes airflow in a hot, active kitchen while remaining non-transparent. Unlike thin mesh caps that reveal the hair or scalp beneath, this cap maintains the polished appearance of a solid, enclosed work cap.",
        src: "/products/breathableMesh.jpeg",
        alt: "Breathable non-see-through cap material",
      },
      {
        eyebrow: "SECURE ELASTIC BAND",
        title: "Stays firm, comfortable, and enclosed.",
        body: "An expandable elastic band keeps the cap secure as you move. A discreet pouch at the back gives short-to-medium hair a place to tuck in, keeping loose hair contained without the oversized shape of a traditional bouffant cap.",
        src: "/products/elasticBand.jpeg",
        alt: "Elastic band and discreet rear hair pouch",
      },
    ],
    closingCta: {
      kicker: "UNIVERSAL WORK WEAR",
      title: "Designed for the kitchen. Ready for any active workplace.",
      body: "Cooks, bakers, food-prep teams, caterers, baristas, production workers, and anyone who needs secure hair coverage can enjoy a cooler, cleaner, more comfortable fit.",
      ctaLabel: "Shop the Satin Chef Cap — $24.99",
      subtext: "Secure checkout · Easy ordering · Built for daily wear",
    },
  },
  reviews: {
    heading: "Real Reviews From Real Customers",
    attribution: "Originally reviewed on Etsy",
    featuredReviewer: "Janet",
  },
  faq: {
    heading: "Frequently Asked Questions",
    subtitle: "Find quick answers about sizing, materials, care, returns, and shipping.",
    items: [
      {
        question: "Is this a children’s hat?",
        blocks: [
          {
            type: "p",
            text: "No. This cap is designed as adult workwear for people with smaller heads or anyone who prefers a shallow, high-and-tight fit. However, its smaller size may also fit some older children.",
          },
          {
            type: "p",
            text: "The cap measures approximately 20 inches around and provides about half an inch of stretch.",
          },
        ],
      },
      {
        question: "Is this cap unisex?",
        blocks: [
          {
            type: "p",
            text: "Yes. The cap has a simple unisex design and can be worn by anyone who needs comfortable, secure hair coverage.",
          },
        ],
      },
      {
        question: "Is the entire cap satin-lined?",
        blocks: [
          {
            type: "p",
            text: "No. The inner band that rests against your hair is satin-lined to help reduce friction. The top of the cap uses breathable, non-see-through fabric to promote airflow and keep your head cooler during work.",
          },
        ],
      },
      {
        question: "Will the black fabric bleed or fade?",
        blocks: [
          {
            type: "p",
            text: "The cap is made with quality fabric intended for repeated use in hot, active work environments. For best results and to preserve the color, wash it with similar dark colors and avoid bleach.",
          },
        ],
      },
      {
        question: "Is this cap only for cooks?",
        blocks: [
          {
            type: "p",
            text: "No. Although it was designed with cooks and restaurant workers in mind, it can be used in many workplaces where hair must be covered. This includes kitchens, bakeries, catering, food preparation, healthcare, manufacturing, cleaning, beauty services, and other active work environments.",
          },
        ],
      },
      {
        question: "Is black the only available color?",
        blocks: [
          {
            type: "p",
            text: "Yes. Black is currently the only available color while we introduce and test the original design. We plan to offer additional colors and designs in the future.",
          },
        ],
      },
      {
        question: "Can I return the cap?",
        blocks: [
          {
            type: "p",
            text: "Yes. Returns are accepted within 30 days of delivery as long as the cap is unused, unworn in a work environment, and returned in its original condition. The customer pays return shipping. For hygiene reasons, caps that have been worn during a work shift or show signs of use cannot be returned.",
          },
        ],
      },
      {
        question: "How can I tell whether the cap will fit me?",
        blocks: [
          {
            type: "p",
            text: "Use a flexible measuring tape around your head where the cap’s band will sit, usually just above your eyebrows and ears.",
          },
          {
            type: "p",
            text: "If you do not have a flexible measuring tape:",
          },
          {
            type: "ol",
            items: [
              "Wrap a non-stretch string around your head.",
              "Mark where the ends meet.",
              "Lay the string flat against a ruler or measuring tape.",
              "Compare your measurement with the cap’s approximately 20-inch circumference and half inch of stretch.",
            ],
          },
          {
            type: "p",
            text: "The cap is intended to fit closely. If your measurement is significantly larger than 20½ inches, it may feel too snug.",
          },
        ],
      },
      {
        question: "Is the cap machine washable?",
        blocks: [
          {
            type: "p",
            text: "Yes. The cap is machine washable. For best results:",
          },
          {
            type: "ul",
            items: [
              "Wash with similar dark colors",
              "Use cold water",
              "Select a gentle cycle",
              "Avoid bleach",
              "Air-dry when possible to help protect the satin band and elastic",
            ],
          },
        ],
      },
      {
        question: "How quickly will my order arrive?",
        blocks: [
          {
            type: "p",
            text: "Orders are prepared and shipped every day except Sunday. Most orders leave within 24 hours. After shipment, standard postal delivery generally takes approximately 1–7 business days. Actual delivery time depends on the postal service and the customer’s location.",
          },
        ],
      },
      {
        question: "Do you offer express shipping?",
        blocks: [
          {
            type: "p",
            text: "Express shipping is not currently available. However, we prepare orders quickly and aim to ship every order within 24 hours, excluding Sundays.",
          },
        ],
      },
    ],
  },
};

export function formatBusinessAddress(
  location: BusinessLocationConfig = SITE_TEMPLATE.brand.location,
): string {
  const street = location.streetAddress.trim();
  const cityState = [location.locality.trim(), location.region.trim()].filter(Boolean).join(", ");
  const postal = location.postalCode.trim();
  const cityStatePostal = [cityState, postal].filter(Boolean).join(" ");
  return [street, cityStatePostal].filter(Boolean).join(", ");
}

export function getCheckoutHref(
  quantity: number,
  product: SiteTemplateConfig["product"] = SITE_TEMPLATE.product,
): string {
  const safeQty = Math.max(1, Math.floor(quantity || 1));
  if (product.checkoutUrl.trim()) {
    return product.checkoutUrl.trim();
  }
  return `/checkout?productId=${encodeURIComponent(product.id)}&quantity=${safeQty}`;
}

export function qualifiesForFreeShipping(
  quantity: number,
  offer: FreeShippingOfferConfig = SITE_TEMPLATE.product.freeShippingOffer,
): boolean {
  return offer.enabled && quantity >= offer.minUnits;
}

export function calculateShippingCost(
  quantity: number,
  offer: FreeShippingOfferConfig = SITE_TEMPLATE.product.freeShippingOffer,
): number {
  return qualifiesForFreeShipping(quantity, offer) ? 0 : offer.standardShippingRate;
}

export function getThemeCssVars(
  theme: SiteThemeConfig = SITE_TEMPLATE.theme,
): Record<string, string> {
  return {
    "--ink": theme.ink,
    "--muted": theme.muted,
    "--line": theme.line,
    "--paper": theme.paper,
    "--soft": theme.soft,
    "--orange": theme.accent,
    "--green": theme.success,
    "--announcement-bg": theme.announcementBg,
    "--star-color": theme.starColor,
  };
}
