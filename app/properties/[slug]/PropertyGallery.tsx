import { photoDimensions } from "@/lib/photoDimensions";
import { getGalleryImage } from "@/lib/galleryImages";
import { getPropertyImages } from "@/lib/format";
import Gallery from "@/components/property/Gallery";
import type { Property } from "@/types";
const profilePhotos = new Set([
  "/images/properties/the-madeira/the-madeira-1.webp",
  "/images/properties/the-madeira/the-madeira-2.webp",
  "/images/properties/askia-i/askia-i-1.webp",
  "/images/properties/askia-ii/askia-ii-1.webp",
  "/images/properties/askia-ii/askia-ii-2.webp",
  "/images/properties/gana-villas/gana-villas-1.webp",
  "/images/properties/mansa-villas/mansa-villas-1.webp",
  "/images/properties/mansa-villas/mansa-villas-2.webp",
  "/images/properties/samori-villas/samori-villas-1.webp",
  "/images/properties/sonni-villas/sonni-villas-1.webp",
  "/images/properties/embee-terraces/embee-terraces-1.webp",
  "/images/properties/elbe-vista/elbe-vista-1.webp",
  "/images/properties/elbe-vista/elbe-vista-2.webp",
  "/images/properties/ziva-villas/ziva-villas-1.webp",
  "/images/properties/ziva-villas/ziva-villas-2.webp",
]);

export default function PropertyGallery({ property }: { property: Property }) {
  const frames = getPropertyImages(property).map((src, i) => {
    const stock = src.startsWith("https://images.unsplash.com/");
    const label = stock
      ? "Illustrative image · Unsplash"
      : !profilePhotos.has(src)
        ? "Architectural visualisation"
        : "Project photograph · Corporate profile";
    return {
      src,
      ...photoDimensions(src),
      delivery: getGalleryImage(src),
      alt: stock
        ? "Illustrative architecture or interiors, courtesy of Unsplash"
        : `${property.name}, ${label.toLowerCase()}, view ${i + 1}`,
    };
  });
  return <Gallery key={property.slug} frames={frames} />;
}
