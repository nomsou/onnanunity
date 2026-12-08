import type { Property } from "@/types";

/**
 * Single source of truth for all Onnan Unity developments.
 *
 * Facts (locations, plot sizes, unit configurations, specifications, amenities,
 * statuses and completion years) come from the project specification document
 * and the March 2026 corporate profile. Editorial copy is supplied by the
 * project team and implemented verbatim.
 *
 * Specifications or amenities that are not documented are omitted - never
 * invented. See the implementation report for the full list of items awaiting
 * client confirmation.
 */
export const properties: Property[] = [
  // ============================================================
  // Anchor development - opening section of the homepage
  // ============================================================
  {
    id: "1",
    slug: "the-madeira",
    name: "The Madeira",
    tagline: "Hospitality-inspired residences in Maitama",
    overview:
      "The Madeira brings the comforts of hotel living to a collection of private apartments and penthouses in Maitama, Abuja. Expansive glazing, glass-fronted balconies and generous penthouse terraces give the development its contemporary character. Residents will have access to dedicated concierge services, private dining and wellness facilities.",
    category: "Mixed-Use Development",
    propertyType: "Mixed-Use",
    location: "Maitama, Abuja",
    neighborhood: "Maitama",
    plotAddress: "Plot 3381",
    siteArea: 5000,
    coverImage: "/images/properties/the-madeira/the-madeira-1.webp",
    images: [
      "/images/properties/the-madeira/the-madeira-2.webp",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=1920&q=80",
      "https://images.unsplash.com/photo-1618220179428-22790b461013?w=1920&q=80",
    ],
    imageAlt: "The Madeira, hospitality-inspired residences in Maitama, Abuja",
    status: "Under Construction",
    unitMix: [
      "Two-bedroom apartments",
      "Three-bedroom apartments",
      "Penthouses",
    ],
    specifications: [
      {
        name: "Two-Bedroom Apartments",
        bedrooms: 2,
        floorArea: { min: 150, max: 200 },
        bedroomSizes: { min: 24, max: 48 },
        livingRoomSizes: { min: 48, max: 59 },
        utilityArea: { min: 6, max: 11 },
        balconyArea: { min: 11, max: 24 },
      },
      {
        name: "Three-Bedroom Apartments",
        bedrooms: 3,
        floorArea: { min: 240, max: 260 },
        bedroomSizes: { min: 22, max: 55 },
        livingRoomSizes: { min: 64, max: 68 },
        utilityArea: { min: 6, max: 11 },
        balconyArea: { min: 16, max: 20 },
      },
      {
        // Penthouse bedroom count is not documented and is not inferred.
        name: "Penthouses",
        floorArea: { min: 725, max: 777 },
        bedroomSizes: { min: 37, max: 77 },
        livingRoomSizes: { min: 58, max: 96 },
        maidsRoomArea: 12,
        pantryArea: { min: 6, max: 16 },
        terraceArea: { min: 201, max: 245 },
      },
    ],
    amenities: [
      "concierge",
      "security",
      "doorman",
      "residents-lounge",
      "private-dining",
      "pool",
      "gym",
      "wellness-spa",
      "valet",
      "garden",
      "private-balconies",
      "terrace-plunge-pool",
      "backup-power",
      "smart-systems",
    ],
    seo: {
      title: "The Madeira, Maitama - Onnan Unity",
      description:
        "Discover The Madeira, a collection of two- and three-bedroom apartments and penthouses with hospitality-inspired residential services in Maitama, Abuja.",
    },
    isFeatured: false,
  },

  // ============================================================
  // Homepage portfolio sequence (existing order preserved)
  // ============================================================
  {
    id: "2",
    slug: "askia-i",
    name: "Askia Villas I",
    tagline: "Four private residences in Katampe Extension",
    overview:
      "Set within a 3,400 m² site in Katampe Extension, Askia Villas I comprises four five-bedroom detached residences. Each home provides separate reception and family living areas, staff accommodation and a private rooftop terrace.",
    category: "Residential Development",
    propertyType: "Villa",
    location: "Katampe Extension, Abuja",
    neighborhood: "Katampe Extension",
    plotAddress: "Plot 9",
    siteArea: 3400,
    plotArea: 800,
    coverImage: "/images/properties/askia-i/askia-i-1.webp",
    images: [
      "/images/properties/askia-i/askia-i-2.webp",
      "/images/properties/askia-i/askia-i-3.webp",
      "/images/properties/askia-i/askia-i-4.webp",
      "/images/properties/askia-i/askia-i-5.webp",
      "/images/properties/askia-i/askia-i-6.webp",
      "/images/properties/askia-i/askia-i-7.webp",
    ],
    imageAlt:
      "Askia Villas I, five-bedroom detached residences in Katampe Extension, Abuja",
    status: "Completed",
    completionYear: 2020,
    specifications: [
      {
        name: "Five-Bedroom Detached Houses",
        bedrooms: 5,
        floorArea: 430,
        bedroomSizes: { min: 17, max: 58 },
        livingRoomSizes: 60,
        familyLounge: 20,
        kitchenArea: 32,
        maidsRoomArea: 19,
        terraceArea: 44,
      },
    ],
    amenities: ["security", "parking", "rooftop-terrace", "backup-power"],
    seo: {
      title: "Askia Villas I, Katampe Extension - Onnan Unity",
      description:
        "Explore Askia Villas I, a collection of four five-bedroom detached residences with private rooftop terraces in Katampe Extension, Abuja.",
    },
    homepageSummary: [
      { icon: "area", label: "430 m²" },
      { icon: "bedrooms", label: "Five bedrooms" },
    ],
    isFeatured: true,
  },
  {
    id: "3",
    slug: "askia-ii",
    name: "Askia Villas II",
    tagline: "A collection of four family terraces",
    overview:
      "Askia Villas II is a collection of four five-bedroom terrace houses in Katampe Extension, Abuja. Arranged across a 1,200 m² site, the homes feature generous living areas, separate family lounges and private rooftop terraces.",
    category: "Residential Development",
    propertyType: "Terrace",
    location: "Katampe Extension, Abuja",
    neighborhood: "Katampe Extension",
    plotAddress: "Plot 1125",
    siteArea: 1200,
    coverImage: "/images/properties/askia-ii/askia-ii-1.webp",
    images: [
      "/images/properties/askia-ii/askia-ii-2.webp",
      "/images/properties/askia-ii/askia-ii-3.webp",
      "/images/properties/askia-ii/askia-ii-4.webp",
      "/images/properties/askia-ii/askia-ii-5.webp",
      "/images/properties/askia-ii/askia-ii-6.webp",
      "/images/properties/askia-ii/askia-ii-7.webp",
    ],
    imageAlt:
      "Askia Villas II, five-bedroom terrace homes in Katampe Extension, Abuja",
    // Completion year is incomplete in the corporate profile ("202") - not displayed until confirmed.
    status: "Completed",
    specifications: [
      {
        name: "Five-Bedroom Terrace Houses",
        bedrooms: 5,
        floorArea: 368,
        bedroomSizes: { min: 16, max: 44 },
        livingRoomSizes: 50,
        familyLounge: 20,
        kitchenArea: 32,
        maidsRoomArea: 12,
        terraceArea: 44,
      },
    ],
    amenities: ["security", "parking", "rooftop-terrace", "backup-power"],
    seo: {
      title: "Askia Villas II, Katampe Extension - Onnan Unity",
      description:
        "Discover four five-bedroom terrace homes with separate family lounges and private rooftop terraces in Katampe Extension, Abuja.",
    },
    homepageSummary: [
      { icon: "area", label: "368 m²" },
      { icon: "bedrooms", label: "Five bedrooms" },
    ],
    isFeatured: true,
  },
  {
    id: "4",
    slug: "gana-villas",
    name: "Gana Villas",
    tagline: "Private residences in Katampe Extension",
    overview:
      "Gana Villas offers five-bedroom detached residences in Katampe Extension, with distinct spaces for entertaining and family life. The homes feature separate reception lounges, generous bedroom suites, garages and private terraces.",
    category: "Residential Development",
    propertyType: "Villa",
    location: "Katampe Extension, Abuja",
    neighborhood: "Katampe Extension",
    plotAddress: "Plot 153",
    // The source document references a 2,300 m² development site and a 700 m²
    // documented plot size; whether the latter is the individual residential
    // plot requires confirmation.
    siteArea: 2300,
    plotArea: 700,
    coverImage: "/images/properties/gana-villas/gana-villas-1.webp",
    images: ["/images/properties/gana-villas/gana-villas-2.webp"],
    imageAlt:
      "Gana Villas, five-bedroom detached residences in Katampe Extension, Abuja",
    status: "Completed",
    completionYear: 2022,
    specifications: [
      {
        name: "Five-Bedroom Detached Houses",
        bedrooms: 5,
        floorArea: 480,
        bedroomSizes: { min: 20, max: 65 },
        livingRoomSizes: 50,
        familyLounge: 25,
        kitchenArea: 25,
        maidsRoomArea: 10,
        terraceArea: 30,
      },
    ],
    amenities: ["security", "rooftop-terrace", "backup-power"],
    seo: {
      title: "Gana Villas, Katampe Extension - Onnan Unity",
      description:
        "Explore Gana Villas, a development of five-bedroom detached homes with separate family and reception areas in Katampe Extension, Abuja.",
    },
    homepageSummary: [
      { icon: "area", label: "480 m²" },
      { icon: "bedrooms", label: "Five bedrooms" },
    ],
    isFeatured: true,
  },
  {
    id: "5",
    slug: "mansa-villas",
    name: "Mansa Villas",
    tagline: "Six detached family residences",
    overview:
      "Occupying a 4,500 m² site in Katampe Extension, Mansa Villas comprises six detached five-bedroom homes. Each residence offers 480 m² of floor space, with separate family living areas, staff accommodation and a generous rooftop terrace.",
    category: "Residential Development",
    propertyType: "Villa",
    location: "Katampe Extension, Abuja",
    neighborhood: "Katampe Extension",
    plotAddress: "Plot 52",
    siteArea: 4500,
    plotArea: 700,
    coverImage: "/images/properties/mansa-villas/mansa-villas-1.webp",
    images: [
      "/images/properties/mansa-villas/mansa-villas-2.webp",
      "/images/properties/mansa-villas/mansa-villas-3.webp",
      "/images/properties/mansa-villas/mansa-villas-4.webp",
      "/images/properties/mansa-villas/mansa-villas-5.webp",
      "/images/properties/mansa-villas/mansa-villas-6.webp",
    ],
    imageAlt:
      "Mansa Villas, five-bedroom detached residences in Katampe Extension, Abuja",
    status: "Completed",
    completionYear: 2022,
    specifications: [
      {
        name: "Five-Bedroom Detached Houses",
        bedrooms: 5,
        floorArea: 480,
        bedroomSizes: { min: 32, max: 65 },
        livingRoomSizes: 50,
        familyLounge: 20,
        kitchenArea: 32,
        maidsRoomArea: 12,
        terraceArea: 44,
      },
    ],
    amenities: ["security", "parking", "rooftop-terrace", "backup-power"],
    seo: {
      title: "Mansa Villas, Katampe Extension - Onnan Unity",
      description:
        "Discover six five-bedroom detached residences with generous interiors and rooftop terraces in Katampe Extension, Abuja.",
    },
    homepageSummary: [
      { icon: "area", label: "480 m²" },
      { icon: "bedrooms", label: "Five bedrooms" },
    ],
    isFeatured: true,
  },
  {
    id: "6",
    slug: "samori-villas",
    name: "Samori Villas",
    tagline: "Seven residences within a private estate",
    overview:
      "Samori Villas is a private collection of seven contemporary detached residences in Katampe Extension. Generously proportioned interiors, separate family lounges and rooftop terraces provide space for everyday living and entertaining.",
    category: "Residential Development",
    propertyType: "Villa",
    location: "Katampe Extension, Abuja",
    neighborhood: "Katampe Extension",
    plotAddress: "Plot 844",
    // 650 m² is the documented plot size; the interpretation as the individual
    // residential plot is consistent with the project specification but is
    // flagged for confirmation.
    plotArea: 650,
    coverImage: "/images/properties/samori-villas/samori-villas-1.webp",
    images: [
      "/images/properties/samori-villas/samori-villas-2.webp",
      "/images/properties/samori-villas/samori-villas-3.webp",
      "/images/properties/samori-villas/samori-villas-4.webp",
      "/images/properties/samori-villas/samori-villas-5.webp",
    ],
    imageAlt:
      "Samori Villas, seven contemporary detached residences in Katampe Extension, Abuja",
    status: "Completed",
    completionYear: 2023,
    specifications: [
      {
        name: "Five-Bedroom Detached Houses",
        bedrooms: 5,
        floorArea: 450,
        bedroomSizes: { min: 20, max: 65 },
        livingRoomSizes: 52,
        familyLounge: 45,
        kitchenArea: 30,
        maidsRoomArea: 12,
        terraceArea: 38,
      },
    ],
    amenities: ["security", "parking", "rooftop-terrace", "backup-power"],
    seo: {
      title: "Samori Villas, Katampe Extension - Onnan Unity",
      description:
        "Explore Samori Villas, a private collection of seven five-bedroom detached homes in Katampe Extension, Abuja.",
    },
    homepageSummary: [
      { icon: "area", label: "450 m²" },
      { icon: "bedrooms", label: "Five bedrooms" },
    ],
    isFeatured: true,
  },
  {
    id: "7",
    slug: "sonni-villas",
    name: "Sonni Villas",
    tagline: "Residential development in Katampe Extension",
    overview:
      "Completed in 2023, Sonni Villas forms part of Onnan Unity's residential portfolio in Katampe Extension, Abuja.",
    category: "Residential Development",
    propertyType: "Villa",
    location: "Katampe Extension, Abuja",
    neighborhood: "Katampe Extension",
    coverImage: "/images/properties/sonni-villas/sonni-villas-1.webp",
    images: [
      "/images/properties/sonni-villas/sonni-villas-2.webp",
      "/images/properties/sonni-villas/sonni-villas-3.webp",
      "/images/properties/sonni-villas/sonni-villas-4.webp",
    ],
    imageAlt:
      "Sonni Villas, a residential development in Katampe Extension, Abuja",
    status: "Completed",
    completionYear: 2023,
    // Further specifications, plot size and amenities require confirmation
    // and are intentionally omitted.
    seo: {
      title: "Sonni Villas, Katampe Extension - Onnan Unity",
      description:
        "Explore Sonni Villas, a residential development completed in 2023 in Katampe Extension, Abuja.",
    },
    homepageSummary: [{ icon: "status", label: "Completed in 2023" }],
    isFeatured: true,
  },
  {
    id: "8",
    slug: "embee-terraces",
    name: "Embee Terraces",
    tagline: "Contemporary family terraces in Jahi",
    overview:
      "Located in Jahi, Embee Terraces comprises five-bedroom family homes with generous interiors and private upper-floor terraces. Each residence offers 350 m² of floor space, including a separate family lounge and staff accommodation.",
    category: "Residential Development",
    propertyType: "Terrace",
    location: "Jahi, Abuja",
    neighborhood: "Jahi",
    plotAddress: "Plot 690",
    plotArea: 1500,
    coverImage: "/images/properties/embee-terraces/embee-terraces-1.webp",
    images: [
      "/images/properties/embee-terraces/embee-terraces-2.webp",
      "/images/properties/embee-terraces/embee-terraces-3.webp",
      "/images/properties/embee-terraces/embee-terraces-4.webp",
    ],
    imageAlt: "Embee Terraces, five-bedroom family homes in Jahi, Abuja",
    status: "Completed",
    completionYear: 2024,
    specifications: [
      {
        name: "Five-Bedroom Terrace Houses",
        bedrooms: 5,
        floorArea: 350,
        bedroomSizes: { min: 39, max: 50 },
        livingRoomSizes: 40,
        familyLounge: 25,
        kitchenArea: 20,
        maidsRoomArea: 9,
        terraceArea: 15,
      },
    ],
    amenities: ["security", "parking", "upper-terrace", "backup-power"],
    seo: {
      title: "Embee Terraces, Jahi - Onnan Unity",
      description:
        "Discover five-bedroom family terraces with generous living spaces and private upper-floor terraces in Jahi, Abuja.",
    },
    homepageSummary: [
      { icon: "area", label: "350 m²" },
      { icon: "bedrooms", label: "Five bedrooms" },
    ],
    isFeatured: true,
  },
  {
    id: "9",
    slug: "ganges-heights",
    name: "Ganges Heights",
    tagline: "Contemporary apartments in Maitama",
    overview:
      "Ganges Heights is a collection of two- and three-bedroom apartments in Maitama. Private balconies extend the living spaces outdoors, while a residents' lounge, swimming pool, wellness facilities and rooftop plunge pool form part of the development's shared amenities.",
    category: "Residential Development",
    propertyType: "Apartment",
    location: "Maitama, Abuja",
    neighborhood: "Maitama",
    plotAddress: "Plot 2805",
    plotArea: 1500,
    coverImage: "/images/properties/ganges-heights/ganges-heights-1.webp",
    images: [
      "/images/properties/ganges-heights/ganges-heights-2.webp",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80",
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1920&q=80",
    ],
    imageAlt: "Ganges Heights, contemporary apartments in Maitama, Abuja",
    status: "Under Construction",
    unitMix: ["Two-bedroom apartments", "Three-bedroom apartments"],
    specifications: [
      {
        name: "Two-Bedroom Apartments",
        bedrooms: 2,
        floorArea: 220,
        bedroomSizes: { min: 28, max: 48 },
        livingRoomSizes: 59,
        kitchenArea: { min: 21 },
      },
      {
        name: "Three-Bedroom Apartments",
        bedrooms: 3,
        floorArea: { min: 260, max: 265 },
        bedroomSizes: { min: 21, max: 40 },
        livingRoomSizes: { min: 65, max: 70 },
        kitchenArea: { min: 28, max: 30 },
        maidsRoomArea: { min: 10, max: 12 },
      },
    ],
    amenities: [
      "security",
      "residents-lounge",
      "pool",
      "gym",
      "wellness-spa",
      "parking",
      "garden",
      "private-balconies",
      "terrace-plunge-pool",
      "backup-power",
      "smart-systems",
    ],
    seo: {
      title: "Ganges Heights, Maitama - Onnan Unity",
      description:
        "Explore two- and three-bedroom apartments with private balconies, swimming pool and wellness facilities in Maitama, Abuja.",
    },
    homepageSummary: [
      { icon: "area", label: "220–265 m²" },
      { icon: "units", label: "Two- and three-bedroom apartments" },
    ],
    isFeatured: false,
  },
  {
    id: "10",
    slug: "bangui-place",
    name: "Bangui Place",
    tagline: "Commercial development in Wuse 2",
    overview:
      "Located in Wuse 2, Bangui Place is a commercial development in one of Abuja's established business districts.",
    category: "Commercial Development",
    propertyType: "Commercial",
    location: "Wuse 2, Abuja",
    neighborhood: "Wuse 2",
    coverImage: "/images/properties/bangui-place/bangui-place-1.webp",
    images: [
      "/images/properties/bangui-place/bangui-place-2.webp",
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1920&q=80",
      "https://images.unsplash.com/photo-1618220179428-22790b461013?w=1920&q=80",
    ],
    imageAlt: "Bangui Place, a commercial development in Wuse 2, Abuja",
    status: "Under Construction",
    // Commercial property specifications require confirmation; residential
    // figures from the legacy data have been removed.
    seo: {
      title: "Bangui Place, Wuse 2 - Onnan Unity",
      description:
        "Discover Bangui Place, Onnan Unity's commercial development in Wuse 2, Abuja.",
    },
    homepageSummary: [{ icon: "type", label: "Commercial development" }],
    isFeatured: false,
  },
  {
    id: "11",
    slug: "neo-classic-villas",
    name: "Neo-Classic Villas",
    tagline: "Residences inspired by classical architecture",
    overview:
      "Neo-Classic Villas is a residential development in Guzape, Abuja, drawing inspiration from classical architectural proportions and detailing.",
    category: "Residential Development",
    propertyType: "Villa",
    location: "Guzape, Abuja",
    neighborhood: "Guzape",
    coverImage:
      "/images/properties/neo-classic-villas/neo-classic-villas-1.webp",
    images: [
      "/images/properties/neo-classic-villas/neo-classic-villas-2.webp",
      "https://images.unsplash.com/photo-1618220179428-22790b461013?w=1920&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&q=80",
    ],
    imageAlt: "Neo-Classic Villas, a residential development in Guzape, Abuja",
    status: "Under Construction",
    // Further property specifications require confirmation and are omitted.
    seo: {
      title: "Neo-Classic Villas, Guzape - Onnan Unity",
      description:
        "Explore Neo-Classic Villas, a residential development inspired by classical architecture in Guzape, Abuja.",
    },
    isFeatured: false,
  },
  {
    id: "12",
    slug: "elbe-vista",
    name: "Elbe Vista",
    tagline: "A private collection of terraces and apartments",
    overview:
      "Elbe Vista brings together four-bedroom terraces, three-bedroom apartments and a penthouse within a private residential development in Maitama. Set on a 2,400 m² site, the residences offer generous living spaces, with the penthouse opening onto a 65 m² private terrace.",
    category: "Residential Development",
    propertyType: "Apartment",
    location: "Maitama, Abuja",
    neighborhood: "Maitama",
    plotAddress: "Plot 2565",
    plotArea: 2400,
    coverImage: "/images/properties/elbe-vista/elbe-vista-1.webp",
    images: [
      "/images/properties/elbe-vista/elbe-vista-2.webp",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80",
    ],
    imageAlt:
      "Elbe Vista, a private collection of terraces and apartments in Maitama, Abuja",
    status: "Under Construction",
    constructionStage: "Finishing Stage",
    expectedCompletionYear: 2026,
    unitMix: ["Four-bedroom terraces", "Three-bedroom apartments", "Penthouse"],
    specifications: [
      {
        name: "Four-Bedroom Terraces",
        bedrooms: 4,
        floorArea: 340,
        bedroomSizes: { min: 12, max: 36 },
        livingRoomSizes: 44,
        familyLounge: 23,
        kitchenArea: 29,
        maidsRoomArea: 10,
      },
      {
        name: "Three-Bedroom Apartments",
        bedrooms: 3,
        floorArea: 240,
        bedroomSizes: { min: 20, max: 46 },
        livingRoomSizes: 64,
        kitchenArea: 12,
      },
      {
        // Penthouse bedroom count is not documented and is not inferred.
        name: "Penthouse",
        floorArea: 385,
        bedroomSizes: { min: 20, max: 62 },
        livingRoomSizes: 64,
        kitchenArea: 12,
        terraceArea: 65,
      },
    ],
    amenities: [
      "security",
      "doorman",
      "parking",
      "garden",
      "penthouse-terrace",
      "backup-power",
      "smart-systems",
    ],
    seo: {
      title: "Elbe Vista, Maitama - Onnan Unity",
      description:
        "Discover Elbe Vista, a private collection of four-bedroom terraces, three-bedroom apartments and a penthouse in Maitama, Abuja.",
    },
    homepageSummary: [
      { icon: "area", label: "240–385 m²" },
      { icon: "units", label: "Apartments, terraces and penthouse" },
    ],
    isFeatured: false,
  },
  {
    id: "13",
    slug: "ziva-villas",
    name: "Ziva Villas",
    tagline: "Contemporary six-bedroom residences",
    overview:
      "Ziva Villas comprises detached six-bedroom homes in Katampe Extension. Spacious interiors, premium finishes and rooftop terraces define the residences, each offering 500 m² of floor space with separate family and reception areas.",
    category: "Residential Development",
    propertyType: "Villa",
    location: "Katampe Extension, Abuja",
    neighborhood: "Katampe Extension",
    plotAddress: "Plots 211/212",
    plotArea: 500,
    coverImage: "/images/properties/ziva-villas/ziva-villas-1.webp",
    images: [
      "/images/properties/ziva-villas/ziva-villas-2.webp",
      "https://images.unsplash.com/photo-1616137466211-f939a420be84?w=1920&q=80",
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1920&q=80",
    ],
    imageAlt:
      "Ziva Villas, six-bedroom detached residences in Katampe Extension, Abuja",
    status: "Under Construction",
    constructionStage: "Finishing Stage",
    expectedCompletionYear: 2026,
    specifications: [
      {
        name: "Six-Bedroom Detached Houses",
        bedrooms: 6,
        floorArea: 500,
        bedroomSizes: { min: 21, max: 65 },
        livingRoomSizes: 56,
        familyLounge: 28,
        kitchenArea: 29,
        maidsRoomArea: 11,
        terraceArea: 25,
      },
    ],
    amenities: ["security", "parking", "rooftop-terrace", "backup-power"],
    seo: {
      title: "Ziva Villas, Katampe Extension - Onnan Unity",
      description:
        "Explore six-bedroom detached residences with spacious interiors and rooftop terraces in Katampe Extension, Abuja.",
    },
    homepageSummary: [
      { icon: "area", label: "500 m²" },
      { icon: "bedrooms", label: "Six bedrooms" },
    ],
    isFeatured: false,
  },
];

/** The anchor development presented at the top of the homepage. */
export const ANCHOR_SLUG = "the-madeira";

export function getAnchorProperty(): Property {
  const anchor = properties.find((p) => p.slug === ANCHOR_SLUG);
  if (!anchor) {
    throw new Error("Anchor property is missing from the central data source");
  }
  return anchor;
}

export function getPortfolioProperties(): Property[] {
  return properties.filter((p) => p.slug !== ANCHOR_SLUG);
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}

export function getCompletedDevelopments(): Property[] {
  return properties.filter((p) => p.status === "Completed");
}

export function getOngoingDevelopments(): Property[] {
  return properties.filter((p) => p.status !== "Completed");
}
