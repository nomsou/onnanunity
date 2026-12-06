import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CircleCheck,
  Download,
  HardHat,
  Mail,
  MapPin,
} from "lucide-react";
import type { Property, UnitSpecification } from "@/types";
import { formatSpec } from "@/lib/format";
import { SPEC_ICONS, getAmenityIcon, getAmenityLabel } from "@/components/property/icons";

/**
 * Content sections for the individual property details pages: overview, plot
 * size, unit mix, specifications, amenities, development status and the
 * enquiry CTAs. Rendered as a server component; a scoped client wrapper handles
 * entrance animations. Information comes exclusively from the central property data
 * source - undocumented specifications are omitted rather than filled.
 */

const GB_NUMBER = new Intl.NumberFormat("en-GB");

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div data-property-reveal className="flex items-center gap-3 mb-4">
      <span className="gold-rule" aria-hidden="true" />
      <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-medium">
        {children}
      </span>
    </div>
  );
}

function SpecRow({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
}) {
  const Icon = icon;
  return (
    <div data-property-reveal className="flex items-center justify-between gap-6 py-3 border-b border-border-custom/60">
      <span className="flex items-center gap-3 font-sans text-sm text-luxury-muted">
        {Icon && (
          <Icon
            size={15}
            className="text-luxury-gold shrink-0"
            aria-hidden="true"
          />
        )}
        {label}
      </span>
      <span className="font-sans text-sm text-luxury-cream text-right">
        {value}
      </span>
    </div>
  );
}

function SpecificationGroup({
  specification,
  single,
}: {
  specification: UnitSpecification;
  single: boolean;
}) {
  const rows: { label: string; value: string | null; icon?: React.ComponentType<{ size?: number; className?: string }> }[] = [
    { label: "Floor Area", value: formatSpec(specification.floorArea), icon: SPEC_ICONS.floorArea },
    {
      label: specification.bedrooms === 1 ? "Bedroom" : "Bedrooms",
      value: specification.bedrooms !== undefined ? String(specification.bedrooms) : null,
      icon: SPEC_ICONS.bedrooms,
    },
    { label: "Bedroom Sizes", value: formatSpec(specification.bedroomSizes), icon: SPEC_ICONS.bedrooms },
    {
      label: specification.bathrooms === 1 ? "Bathroom" : "Bathrooms",
      value: specification.bathrooms !== undefined ? String(specification.bathrooms) : null,
      icon: SPEC_ICONS.bathrooms,
    },
    {
      label: specification.livingRooms === 1 ? "Living Room" : "Living Rooms",
      value: specification.livingRooms !== undefined ? String(specification.livingRooms) : null,
      icon: SPEC_ICONS.livingRooms,
    },
    { label: "Living Room Sizes", value: formatSpec(specification.livingRoomSizes), icon: SPEC_ICONS.livingRooms },
    { label: "Family Lounge", value: formatSpec(specification.familyLounge), icon: SPEC_ICONS.familyLounge },
    { label: "Kitchen", value: formatSpec(specification.kitchenArea), icon: SPEC_ICONS.kitchen },
    { label: "Utility Area", value: formatSpec(specification.utilityArea), icon: SPEC_ICONS.utility },
    { label: "Pantry Area", value: formatSpec(specification.pantryArea), icon: SPEC_ICONS.pantry },
    { label: "Maid's Room", value: formatSpec(specification.maidsRoomArea), icon: SPEC_ICONS.maidsRoom },
    { label: "Balcony Area", value: formatSpec(specification.balconyArea), icon: SPEC_ICONS.balcony },
    { label: "Terrace Area", value: formatSpec(specification.terraceArea), icon: SPEC_ICONS.terrace },
  ].filter((row) => row.value !== null);

  return (
    <div className={single ? "max-w-2xl" : ""}>
      {!single && (
        <h3 data-property-reveal className="font-display text-xl font-light text-luxury-cream mb-4">
          {specification.name}
        </h3>
      )}
      <dl>
        {rows.map((row) => (
          <SpecRow key={row.label} label={row.label} value={row.value ?? ""} icon={row.icon} />
        ))}
      </dl>
    </div>
  );
}

