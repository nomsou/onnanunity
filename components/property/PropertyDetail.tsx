import Statement from "@/components/layout/Statement";
import type { Property } from "@/types";
import {
  CalendarDays,
  CircleCheck,
  HardHat,
  MapPin,
  Building2,
  LandPlot,
  Ruler,
  List,
  ListChecks,
} from "lucide-react";
import { getAmenityIcon, getAmenityLabel } from "./icons";
import {
  Action,
  Enquiry,
  Label,
  ProjectCard,
} from "@/components/layout/Editorial";
import { formatSpec } from "@/lib/format";
import { properties } from "@/lib/properties";
import UnitSpecifications from "./UnitSpecifications";
export default function PropertyDetail({
  property: p,
}: {
  property: Property;
}) {
  const facts = [
    { label: "Property type", value: p.propertyType, Icon: Building2 },
    { label: "Location", value: p.location, Icon: MapPin },
    { label: "Plot address", value: p.plotAddress, Icon: MapPin },
    {
      label: "Total development site area",
      value: formatSpec(p.siteArea),
      Icon: LandPlot,
    },
    {
      label: "Individual plot area",
      value: formatSpec(p.plotArea),
      Icon: LandPlot,
    },
    {
      label: "Development status",
      value: p.status,
      Icon: p.status === "Completed" ? CircleCheck : HardHat,
    },
    { label: "Construction stage", value: p.constructionStage, Icon: HardHat },
    { label: "Completed", value: p.completionYear, Icon: CalendarDays },
    {
      label: "Expected completion",
      value: p.expectedCompletionYear,
      Icon: CalendarDays,
    },
  ];
  return (
    <>
      <section className="band" id="property-details">
        <div className="wrap">
          <div className="intro">
            <div>
              <Label icon={List}>Overview</Label>
              <h2>{p.tagline}</h2>
            </div>
            <Statement key={p.slug}>{p.overview}</Statement>
          </div>
          <dl className="spec-grid">
            {facts.map(
              ({ label, value, Icon }) =>
                value != null && (
                  <div key={label}>
                    <dt>
                      <Icon size={18} aria-hidden />
                      {label}
                    </dt>
                    <dd>{value}</dd>
                  </div>
                ),
            )}
          </dl>
          {p.unitMix && (
            <div className="unit-mix">
              <h3>Unit mix</h3>
              <ul>
                {p.unitMix.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
      {!!p.specifications?.length && (
        <section className="band ash">
          <div className="wrap">
            <Label icon={Ruler}>Property details</Label>
            <h2>Unit specifications.</h2>
            <UnitSpecifications key={p.slug} units={p.specifications} />
          </div>
        </section>
      )}
      {!!p.amenities?.length && (
        <section className="band" id="amenities">
          <div className="wrap">
            <Label icon={ListChecks}>Features</Label>
            <h2>Key amenities.</h2>
            <ul className="amenities">
              {p.amenities.map((a) => {
                const Icon = getAmenityIcon(a);
                return (
                  <li key={a}>
                    <Icon size={19} aria-hidden />
                    {getAmenityLabel(a)}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}
      {p.brochureUrl && (
        <div className="wrap">
          <a className="text-link" href={p.brochureUrl} download>
            Download brochure
          </a>
        </div>
      )}
      <Enquiry
        title="Interested in this development?"
        action={`Enquire about ${p.name}`}
        href={`/contact?development=${p.slug}`}
      />
      <section className="band">
        <div className="wrap">
          <div className="intro">
            <h2>Other developments.</h2>
            <Action href="/projects" look="link">
              All projects
            </Action>
          </div>
          <div className="project-grid">
            {properties
              .filter((x) => x.slug !== p.slug)
              .slice(0, 3)
              .map((x) => (
                <ProjectCard key={x.slug} property={x} />
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
