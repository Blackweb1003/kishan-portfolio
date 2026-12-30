import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { siteOrigin } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];

  return ["/", ...projects.map(({ slug }) => `/projects/${slug}`)].map((path) => ({
    url: new URL(path, siteOrigin).href,
  }));
}
