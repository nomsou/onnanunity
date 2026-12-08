import EngineeringServicesContent from "@/components/engineering/EngineeringServicesContent";
import { pageMeta, services } from "@/lib/company";
export const metadata = pageMeta(
  "Construction",
  services[1].description,
  services[1].href,
  services[1].image,
);
export default function Page() {
  return <EngineeringServicesContent kind="construction" />;
}
