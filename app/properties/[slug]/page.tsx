import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PropertyGallery from "./PropertyGallery";
import PropertyDetail from "@/components/property/PropertyDetail";
import Link from "next/link";
import { Building2, MapPin, ArrowLeft, HardHat, CircleCheck } from "lucide-react";
import { Label } from "@/components/layout/Editorial";
import { getPropertyBySlug, properties } from "@/lib/properties";

const SITE_URL = "https://www.onnanunity.com";

/**
 * Reusable dynamic route for all individual property details pages. Every
 * development in the central property data source receives a page rendered
 * from this single template - no hardcoded per-property implementations.
 */

export const dynamicParams = false;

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
    twitter: {
      card: "summary_large_image",
      title: property.seo.title,
      description: property.seo.description,
      images: [property.coverImage],
    },
    openGraph: {
      title: property.seo.title,
      description: property.seo.description,
      url: `/properties/${property.slug}`,
      type: "website",
      images: [
        { url: property.coverImage, alt: property.imageAlt ?? property.name },
      ],
    },
  };
}

export default function PropertyPage({ params }: { params: { slug: string } }) {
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
        item: `${SITE_URL}/projects`,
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
      <section className="pagehead detail-head" data-enter>
        <div className="wrap">
          <Link className="back" href="/projects">
            <ArrowLeft size={17} aria-hidden />
            All developments
          </Link>
          <Label icon={Building2}>{property.category}</Label>
          <h1>{property.name}</h1>
          <div className="detail-place">
            <span>
              <MapPin size={18} aria-hidden />
              {property.location}
            </span>
            <span>
              {property.status === "Completed" ? (
                <CircleCheck size={18} aria-hidden />
              ) : (
                <HardHat size={18} aria-hidden />
              )}
              {property.status}
            </span>
          </div>
        </div>
      </section>
      <PropertyGallery property={property} />
      <PropertyDetail property={property} />
    </>
  );
}
