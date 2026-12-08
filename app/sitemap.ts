import type { MetadataRoute } from "next";
import { properties } from "@/lib/properties";
import { navigation } from "@/lib/company";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    ...navigation.map(([, url]) => url),
    ...properties.map((p) => `/properties/${p.slug}`),
  ].map((path) => ({
    url: `https://www.onnanunity.com${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
