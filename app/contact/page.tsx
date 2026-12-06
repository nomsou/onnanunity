import type { Metadata } from "next";
import ContactSection from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Onnan Unity about our residential developments, commercial properties or engineering and construction services.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Us - Onnan Unity",
    description:
      "Contact Onnan Unity about our residential developments, commercial properties or engineering and construction services.",
    url: "/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <div className="bg-luxury-charcoal min-h-screen pt-28 md:pt-36">
      <ContactSection />
    </div>
  );
}
