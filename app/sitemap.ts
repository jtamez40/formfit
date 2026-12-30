import type { MetadataRoute } from "next";
import { lastModifiedFor } from "@/lib/page-dates";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: lastModifiedFor(
        [
          "app/page.tsx",
          "app/layout.tsx",
          "app/components/FAQSection.tsx",
          "app/components/ReviewSection.tsx",
          "public/data/cap-reviews.json",
        ],
        "2026-10-29",
      ),
    },
  ];
}
