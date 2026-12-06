import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PropertyGallery from "./PropertyGallery";
import PropertyDetail from "@/components/property/PropertyDetail";
import PropertyDetailAnimations from "@/components/property/PropertyDetailAnimations";
import { getPropertyBySlug, properties } from "@/lib/properties";

const SITE_URL = "https://www.onnanunity.com";

/**
 * Reusable dynamic route for all individual property details pages. Every
 * development in the central property data source receives a page rendered
 * from this single template - no hardcoded per-property implementations.
 */

export function generateStaticParams(): { slug: string }[] {
  return properties.map((property) => ({ slug: property.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const property = getPropertyBySlug(params.slug);
  if (!property) return {};

  return {
    title: { absolute: property.seo.title },
    description: property.seo.description,
    alternates: { canonical: `/properties/${property.slug}` },
    openGraph: {
      title: property.seo.title,
      description: property.seo.description,
      url: `/properties/${property.slug}`,
      type: "website",
      images: [{ url: property.coverImage, alt: property.imageAlt ?? property.name }],
    },
  };
}

export default function PropertyPage({
  params,
}: {
  params: { slug: string };
}) {
  const property = getPropertyBySlug(params.slug);
  // Invalid property slugs return the existing 404 experience.
  if (!property) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Portfolio",
        item: `${SITE_URL}/#portfolio`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: property.name,
        item: `${SITE_URL}/properties/${property.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PropertyDetailAnimations key={property.slug}>
        <PropertyGallery property={property} />
        <PropertyDetail property={property} />
      </PropertyDetailAnimations>
    </>
  );
}
