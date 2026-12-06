"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import {
  Building2,
  ShieldCheck,
  Wrench,
  Hammer,
  Waves,
  HardHat,
  ArrowRight,
} from "lucide-react";

/**
 * Engineering Services page content. The page sits inside the shared website
 * layout (navigation, smooth scrolling and footer come from the route group
 * layout) so the whole website reads as one company with multiple areas of
 * expertise.
 */

const disciplines = [
  {
    icon: Building2,
    title: "Civil Construction",
    description:
      "Construction and rehabilitation of roads, bridges, culverts and other civil infrastructure.",
  },
  {
    icon: Wrench,
    title: "Structural Works",
    description:
      "Structural design, engineering assessment and construction of residential and commercial buildings.",
  },
  {
    icon: Hammer,
    title: "Interior Finishing",
    description:
      "Interior construction and finishing works, with attention to material quality and workmanship.",
  },
  {
    icon: Waves,
    title: "Water Infrastructure",
    description:
      "Construction of dams, water headworks, transmission pipelines and erosion control infrastructure.",
  },
];

const capabilities = [
  "Geotechnical and site assessments",
  "Structural and hydraulic design",
  "Civil and infrastructure construction",
  "Material testing and quality assurance",
  "Engineering and procurement",
  "Construction and project management",
];

export default function EngineeringServicesContent() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".eng-hero-reveal", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.from(".eng-discipline-title", {
        y: 30,
        opacity: 0,
        duration: 1,
        scrollTrigger: { trigger: "#disciplines", start: "top 80%" },
      });

      gsap.from(".eng-discipline-card", {
        y: 45,
        opacity: 0,
        stagger: 0.15,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".eng-discipline-grid", start: "top 80%" },
      });

      gsap.from(".eng-capabilities-text", {
        x: -40,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".eng-capabilities", start: "top 80%" },
      });

      gsap.from(".eng-capability-item", {
        x: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".eng-capabilities", start: "top 80%" },
      });

      gsap.from(".eng-cta-strip", {
        y: 30,
        opacity: 0,
        duration: 1,
        scrollTrigger: { trigger: ".eng-cta-strip", start: "top 85%" },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="bg-luxury-charcoal min-h-screen">
      {/* Hero */}
      <section className="relative px-6 md:px-12 lg:px-20 pt-40 pb-24 md:pt-48 md:pb-32 max-w-7xl mx-auto">
        <div className="eng-hero-reveal flex items-center gap-3 mb-6">
          <span className="gold-rule" />
          <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-medium">
            Engineering &amp; Construction
          </span>
        </div>
        <h1 className="eng-hero-reveal font-display font-light text-4xl md:text-6xl text-luxury-cream leading-tight max-w-3xl">
          Engineering and infrastructure development
        </h1>
        <p className="eng-hero-reveal font-sans text-base text-luxury-muted leading-relaxed max-w-xl mt-6">
          Since 2003, Onnan Unity has delivered civil engineering and
          construction projects across Nigeria. Our experience spans building
          construction, roads, bridges, dams and water infrastructure.
        </p>

        <div className="eng-hero-reveal flex flex-wrap gap-4 mt-10">
          <a
            href="#disciplines"
            className="bg-luxury-gold text-luxury-charcoal font-sans font-medium tracking-widest uppercase text-xs px-8 py-4 hover:bg-luxury-gold2 transition-all duration-300"
          >
            Our Disciplines
          </a>
          <Link
            href="/contact"
            className="border border-luxury-gold text-luxury-gold font-sans font-medium tracking-widest uppercase text-xs px-8 py-4 hover:bg-luxury-gold hover:text-luxury-charcoal transition-all duration-300"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      {/* Disciplines */}
      <section
        id="disciplines"
        className="bg-luxury-charcoal2 border-y border-border-custom/40 py-24 px-6 md:px-12 lg:px-20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="eng-discipline-title">
            <div className="flex items-center gap-3 mb-3">
              <span className="gold-rule" />
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-medium">
                What We Do
              </span>
            </div>
            <h2 className="font-display font-light text-3xl md:text-5xl text-luxury-cream mb-14 max-w-2xl">
              Our Engineering Disciplines
            </h2>
          </div>

          <div className="eng-discipline-grid grid grid-cols-1 md:grid-cols-2 gap-px bg-border-custom/30 border border-border-custom/30">
            {disciplines.map((item, idx) => (
              <div
                key={idx}
                className="eng-discipline-card bg-luxury-charcoal p-10 flex flex-col gap-5 hover:bg-luxury-charcoal2 transition-colors duration-300"
              >
                <div className="text-luxury-gold w-fit">
                  <item.icon size={28} />
                </div>
                <span className="font-display text-4xl font-light text-luxury-muted leading-none">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-2xl font-light text-luxury-cream -mt-1">
                  {item.title}
                </h3>
                <p className="font-sans text-sm text-luxury-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="eng-capabilities py-24 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="eng-capabilities-text">
            <div className="flex items-center gap-3 mb-3">
              <span className="gold-rule" />
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-medium">
                Capabilities
              </span>
            </div>
            <h2 className="font-display font-light text-3xl md:text-4xl text-luxury-cream mb-6">
              From planning to project delivery
            </h2>
            <p className="font-sans text-sm text-luxury-muted leading-relaxed max-w-md">
              Our construction process covers technical assessments, structural
              design, procurement, site management and quality control. Health,
              safety and environmental procedures are incorporated throughout
              project execution.
            </p>
          </div>

          <ul className="flex flex-col gap-4">
            {capabilities.map((item, i) => (
              <li
                key={i}
                className="eng-capability-item flex items-start gap-4"
              >
                <ShieldCheck
                  size={16}
                  className="text-luxury-gold mt-0.5 shrink-0"
                />
                <span className="font-sans text-sm text-luxury-muted">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Enquiry banner */}
      <section className="eng-cta-strip bg-luxury-charcoal2 border-y border-border-custom/40 py-16 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <HardHat size={28} className="text-luxury-gold" />
            <p className="font-display text-xl md:text-2xl font-light text-luxury-cream">
              Discuss your next project with us.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-luxury-gold text-luxury-charcoal font-sans font-medium tracking-widest uppercase text-xs px-8 py-4 hover:bg-luxury-gold2 transition-all duration-300 shrink-0"
          >
            Get in Touch
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  );
}
