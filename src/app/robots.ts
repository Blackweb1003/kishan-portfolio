import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    // Crawlers must be able to read the noindex header on previews.
    rules: { userAgent: "*", allow: "/" },
    sitemap: siteOrigin ? new URL("/sitemap.xml", siteOrigin).href : undefined,
  };
}
