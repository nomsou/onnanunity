import { photoDimensions } from "@/lib/photoDimensions";
import { getGalleryImage } from "@/lib/galleryImages";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Building2,
  DraftingCompass,
  HardHat,
  Map,
} from "lucide-react";
import { services } from "@/lib/company";
import { getPropertyBySlug, properties } from "@/lib/properties";
import {
  Action,
  Enquiry,
  Label,
  ProjectCard,
} from "@/components/layout/Editorial";
import Gallery from "@/components/property/Gallery";
import CompanyStory from "@/components/sections/CompanyStory";
import LegacyAnchor from "@/components/sections/LegacyAnchor";

const frames = [services[1], services[0], services[2]].map((s) => ({
  src: s.image,
  ...photoDimensions(s.image),
  delivery: getGalleryImage(s.image),
  alt: s.alt,
}));
export default function Home() {
  return (
    <>
      <LegacyAnchor slugs={properties.map((p) => p.slug)} />
      <Gallery hero frames={frames}>
        <div className="wrap hero-copy">
          <div className="eyebrow hero-disciplines">
            <span>
              <DraftingCompass size={14} aria-hidden="true" />
              Engineering
            </span>
            <span>
              <span aria-hidden="true">·</span>
              <HardHat size={14} aria-hidden="true" />
              Construction
            </span>
            <span>
              <span aria-hidden="true">·</span>
              <Building2 size={14} aria-hidden="true" />
              Real estate
            </span>
          </div>
          <h1>
            Building Nigeria’s
            <br />
            next chapter.
          </h1>
          <p>
            Established in 1999, Onnan Unity delivers engineering, construction
            and real estate development in Nigeria.
          </p>
          <div className="actions">
            <Action href="/engineering-services" look="amber">
              Our capabilities
            </Action>
            <Action href="/projects" look="outline">
              Explore projects
            </Action>
          </div>
        </div>
      </Gallery>
      <nav className="expertise-rail" aria-label="Explore our expertise">
        {services.map((s) => (
          <Link key={s.href} href={s.href}>
            {s.name}
            <ArrowUpRight size={18} aria-hidden />
          </Link>
        ))}
      </nav>
      <section className="band" id="services">
        <div className="wrap">
          <div className="intro">
            <div>
              <Label icon={Building2}>Our expertise</Label>
              <h2>What we do.</h2>
            </div>
            <p>
              From roads and water infrastructure to homes and commercial
              buildings, our work spans design, construction and finishing.
            </p>
          </div>
          <div className="service-grid">
            {services.map((s) => (
              <Link key={s.href} href={s.href} className="service">
                <div className="frame">
                  <Image
                    src={s.image}
                    {...photoDimensions(s.image)}
                    quality={78}
                    sizes="(max-width: 680px) 105vw, (max-width: 1636px) 52vw, 850px"
                    alt={s.alt}
                  />
                </div>
                <h3>
                  {s.name}
                  <ArrowUpRight size={20} aria-hidden />
                </h3>
                <p>{s.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CompanyStory />
      <section className="band" id="portfolio">
        <div className="wrap">
          <div className="intro">
            <div>
              <Label icon={Map}>Selected developments</Label>
              <h2>Our developments.</h2>
            </div>
            <Action href="/projects" look="link">
              View all projects
            </Action>
          </div>
          <div className="featured" id="anchor">
            {["the-madeira", "ganges-heights", "bangui-place"].map((slug) => (
              <ProjectCard
                key={slug}
                featured
                property={getPropertyBySlug(slug)!}
              />
            ))}
          </div>
        </div>
      </section>
      <Enquiry />
    </>
  );
}
