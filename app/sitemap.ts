import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/terms", "/privacy-policy", "/refund-policy"];

  return routes.map((route) => ({
    url: `${SITE_CONFIG.domain}${route}`,
    lastModified: new Date("2026-12-15"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
