import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { OrganizationSchema } from "@/components/shared/StructuredData";
import { Analytics } from "@vercel/analytics/next"

export const metadata: Metadata = {
  metadataBase: new URL("https://www.onnanunity.com"),
  // Individual pages set their own titles; property and engineering pages use
  // absolute titles so the template never duplicates the site suffix.
  title: {
    default: "Onnan Unity - Luxury Real Estate Developer in Abuja",
    template: "%s - Onnan Unity",
  },
  description:
    "Established in 1999, Onnan Unity develops premium apartments, villas and commercial properties in Abuja, with engineering and construction expertise across Nigeria.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Onnan Unity",
    url: "/",
    title: "Onnan Unity - Luxury Real Estate Developer in Abuja",
    description:
      "Established in 1999, Onnan Unity develops premium apartments, villas and commercial properties in Abuja, with engineering and construction expertise across Nigeria.",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Analytics />
        <OrganizationSchema />
        <SmoothScroll>
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
