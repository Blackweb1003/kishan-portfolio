import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { siteOrigin } from "./site-config";

export function pageMetadata(title: string, description: string, path: `/${string}`): Metadata {
  const url = siteOrigin && new URL(path, siteOrigin);

  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type: "website",
      title,
      description,
      siteName: `${profile.displayName}’s Portfolio`,
      url: url || undefined,
      images: siteOrigin ? [{
        url: new URL("/social/portfolio.png", siteOrigin),
        width: 1200,
        height: 630,
        alt: `${profile.displayName}, ${profile.title}`,
      }] : undefined,
    },
  };
}
