import Portfolio from "@/components/sections/Portfolio";
import { pageMeta } from "@/lib/company";
export const metadata = pageMeta(
  "Real estate development",
  "Discover residential, commercial and mixed-use developments in Abuja.",
  "/real-estate",
  "/images/properties/the-madeira/the-madeira-1.webp",
);
export default function Page({
  searchParams,
}: {
  searchParams: { filter?: string };
}) {
  return <Portfolio realEstate filter={searchParams.filter} />;
}
