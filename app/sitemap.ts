import type { MetadataRoute } from "next";

const siteUrl = "https://w1teen8.github.io/studio-alony-lukyanenko";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
