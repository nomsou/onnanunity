import {
  Building2,
  ClipboardCheck,
  DraftingCompass,
  Droplets,
  HardHat,
  Layers,
  ListChecks,
  Package,
  Route,
  Waves,
} from "lucide-react";
import Image from "next/image";
import { PageHead, Label, Enquiry } from "@/components/layout/Editorial";
import { services } from "@/lib/company";
import Statement from "@/components/layout/Statement";
const capabilities = {
  engineering: [
    [
      Route,
      "Roads and crossings",
      "Construction and rehabilitation of roads, bridges and culverts.",
    ],
    [
      Droplets,
      "Water infrastructure",
      "Dams, water headworks and transmission pipelines.",
    ],
    [
      Waves,
      "Erosion control",
      "Erosion control and shoreline protection works.",
    ],
    [
      DraftingCompass,
      "Assessment and design",
      "Technical assessments, structural design and hydraulic design.",
    ],
  ],
  construction: [
    [
      Building2,
      "Building construction",
      "Residential and commercial building works.",
    ],
    [
      Layers,
      "Structural works",
      "Structural design, engineering assessment and construction.",
    ],
    [
      Package,
      "Procurement and site management",
      "Material procurement and coordination of construction on site.",
    ],
    [
      ClipboardCheck,
      "Quality and finishing",
      "Quality control through structural work and interior finishing.",
    ],
  ],
} as const;
export default function EngineeringServicesContent({
  kind = "engineering",
}: {
  kind?: keyof typeof capabilities;
}) {
  const eng = kind === "engineering";
  const service = services[eng ? 0 : 1];
  return (
    <>
      <PageHead
        icon={eng ? DraftingCompass : HardHat}
        label="Our expertise"
        title={service.name + "."}
      >
        {eng
          ? "Civil engineering and infrastructure development across Nigeria."
          : "Building construction, structural works and project management."}
      </PageHead>
      <div className="banner" data-scroll-photo>
        <Image
          fill
          src={eng ? service.image : "/images/corporate/construction-551.jpg"}
          alt={
            (eng ? service.alt : "Buildings along an access road") +
            ", illustrative corporate profile imagery"
          }
          quality={78}
          sizes="(max-width: 400px) 420px, 100vw"
        />
      </div>
      <section className="band">
        <div className="wrap">
          <div className="intro">
            <div>
              <Label icon={ListChecks}>Capabilities</Label>
              <h2>
                {eng
                  ? "Infrastructure and civil works."
                  : "From planning to project delivery."}
              </h2>
            </div>
            <Statement>
              {eng
                ? "Technical assessment and design inform our work on roads, water systems and shoreline protection."
                : "Our teams coordinate procurement, site management and quality control through to the finishing stage."}
            </Statement>
          </div>
          <div className="capabilities">
            {capabilities[kind].map(([icon, name, text], i) => (
              <article key={name}>
                <Label icon={icon}>{String(i + 1).padStart(2, "0")}</Label>
                <h3>{name}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Enquiry
        href={`/contact?development=${eng ? "engineering-services" : "construction"}`}
        action={
          eng ? "Enquire about engineering" : "Enquire about construction"
        }
      />
    </>
  );
}
