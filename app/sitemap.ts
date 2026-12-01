import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://firstpagelegal.com/", changeFrequency: "weekly", priority: 1 },
    {
      url: "https://firstpagelegal.com/frequently-asked-questions",
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
