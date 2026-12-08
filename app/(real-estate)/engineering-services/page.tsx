import EngineeringServicesContent from "@/components/engineering/EngineeringServicesContent";
import { pageMeta, services } from "@/lib/company";
export const metadata = pageMeta(
  "Engineering services",
  services[0].description,
  services[0].href,
  services[0].image,
);
export default function Page() {
  return <EngineeringServicesContent kind="engineering" />;
}
