import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Onnan Unity – Engineering and Construction",
    short_name: "Onnan Unity",
    start_url: "/",
    display: "standalone",
    description:
      "Engineering, construction and real estate development in Nigeria.",
    background_color: "#FAF9F6",
    theme_color: "#603030",
    icons: [
      { src: "/images/brand/logo.svg", sizes: "700x135", type: "image/svg+xml" },
    ],
  };
}
