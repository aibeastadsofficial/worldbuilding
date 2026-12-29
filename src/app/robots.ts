import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/contact";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(SITE_CONFIG.siteUrl ? { sitemap: `${SITE_CONFIG.siteUrl}/sitemap.xml` } : {}),
  };
}
