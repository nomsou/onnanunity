import type { Metadata } from "next";
import EngineeringServicesContent from "@/components/engineering/EngineeringServicesContent";

export const metadata: Metadata = {
  title: { absolute: "Engineering & Construction Services - Onnan Unity" },
  description:
    "Civil engineering, construction and infrastructure services across Nigeria, including roads, bridges, dams, water transmission and building construction.",
  alternates: { canonical: "/engineering-services" },
  openGraph: {
    title: "Engineering & Construction Services - Onnan Unity",
    description:
      "Civil engineering, construction and infrastructure services across Nigeria, including roads, bridges, dams, water transmission and building construction.",
    url: "/engineering-services",
    type: "website",
  },
};

export default function EngineeringServicesPage() {
  return <EngineeringServicesContent />;
}
