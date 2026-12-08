/**
 * Single organisation identity for the whole website (real estate and
 * engineering services are one company). Facts come from the corporate
 * profile; no registration badges or certifications are claimed here.
 */
export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Onnan Unity Co. Ltd.",
    url: "https://www.onnanunity.com",
    logo: "https://www.onnanunity.com/images/brand/logo.png",
    description:
      "Nigerian engineering, construction and real estate development company. Established in 1999, with a portfolio of residential, commercial and infrastructure projects across Nigeria.",
    foundingDate: "1999",
    address: {
      "@type": "PostalAddress",
      streetAddress: "2B Samuel A. Ogedengbe Crescent",
      addressLocality: "Jabi",
      addressRegion: "Abuja",
      addressCountry: "NG",
    },
    telephone: "+234-913-845-3033",
    email: "info@onnanunity.com",
    areaServed: "Nigeria",
    knowsAbout: [
      "Real estate development",
      "Civil engineering",
      "Building construction",
      "Road construction",
      "Water infrastructure",
    ],
    sameAs: [
      "https://www.instagram.com/onnanunityco",
      "https://www.linkedin.com/company/onnan-unity-company-limited/",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
