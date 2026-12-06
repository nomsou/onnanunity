"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Phone, Mail, Instagram, Linkedin } from "lucide-react";
import {
  getAnchorProperty,
  getCompletedDevelopments,
  getOngoingDevelopments,
} from "@/lib/properties";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";

/**
 * Shared footer used across the whole website. Completed and ongoing
 * development lists are derived from the central property data source and
 * link to the individual property details pages.
 */
export default function Footer() {
  const rootRef = useRef<HTMLElement>(null);
  const year = new Date().getFullYear();
  const navigate = useSectionNavigation();
  const pathname = usePathname();

  const anchor = getAnchorProperty();
  const completedDevelopments = getCompletedDevelopments();
  const ongoingDevelopments = getOngoingDevelopments();

  const navLinks = [
    { label: "The Madeira", href: `/properties/${anchor.slug}` },
    { label: "Portfolio", href: "#portfolio" },
    { label: "About", href: "#mission" },
    { label: "Contact", href: "/contact" },
  ];

  const serviceLinks = [
    { label: "Real Estate", href: "/" },
    { label: "Engineering Services", href: "/engineering-services" },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".footer-fade-up", {
        y: 30,
        opacity: 0,
        // Keep links visible if the scroll trigger has not fired.
        immediateRender: false,
        duration: 1.2,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "clamp(top 85%)",
          once: true,
        },
      });
    }, rootRef);
    return () => ctx.revert();
  }, [pathname]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: string,
  ) => {
    if (target.startsWith("#")) {
      e.preventDefault();
      navigate(target);
    }
  };

  return (
    <footer
      ref={rootRef}
      id="footer"
      className="bg-luxury-charcoal2 border-t border-luxury-charcoal3"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-16">
        {/* Desktop Columns Alignment */}
        <div className="hidden lg:flex lg:justify-between lg:gap-8">
          <div className="footer-fade-up flex flex-col gap-5 w-[30%]">
            <Link href="/" className="flex flex-col leading-none w-fit">
              <span className="font-display text-2xl font-medium tracking-wide text-luxury-cream">
                ONNAN UNITY
              </span>
              <span className="font-sans text-[9px] tracking-[0.25em] text-luxury-gold uppercase mt-1">
                Est. 1999
              </span>
            </Link>
            <p className="font-sans text-sm text-luxury-muted leading-relaxed max-w-sm">
              Real estate development, engineering and construction.
              Established in 1999, with a portfolio of residential, commercial
              and infrastructure projects across Nigeria.
            </p>
            <div className="flex flex-col gap-3 mt-1">
              <a
                href="https://maps.app.goo.gl/d4RX2a8rptS7myxEA"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-luxury-muted hover:text-luxury-gold transition-colors duration-300"
              >
                <MapPin
                  size={14}
                  className="mt-0.5 shrink-0 text-luxury-gold"
                />
                <span className="font-sans text-xs leading-relaxed">
                  2B Samuel A Ogedengbe Crescent,
                  <br />
                  Jabi, Abuja, Nigeria
                </span>
              </a>
              <a
                href="tel:+2349138453033"
                className="flex items-center gap-3 text-luxury-muted hover:text-luxury-gold transition-colors duration-300"
              >
                <Phone size={14} className="shrink-0 text-luxury-gold" />
                <span className="font-sans text-xs">+234 913 845 3033</span>
              </a>
              <a
                href="mailto:info@onnanunity.com"
                className="flex items-center gap-3 text-luxury-muted hover:text-luxury-gold transition-colors duration-300"
              >
                <Mail size={14} className="shrink-0 text-luxury-gold" />
                <span className="font-sans text-xs">info@onnanunity.com</span>
              </a>
            </div>
          </div>

          <div className="footer-fade-up flex flex-col gap-4 w-[12%]">
            <h4 className="font-sans text-[10px] uppercase tracking-[0.2em] text-luxury-gold font-medium">
              Navigation
            </h4>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans text-sm text-luxury-muted hover:text-luxury-cream transition-colors duration-300 w-fit"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-fade-up flex flex-col gap-4 w-[16%]">
            <h4 className="font-sans text-[10px] uppercase tracking-[0.2em] text-luxury-gold font-medium">
              Our Services
            </h4>
            <nav className="flex flex-col gap-2">
              {serviceLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans text-sm text-luxury-muted hover:text-luxury-cream transition-colors duration-300 w-fit"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-fade-up flex flex-col gap-4 w-[16%]">
            <h4 className="font-sans text-[10px] uppercase tracking-[0.2em] text-luxury-gold font-medium">
              Completed Developments
            </h4>
            <nav className="flex flex-col gap-2">
              {completedDevelopments.map((property) => (
                <a
                  key={property.id}
                  href={`/properties/${property.slug}`}
                  onClick={(e) => handleLinkClick(e, `/properties/${property.slug}`)}
                  className="font-sans text-sm text-luxury-muted hover:text-luxury-cream transition-colors duration-300 w-fit"
                >
                  {property.name}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-fade-up flex flex-col gap-4 w-[16%]">
            <h4 className="font-sans text-[10px] uppercase tracking-[0.2em] text-luxury-gold font-medium">
              Ongoing Developments
            </h4>
            <nav className="flex flex-col gap-2">
              {ongoingDevelopments.map((property) => (
                <a
                  key={property.id}
                  href={`/properties/${property.slug}`}
                  onClick={(e) => handleLinkClick(e, `/properties/${property.slug}`)}
                  className="font-sans text-sm text-luxury-muted hover:text-luxury-cream transition-colors duration-300 w-fit"
                >
                  {property.name}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-fade-up flex flex-col gap-4 w-[12%]">
            <h4 className="font-sans text-[10px] uppercase tracking-[0.2em] text-luxury-gold font-medium">
              Social Media
            </h4>
            <nav className="flex flex-col gap-2">
              <a
                href="https://www.instagram.com/onnanunityco"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-luxury-muted hover:text-luxury-gold transition-colors duration-300"
              >
                <Instagram size={14} />
                <span className="font-sans text-sm">Instagram</span>
              </a>
              <a
                href="https://www.linkedin.com/company/onnan-unity-company-limited/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-luxury-muted hover:text-luxury-gold transition-colors duration-300"
              >
                <Linkedin size={14} />
                <span className="font-sans text-sm">LinkedIn</span>
              </a>
            </nav>
          </div>
        </div>

        {/* Tablet and Mobile Adaptations */}
        <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="footer-fade-up md:col-span-2 flex flex-col gap-5">
            <Link href="/" className="flex flex-col leading-none w-fit">
              <span className="font-display text-2xl font-medium tracking-wide text-luxury-cream">
                ONNAN UNITY
              </span>
              <span className="font-sans text-[9px] tracking-[0.25em] text-luxury-gold uppercase mt-1">
                Est. 1999
              </span>
            </Link>
            <p className="font-sans text-sm text-luxury-muted leading-relaxed max-w-sm">
              Real estate development, engineering and construction.
              Established in 1999, with a portfolio of residential, commercial
              and infrastructure projects across Nigeria.
            </p>
            <div className="flex flex-col gap-2 mt-1">
              <a
                href="https://maps.app.goo.gl/d4RX2a8rptS7myxEA"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-luxury-muted hover:text-luxury-gold transition-colors duration-300"
              >
                <MapPin
                  size={14}
                  className="mt-0.5 shrink-0 text-luxury-gold"
                />
                <span className="font-sans text-xs leading-relaxed">
                  2B Samuel A Ogedengbe Crescent, Jabi, Abuja, Nigeria
                </span>
              </a>
              <a
                href="tel:+2349138453033"
                className="flex items-center gap-3 text-luxury-muted hover:text-luxury-gold transition-colors duration-300"
              >
                <Phone size={14} className="shrink-0 text-luxury-gold" />
                <span className="font-sans text-xs">+234 913 845 3033</span>
              </a>
              <a
                href="mailto:info@onnanunity.com"
                className="flex items-center gap-3 text-luxury-muted hover:text-luxury-gold transition-colors duration-300"
              >
                <Mail size={14} className="shrink-0 text-luxury-gold" />
                <span className="font-sans text-xs">info@onnanunity.com</span>
              </a>
            </div>
          </div>

          <div className="footer-fade-up flex flex-col gap-4">
            <h4 className="font-sans text-[10px] uppercase tracking-[0.2em] text-luxury-gold font-medium">
              Navigation
            </h4>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans text-sm text-luxury-muted hover:text-luxury-cream transition-colors duration-300 w-fit"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-fade-up flex flex-col gap-4">
            <h4 className="font-sans text-[10px] uppercase tracking-[0.2em] text-luxury-gold font-medium">
              Our Services
            </h4>
            <nav className="flex flex-col gap-2">
              {serviceLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans text-sm text-luxury-muted hover:text-luxury-cream transition-colors duration-300 w-fit"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-fade-up flex flex-col gap-4">
            <h4 className="font-sans text-[10px] uppercase tracking-[0.2em] text-luxury-gold font-medium">
              Completed Developments
            </h4>
            <nav className="flex flex-col gap-2">
              {completedDevelopments.map((property) => (
                <a
                  key={property.id}
                  href={`/properties/${property.slug}`}
                  onClick={(e) => handleLinkClick(e, `/properties/${property.slug}`)}
                  className="font-sans text-sm text-luxury-muted hover:text-luxury-cream transition-colors duration-300 w-fit"
                >
                  {property.name}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-fade-up flex flex-col gap-4">
            <h4 className="font-sans text-[10px] uppercase tracking-[0.2em] text-luxury-gold font-medium">
              Ongoing Developments
            </h4>
            <nav className="flex flex-col gap-2">
              {ongoingDevelopments.map((property) => (
                <a
                  key={property.id}
                  href={`/properties/${property.slug}`}
                  onClick={(e) => handleLinkClick(e, `/properties/${property.slug}`)}
                  className="font-sans text-sm text-luxury-muted hover:text-luxury-cream transition-colors duration-300 w-fit"
                >
                  {property.name}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-fade-up flex flex-col gap-4">
            <h4 className="font-sans text-[10px] uppercase tracking-[0.2em] text-luxury-gold font-medium">
              Social Media
            </h4>
            <nav className="flex flex-col gap-2">
              <a
                href="https://www.instagram.com/onnanunityco"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-luxury-muted hover:text-luxury-gold transition-colors duration-300"
              >
                <Instagram size={14} />
                <span className="font-sans text-sm">Instagram</span>
              </a>
              <a
                href="https://www.linkedin.com/company/onnan-unity-company-limited/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-luxury-muted hover:text-luxury-gold transition-colors duration-300"
              >
                <Linkedin size={14} />
                <span className="font-sans text-sm">LinkedIn</span>
              </a>
            </nav>
          </div>
        </div>
      </div>

      <div className="border-t border-luxury-charcoal3">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-6 flex flex-col items-center gap-3">
          <p className="font-sans text-sm text-black text-center">
            Designed &amp; Built by{" "}
            <a
              href="https://www.nomso.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline transition-colors duration-200 hover:opacity-70 animate-credit-pulse"
              style={{ color: "#8B7A5C" }}
            >
              Nomso
            </a>
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 w-full text-center sm:text-left">
            <p className="font-sans text-xs text-black">
              © {year} Onnan Unity Co. Ltd. All rights reserved.
            </p>
            <p className="font-sans text-xs text-black invisible sm:visible">
              Real Estate - Engineering - Construction
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
