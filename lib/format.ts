import { SpecValue } from "@/types";

/**
 * Format a documented specification value for display.
 * A number renders as "340 m²", a range as "150-200 m²" (en dash),
 * a minimum-only value as "From 21 m²" and a maximum-only value as "Up to X m²".
 */
export function formatSpec(value?: SpecValue): string | null {
  if (value === undefined || value === null) return null;
  if (typeof value === "number") return `${value} m²`;
  const { min, max } = value;
  if (min !== undefined && max !== undefined) return `${min}–${max} m²`;
  if (min !== undefined) return `From ${min} m²`;
  if (max !== undefined) return `Up to ${max} m²`;
  return null;
}

/** Full image list for a property gallery: cover image first, then gallery images. */
export function getPropertyImages(property: {
  coverImage: string;
  images: string[];
}): string[] {
  const all = [property.coverImage, ...property.images];
  // Deduplicate while preserving order (single-image collections should not
  // receive navigation controls or adjacent-image preloading).
  return [...new Set(all)];
}
