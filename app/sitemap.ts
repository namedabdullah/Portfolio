import type { MetadataRoute } from "next";
import { siteConfig } from "@/constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Single-page portfolio: the home route is the only indexable URL.
  return [
    {
      url: siteConfig.url,
      lastModified: new Date("2026-06-27"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
