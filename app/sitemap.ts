import type { MetadataRoute } from "next";
import { properties } from "@/lib/properties";

const SITE_URL = "https://www.onnanunity.com";

/** XML sitemap covering the homepage, engineering services, contact and all property details pages. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/engineering-services`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    ...properties.map((property) => ({
      url: `${SITE_URL}/properties/${property.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
