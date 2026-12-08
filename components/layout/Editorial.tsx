import { photoDimensions } from "@/lib/photoDimensions";
import Link from "next/link";
import Statement from "./Statement";
import Image from "next/image";
import {
  ArrowUpRight,
  MapPin,
  HardHat,
  CircleCheck,
  Mail,
  type LucideIcon,
} from "lucide-react";
import { SUMMARY_ICONS } from "@/components/property/icons";
import type { Property } from "@/types";

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Onnan Unity home">
      <Image
        src="/images/brand/logo.svg"
        width={700}
        height={135}
        alt="Onnan Unity"
        sizes="(max-width:680px) 142px, 171px"
      />
    </Link>
  );
}
export function Action({
  href,
  children,
  look = "",
}: {
  href: string;
  children: React.ReactNode;
  look?: string;
}) {
  return (
    <Link className={look === "link" ? "text-link" : `btn ${look}`} href={href}>
      {children}
      <ArrowUpRight size={18} aria-hidden />
    </Link>
  );
}
export function Label({
  children,
  icon: Icon,
}: {
  children: React.ReactNode;
  icon: LucideIcon;
}) {
  return (
    <div className="eyebrow">
      <Icon size={14} aria-hidden="true" />
      {children}
    </div>
  );
}
export function PageHead({
  label,
  icon,
  title,
  children,
  statement = false,
}: {
  label: string;
  icon: LucideIcon;
  title: string;
  children?: string;
  statement?: boolean;
}) {
  return (
    <section className="pagehead" data-enter>
      <div className="wrap">
        <Label icon={icon}>{label}</Label>
        <h1>{title}</h1>
        {children &&
          (statement ? <Statement>{children}</Statement> : <p>{children}</p>)}
      </div>
    </section>
  );
}
export function Enquiry({
  title = "Discuss your next project with us.",
  href = "/contact",
  action = "Contact our team",
}) {
  return (
    <section className="band enquiry">
      <div className="wrap enquiry-row">
        <div>
          <Label icon={Mail}>Get in touch</Label>
          <h2>{title}</h2>
        </div>
        <Action href={href}>{action}</Action>
      </div>
    </section>
  );
}
export function Office() {
  return (
    <address>
      <a href="https://maps.app.goo.gl/d4RX2a8rptS7myxEA">
        2B Samuel A Ogedengbe Crescent,
        <br />
        Jabi, Abuja, Nigeria
      </a>
      <a href="tel:+2349138453033">+234 913 845 3033</a>
      <a href="mailto:info@onnanunity.com">info@onnanunity.com</a>
    </address>
  );
}
export function ProjectCard({
  property: p,
  featured = false,
}: {
  property: Property;
  featured?: boolean;
}) {
  const Status = p.status === "Completed" ? CircleCheck : HardHat;
  return (
    <article className="project" id={p.slug}>
      <Link
        href={`/properties/${p.slug}`}
        scroll={false}
        aria-label={`More details about ${p.name}`}
      >
        <div
          className="frame"
          data-scroll-photo={
            featured && p.slug === "the-madeira" ? "" : undefined
          }
        >
          <Image
            {...photoDimensions(p.coverImage)}
            src={p.coverImage}
            quality={78}
            sizes={
              featured
                ? p.slug === "the-madeira"
                  ? "(max-width: 680px) 118vw, max(61vw, 768px)"
                  : "(max-width: 680px) 118vw, 40vw"
                : "(max-width: 680px) 88vw, (max-width: 980px) 44vw, 30vw"
            }
            alt={p.name + ", corporate profile"}
          />
        </div>
        <div className="project-meta">
          <div>
            <span className="status">
              <Status aria-hidden size={16} />
              {p.status}
            </span>
            <h3>{p.name}</h3>
            <span className="location">
              <MapPin size={16} aria-hidden />
              {p.location}
            </span>
          </div>
          <ArrowUpRight aria-hidden size={22} />
        </div>
        {!featured && (
          <>
            <p>{p.tagline}</p>
            {p.homepageSummary && (
              <ul className="summary">
                {p.homepageSummary.map(({ icon, label }) => {
                  const Icon = SUMMARY_ICONS[icon];
                  return (
                    <li key={label}>
                      <Icon aria-hidden size={16} />
                      {label}
                    </li>
                  );
                })}
              </ul>
            )}
            <span className="details-link">
              More details <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </>
        )}
      </Link>
    </article>
  );
}
