import Portfolio from "@/components/sections/Portfolio";
import { pageMeta } from "@/lib/company";
export const metadata = pageMeta(
  "Projects and developments",
  "Explore Onnan Unity's development portfolio and engineering capabilities.",
  "/projects",
  "/images/properties/the-madeira/the-madeira-1.webp",
);
export default function Page({
  searchParams,
}: {
  searchParams: { filter?: string };
}) {
  return <Portfolio filter={searchParams.filter} />;
}