export default function PropertyDetail({ property }: { property: Property }) {
  const isCommercial = property.propertyType === "Commercial";
  const hasPlotInfo =
    property.plotAddress || property.siteArea || property.plotArea;
  const hasUnitMix = (property.unitMix?.length ?? 0) > 0;
  const specs = property.specifications ?? [];
  const hasSpecs = specs.length > 0;
  const amenities = property.amenities ?? [];

  const StatusIcon =
    property.status === "Completed"
      ? CircleCheck
      : property.status === "Planned"
        ? Building2
        : HardHat;

  const enquiryCopy = isCommercial
    ? "Contact our team for further information about this development."
    : "Contact our team for further information, availability or to arrange a private viewing.";

  return (
    <>
      {/* Overview */}
      <section className="py-20 md:py-24 px-6 md:px-12 lg:px-20">
        <div className="max-w-site mx-auto">
          <SectionLabel>Overview</SectionLabel>
          <p data-property-reveal className="font-sans text-base md:text-lg text-luxury-muted leading-relaxed max-w-2xl">
            {property.overview}
          </p>
        </div>
      </section>

      {/* Property Details */}
      {(hasPlotInfo || hasUnitMix || hasSpecs) && (
        <section
          className="py-20 md:py-24 px-6 md:px-12 lg:px-20 bg-luxury-charcoal2 border-y border-border-custom/40 scroll-mt-24"
          id="property-details"
        >
          <div className="max-w-site mx-auto">
            <SectionLabel>Property Details</SectionLabel>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-4 flex flex-col gap-10">
                {hasPlotInfo && (
                  <div>
                    <h3 data-property-reveal className="font-display text-xl font-light text-luxury-cream mb-4">
                      Plot Size
                    </h3>
                    {property.plotAddress && (
                      <p data-property-reveal className="flex items-center gap-2 font-sans text-sm text-luxury-muted mb-3">
                        <MapPin
                          size={15}
                          className="text-luxury-gold shrink-0"
                          aria-hidden="true"
                        />
                        {property.plotAddress}, {property.location}
                      </p>
                    )}
                    <dl>
                      {property.siteArea !== undefined && (
                        <SpecRow
                          label="Total development site area"
                          value={`${GB_NUMBER.format(property.siteArea)} m²`}
                          icon={SPEC_ICONS.site}
                        />
                      )}
                      {property.plotArea !== undefined && (
                        <SpecRow
                          label="Individual plot size"
                          value={`${GB_NUMBER.format(property.plotArea)} m²`}
                          icon={SPEC_ICONS.plot}
                        />
                      )}
                    </dl>
                  </div>
                )}

                {hasUnitMix && (
                  <div>
                    <h3 data-property-reveal className="font-display text-xl font-light text-luxury-cream mb-4">
                      Unit Mix
                    </h3>
                    <ul data-property-reveal-group className="flex flex-wrap gap-2.5">
                      {property.unitMix!.map((unit) => (
                        <li
                          key={unit}
                          className="border border-border-custom px-4 py-2 font-sans text-xs text-luxury-muted tracking-wide"
                        >
                          {unit}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {hasSpecs && (
                <div className="lg:col-span-8">
                  <h3 data-property-reveal className="font-display text-xl font-light text-luxury-cream mb-4">
                    Property Specifications
                  </h3>
                  {specs.length === 1 ? (
                    <SpecificationGroup
                      specification={specs[0]}
                      single
                    />
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
                      {specs.map((specification) => (
                        <SpecificationGroup
                          key={specification.name}
                          specification={specification}
                          single={false}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Key Amenities */}
      {amenities.length > 0 && (
        <section className="py-20 md:py-24 px-6 md:px-12 lg:px-20 scroll-mt-24" id="amenities">
          <div className="max-w-site mx-auto">
            <SectionLabel>Key Amenities</SectionLabel>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-5 max-w-4xl">
              {amenities.map((key) => {
                const Icon = getAmenityIcon(key);
                return (
                  <li
                    data-property-reveal
                    key={key}
                    className="flex items-center gap-3 font-sans text-sm text-luxury-muted"
                  >
                    <Icon
                      size={16}
                      className="text-luxury-gold shrink-0"
                      aria-hidden="true"
                    />
                    {getAmenityLabel(key)}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* Development Status */}
      <section className="pb-20 md:pb-24 px-6 md:px-12 lg:px-20">
        <div className="max-w-site mx-auto">
          <SectionLabel>Development Status</SectionLabel>
          <div data-property-reveal-group className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <span className="flex items-center gap-3 font-sans text-sm text-luxury-cream">
              <StatusIcon
                size={16}
                className="text-luxury-gold shrink-0"
                aria-hidden="true"
              />
              {property.status}
            </span>
            {property.constructionStage && (
              <span className="font-sans text-sm text-luxury-muted">
                {property.constructionStage}
              </span>
            )}
            {property.completionYear !== undefined && (
              <span className="font-sans text-sm text-luxury-muted">
                Completed in {property.completionYear}
              </span>
            )}
            {property.expectedCompletionYear !== undefined &&
              property.status !== "Completed" && (
                <span className="font-sans text-sm text-luxury-muted">
                  Expected completion in {property.expectedCompletionYear}
                </span>
              )}
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section className="py-20 md:py-24 px-6 md:px-12 lg:px-20 bg-luxury-charcoal2 border-t border-border-custom/40">
        <div className="max-w-site mx-auto text-center flex flex-col items-center">
          <h2 data-property-reveal className="font-display font-light text-3xl md:text-4xl text-luxury-cream mb-4">
            Interested in this development?
          </h2>
          <p data-property-reveal className="font-sans text-sm md:text-base text-luxury-muted leading-relaxed max-w-xl mb-10">
            {enquiryCopy}
          </p>
          <div data-property-reveal-group className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href={`/contact?development=${property.slug}`}
              className="inline-flex items-center gap-2 bg-luxury-gold text-luxury-charcoal font-sans font-medium tracking-widest uppercase text-xs px-8 py-4 hover:bg-luxury-gold2 transition-all duration-300"
            >
              <Mail size={14} aria-hidden="true" />
              <span>Contact Us</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            {property.brochureUrl && (
              <a
                href={property.brochureUrl}
                download
                className="inline-flex items-center gap-2 border border-luxury-gold text-luxury-gold font-sans font-medium tracking-widest uppercase text-xs px-8 py-4 hover:bg-luxury-gold hover:text-white transition-all duration-300"
              >
                <Download size={14} aria-hidden="true" />
                <span>Download Brochure</span>
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
