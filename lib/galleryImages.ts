import variants from "./galleryImages.json";

interface GalleryImage {
  width: number;
  height: number;
  src: string;
  srcSet: string;
}

const images: Partial<Record<string, GalleryImage>> = variants;

export function getGalleryImage(src: string) {
  return images[src];
}
