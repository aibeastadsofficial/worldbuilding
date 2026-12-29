import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/contact";
import { SERVICES } from "@/data/worldbuilding";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.siteUrl || "https://example.invalid";
  const routes = [
    "",
    "/services",
    ...SERVICES.map((s) => `/services/${s.slug}`),
    "/concepts",
    "/about",
    "/start",
    "/privacy",
  ];

  return routes.map((route) => ({
    url: `${base}${route || "/"}`,
    lastModified: new Date("2026-12-29"),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : route.startsWith("/services") ? 0.85 : 0.7,
  }));
}
