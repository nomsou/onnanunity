import AnchorProjectSection from "@/components/sections/AnchorProjectSection";
import StatsDivider from "@/components/sections/StatsDivider";
import PropertiesSection from "@/components/sections/PropertiesSection";
import BrandStorySection from "@/components/sections/BrandstorySection";
import { getPortfolioProperties } from "@/lib/properties";

export default function Home() {
  const properties = getPortfolioProperties();
  const total = properties.length;

  return (
    <>
      <AnchorProjectSection />

      {/* Portfolio sequence - existing order preserved. The wrapper gives the
          navigation's Portfolio link a stable homepage anchor. */}
      <div id="portfolio">
        {properties.map((property, index) => (
          <div key={property.id}>
            <StatsDivider label={property.category} value={property.name} />
            <PropertiesSection property={property} index={index} total={total} />
          </div>
        ))}
      </div>

      <BrandStorySection />
    </>
  );
}
