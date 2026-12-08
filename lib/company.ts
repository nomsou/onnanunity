import type { Metadata } from "next";

export const services = [
  {
    name: "Engineering",
    href: "/engineering-services",
    image: "/images/corporate/engineering-517.webp",
    alt: "Engineers reviewing a drawing on site",
    description:
      "Civil engineering, infrastructure and specialist engineering works.",
  },
  {
    name: "Construction",
    href: "/construction",
    image: "/images/corporate/construction-548.webp",
    alt: "Tower cranes above concrete construction works",
    description:
      "Building construction, structural works and project delivery.",
  },
  {
    name: "Real estate development",
    href: "/real-estate",
    image: "/images/properties/ganges-heights/ganges-heights-2.webp",
    alt: "Architectural visualisation of Ganges Heights",
    description: "Residential, commercial and mixed-use developments in Abuja.",
  },
] as const;
export const navigation = [
  ["About", "/about"],
  ["Engineering", services[0].href],
  ["Construction", services[1].href],
  ["Real Estate", services[2].href],
  ["Projects", "/projects"],
  ["Contact", "/contact"],
] as const;

export function pageMeta(
  title: string,
  description: string,
  path: string,
  image: string = services[1].image,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Onnan Unity",
      title,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
