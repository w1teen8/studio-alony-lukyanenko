import type { MetadataRoute } from "next";

const siteUrl = "https://w1teen8.github.io/studio-alony-lukyanenko";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
