import type { MetadataRoute } from "next";

const siteUrl = "https://studio-alony-lukyanenko.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
