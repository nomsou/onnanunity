/**
 * Central data model for Onnan Unity developments.
 *
 * The model supports residential apartments, detached villas, terrace houses,
 * mixed-use developments and commercial properties. All specification fields
 * are optional - information that is not documented is simply omitted from the
 * public-facing website rather than filled with default or invented values.
 */

export type DevelopmentCategory =
  | "Residential Development"
  | "Commercial Development"
  | "Mixed-Use Development";

/** Standardised development statuses (corporate "Ongoing" maps to "Under Construction"). */
export type DevelopmentStatus = "Planned" | "Under Construction" | "Completed";

export type PropertyKind =
  | "Apartment"
  | "Villa"
  | "Terrace"
  | "Mixed-Use"
  | "Commercial";

/**
 * A specification value may be a single documented figure or a range.
 * `{ min: 21 }` renders as "From 21 m²", `{ min: 150, max: 200 }` as "150-200 m²".
 */
export type SpecValue = number | { min?: number; max?: number };

/** Specifications for one unit configuration (or the single house type of a development). */
export interface UnitSpecification {
  /** Display name of the unit configuration, e.g. "Two-Bedroom Apartments". */
  name: string;
  bedrooms?: number;
  floorArea?: SpecValue;
  bedroomSizes?: SpecValue;
  /** Bathroom count - only shown when explicitly documented. */
  bathrooms?: number;
  /** Living room count - only shown when explicitly documented. */
  livingRooms?: number;
  livingRoomSizes?: SpecValue;
  familyLounge?: SpecValue;
  kitchenArea?: SpecValue;
  utilityArea?: SpecValue;
  pantryArea?: SpecValue;
  /** Maid's room area - dimensions only; counts are not documented and are not inferred. */
  maidsRoomArea?: SpecValue;
  balconyArea?: SpecValue;
  terraceArea?: SpecValue;
}

/** Keys map to Lucide icons in components/property/icons.tsx. */
export type AmenityKey =
  | "concierge"
  | "security"
  | "doorman"
  | "residents-lounge"
  | "private-dining"
  | "pool"
  | "gym"
  | "wellness-spa"
  | "valet"
  | "garden"
  | "private-balconies"
  | "penthouse-terrace"
  | "rooftop-terrace"
  | "upper-terrace"
  | "terrace-plunge-pool"
  | "backup-power"
  | "smart-systems"
  | "parking";

/** Keys map to Lucide icons in components/property/icons.tsx. */
export type SummaryIconKey = "area" | "bedrooms" | "units" | "status" | "type";

/** One homepage specification chip, e.g. floor area or unit types. */
export interface SummaryChip {
  icon: SummaryIconKey;
  label: string;
}

export interface PropertySeo {
  title: string;
  description: string;
}

export interface Property {
  id: string;
  slug: string;
  name: string;
  /** Short homepage tagline (separate field from the details-page overview). */
  tagline: string;
  /** Property overview shown on the dedicated details page. */
  overview: string;
  category: DevelopmentCategory;
  propertyType: PropertyKind;
  /** Display location, e.g. "Maitama, Abuja". */
  location: string;
  /** Short neighbourhood name used in small display contexts. */
  neighborhood: string;
  /** Documented plot address, e.g. "Plot 3381". */
  plotAddress?: string;
  /** Total development site area in m², where documented. */
  siteArea?: number;
  /** Individual residential plot area in m², where documented. */
  plotArea?: number;
  coverImage: string;
  /** Gallery images (excluding the cover image). */
  images: string[];
  /** Descriptive alternative text for gallery images. */
  imageAlt?: string;
  status: DevelopmentStatus;
  /** Additional construction-stage context, e.g. "Finishing Stage". */
  constructionStage?: string;
  /** Confirmed completion year - never inferred from an expected date. */
  completionYear?: number;
  /** Documented expected completion year (not treated as completion). */
  expectedCompletionYear?: number;
  /** Unit configurations for apartment / multi-type developments. */
  unitMix?: string[];
  /** Per-unit specifications; one entry per unit configuration or house type. */
  specifications?: UnitSpecification[];
  /** Documented amenities (keys resolved to labels/icons in the presentation layer). */
  amenities?: AmenityKey[];
  /** Only set when an actual downloadable brochure exists. */
  brochureUrl?: string;
  seo: PropertySeo;
  /** Homepage specification chips (floor area, unit types, etc.). */
  homepageSummary?: SummaryChip[];
  /** Whether the development is presented in the homepage portfolio sequence. */
  isFeatured: boolean;
}

/** Legacy interfaces retained for unused components; kept to avoid unrelated breakage. */
export interface PropertyFeature {
  icon: string;
  title: string;
  description: string;
}

export interface ProximityStat {
  label: string;
  value: string;
}

export interface Testimonial {
  id: string;
  name: string;
  title?: string;
  image?: string;
  quote: string;
  rating?: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin?: string;
}

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
  url?: string;
}

export interface SiteStat {
  value: string;
  label: string;
}
