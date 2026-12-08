import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { OrganizationSchema } from "@/components/shared/StructuredData";
import { Analytics } from "@vercel/analytics/next";
import { pageMeta } from "@/lib/company";

const title = "Onnan Unity – Engineering, Construction and Real Estate";
export const metadata: Metadata = {
  ...pageMeta(
    title,
    "Nigerian engineering and construction company established in 1999, with residential and commercial developments in Abuja.",
    "/",
    "/images/brand/share.jpg",
  ),
  metadataBase: new URL("https://www.onnanunity.com"),
  title: { default: title, template: "%s – Onnan Unity" },
  icons: { icon: "/favicon.ico" },
  other: { "page-type": "service", "site-kind": "other" },
};
export const viewport: Viewport = { themeColor: "#603030" };
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-GB"
      data-type="service"
      data-radius="sharp"
      data-buttons="solid"
      data-motion
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)",
          }}
        />
        <link
          rel="preload"
          href="/fonts/instrument-sans-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
      </head>
      <body>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <OrganizationSchema />
        <SmoothScroll>
          <Navbar />
          <main id="content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </SmoothScroll>
        {(process.env.VERCEL === "1" ||
          process.env.NEXT_PUBLIC_VERCEL_ANALYTICS_ID) && <Analytics />}
      </body>
    </html>
  );
}
