import {
  Armchair,
  Bath,
  BedDouble,
  Building2,
  Car,
  CircleCheck,
  ConciergeBell,
  CookingPot,
  DoorOpen,
  Dumbbell,
  Flower2,
  HardHat,
  LandPlot,
  MapPin,
  Maximize2,
  ShieldCheck,
  Smartphone,
  Sofa,
  Sun,
  Trees,
  Utensils,
  Waves,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { AmenityKey, SummaryIconKey } from "@/types";

/**
 * Central mapping of amenity and specification keys to Lucide icons and
 * labels, so iconography stays consistent across the homepage, property
 * details pages and any future components. Lucide icons render in both
 * server and client components.
 */

export const AMENITY_LABELS: Record<AmenityKey, string> = {
  concierge: "24-hour concierge",
  security: "24-hour security",
  doorman: "Doorman and porter services",
  "residents-lounge": "Residents' lounge",
  "private-dining": "Private dining",
  pool: "Swimming pool",
  gym: "Gymnasium",
  "wellness-spa": "Wellness and spa facilities",
  valet: "Valet parking",
  garden: "Garden",
  "private-balconies": "Private balconies",
  "penthouse-terrace": "Penthouse terrace",
  "rooftop-terrace": "Rooftop terrace",
  "upper-terrace": "Upper-floor terrace",
  "terrace-plunge-pool": "Rooftop terrace with plunge pool",
  "backup-power": "Backup power",
  "smart-systems": "Smart control systems",
  parking: "Parking",
};

export const AMENITY_ICONS: Record<AmenityKey, LucideIcon> = {
  concierge: ConciergeBell,
  security: ShieldCheck,
  doorman: DoorOpen,
  "residents-lounge": Armchair,
  "private-dining": Utensils,
  pool: Waves,
  gym: Dumbbell,
  "wellness-spa": Flower2,
  valet: Car,
  garden: Trees,
  "private-balconies": Sun,
  "penthouse-terrace": Sun,
  "rooftop-terrace": Sun,
  "upper-terrace": Sun,
  "terrace-plunge-pool": Waves,
  "backup-power": Zap,
  "smart-systems": Smartphone,
  parking: Car,
};

export function getAmenityIcon(key: AmenityKey): LucideIcon {
  return AMENITY_ICONS[key] ?? Building2;
}

export function getAmenityLabel(key: AmenityKey): string {
  return AMENITY_LABELS[key] ?? key;
}

export const SUMMARY_ICONS: Record<SummaryIconKey, LucideIcon> = {
  area: Maximize2,
  bedrooms: BedDouble,
  units: Building2,
  status: CircleCheck,
  type: Building2,
};

/** Icons for the primary specification categories on property details pages. */
export const SPEC_ICONS = {
  floorArea: LandPlot,
  bedrooms: BedDouble,
  bathrooms: Bath,
  livingRooms: Sofa,
  familyLounge: Armchair,
  kitchen: CookingPot,
  maidsRoom: DoorOpen,
  utility: Smartphone,
  pantry: CookingPot,
  balcony: Sun,
  terrace: Sun,
  location: MapPin,
  status: HardHat,
  site: LandPlot,
  plot: LandPlot,
} as const;
