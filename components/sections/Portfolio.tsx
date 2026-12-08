import { Building2, FolderOpen, HardHat } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { properties } from "@/lib/properties";
import {
  PageHead,
  Label,
  Enquiry,
  ProjectCard,
  Action,
} from "@/components/layout/Editorial";
import Statement from "@/components/layout/Statement";
export default function Portfolio({
  realEstate = false,
  filter = "All",
}: {
  realEstate?: boolean;
  filter?: string;
}) {
  const path = realEstate ? "/real-estate" : "/projects";
  const filters = [
    ...new Set([
      "All",
      ...properties.map((p) => p.status),
      ...properties.map((p) => p.propertyType),
      ...properties.map((p) => p.category),
    ]),
  ];
  const list = properties.filter(
    (p) =>
      filter === "All" ||
      [p.propertyType, p.status, p.category].some((v) => v === filter),
  );
  return (
    <>
      <PageHead
        icon={realEstate ? Building2 : FolderOpen}
        statement={realEstate}
        label={realEstate ? "Our expertise" : "Our work"}
        title={
          realEstate ? "Real estate development." : "Projects & developments."
        }
      >
        {realEstate
          ? "Homes, mixed-use developments and commercial properties in Abuja."
          : "Explore our Abuja development portfolio by status, use or building type."}
      </PageHead>
      <section className="band">
        <div className="wrap">
          <nav className="filters" aria-label="Filter developments">
            {filters.map((f) => (
              <Link
                key={f}
                scroll={false}
                aria-current={filter === f ? "true" : undefined}
                href={
                  f === "All" ? path : `${path}?filter=${encodeURIComponent(f)}`
                }
              >
                {f}
              </Link>
            ))}
          </nav>
          <h2 className="result-count" aria-live="polite">
            {list.length} development{list.length === 1 ? "" : "s"}
          </h2>
          {list.length ? (
            <div className="project-grid">
              {list.map((p) => (
                <ProjectCard key={p.slug} property={p} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <p>No developments match this filter.</p>
              <Action href={path}>Reset filters</Action>
            </div>
          )}
        </div>
      </section>
      {!realEstate && (
        <section className="band dark">
          <div className="wrap split">
            <div>
              <Label icon={HardHat}>Infrastructure and civil works</Label>
              <h2>Our engineering capabilities.</h2>
              <Statement>
                Our engineering work includes roads, bridges, culverts, water
                infrastructure and shoreline protection.
              </Statement>
              <Action href="/engineering-services" look="outline">
                Explore engineering
              </Action>
            </div>
            <div className="frame about-photo" data-scroll-photo>
              <Image
                fill
                src="/images/corporate/profile-897.jpg"
                alt="Illustrative building framework from the corporate profile"
                quality={78}
                sizes="(max-width:680px) 88vw, 43vw"
              />
            </div>
          </div>
        </section>
      )}
      <Enquiry
        href={realEstate ? "/contact?development=real-estate" : "/contact"}
      />
    </>
  );
}
