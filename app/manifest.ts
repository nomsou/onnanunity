import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Onnan Unity - Luxury Real Estate Developer in Abuja",
    short_name: "Onnan Unity",
    description:
      "Established in 1999, Onnan Unity develops premium apartments, villas and commercial properties in Abuja, with engineering and construction expertise across Nigeria.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F6F2",
    theme_color: "#8B7A5C",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
