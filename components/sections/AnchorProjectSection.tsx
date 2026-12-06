"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  MapPin,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { getAnchorProperty } from "@/lib/properties";
import { getPropertyImages } from "@/lib/format";
import { useGalleryImages, TRANSITION_MS } from "@/hooks/useGalleryImages";
import { SUMMARY_ICONS } from "@/components/property/icons";

/**
 * The Madeira - opening development of the homepage.
 * The design and animations are unchanged; all factual information now comes
 * from the central property data source and the gallery uses the shared
 * preloading and transition behaviour.
 */

const SUMMARY_CHIPS = [
  { icon: "area" as const, label: "150–777 m²" },
  { icon: "units" as const, label: "Two- and three-bedroom apartments" },
  { icon: "units" as const, label: "Penthouses" },
];

export default function AnchorProjectSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  const madeira = getAnchorProperty();
  const allImages = getPropertyImages(madeira);
  const gallery = useGalleryImages(allImages);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      const content = contentRef.current;
      if (!section || !content) return;

      gsap.fromTo(
        content,
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        },
      );

      const image = section.querySelector(".gallery-image");
      if (image) {
        gsap.fromTo(
          image,
          { scale: 1.1, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: {
              trigger: image,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        );
      }

      const info = section.querySelector(".property-info");
      if (info) {
        gsap.fromTo(
          info,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            delay: 0.3,
            scrollTrigger: {
              trigger: info,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        );
      }

      if (scrollHintRef.current) {
        gsap.fromTo(
          scrollHintRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 1,
            delay: 1.2,
            ease: "power2.out",
            onComplete: () => {
              gsap.to(scrollHintRef.current, {
                y: 10,
                duration: 0.9,
                repeat: -1,
                yoyo: true,
                ease: "power1.inOut",
              });
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="anchor"
      className="relative w-full h-screen bg-black overflow-hidden"
    >
      <div ref={contentRef} className="relative w-full h-full">
        {/* Main image - two overlapping layers keep the outgoing image visible
            until the incoming image has loaded and decoded. The GSAP reveal
            animation targets the .gallery-image wrapper so its inline styles
            never conflict with the crossfade. */}
        <div className="relative w-full h-full">
          <div className="gallery-image absolute inset-0">
            {gallery.outgoingIndex !== null && (
              <img
                src={allImages[gallery.outgoingIndex]}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
            <img
              src={allImages[gallery.displayedIndex]}
              alt={madeira.imageAlt ?? madeira.name}
              decoding="async"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity ease-linear motion-reduce:transition-none ${
                gallery.incomingVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{ transitionDuration: `${TRANSITION_MS}ms` }}
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
        </div>

        <div className="property-info absolute bottom-20 sm:bottom-24 md:bottom-0 left-0 right-0 p-6 sm:p-8 md:p-12 z-10">
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-1.5 md:mb-3">
              <MapPin size={14} className="text-[#C9A96E] shrink-0" />
              <span className="font-sans text-xs uppercase tracking-widest font-medium text-[#C9A96E]">
                {madeira.location}
              </span>
            </div>

            <h2
              className="font-display font-light text-white leading-tight mb-1.5 md:mb-4"
              style={{ fontSize: "clamp(2rem, 6vw, 5rem)" }}
            >
              {madeira.name}
            </h2>

            <p className="font-sans text-white/70 font-light leading-relaxed mb-3 md:mb-6 max-w-xl text-xs sm:text-sm md:text-base">
              {madeira.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-4 md:gap-6 mb-3 md:mb-6">
              {SUMMARY_CHIPS.map((chip) => {
                const Icon = SUMMARY_ICONS[chip.icon];
                return (
                  <div key={chip.label} className="flex items-center gap-2">
                    <Icon size={16} className="text-[#C9A96E]/80" />
                    <span className="font-sans text-xs sm:text-sm text-white/80">
                      {chip.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <Link
              href={`/properties/${madeira.slug}`}
              className="inline-flex items-center gap-3 font-sans text-xs font-medium uppercase tracking-widest text-[#C9A96E] hover:text-white transition-colors duration-300 group"
            >
              <span>More Details</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </Link>
          </div>
        </div>

        {gallery.hasMultipleImages && (
          <>
            <button
              onClick={gallery.previous}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-black/60 text-white p-4 rounded-full transition-all duration-300 border border-white/10 hover:border-[#C9A96E]/30 backdrop-blur-sm"
              aria-label="Previous image"
            >
              <ChevronLeft size={28} />
            </button>
            <button
              onClick={gallery.next}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-black/60 text-white p-4 rounded-full transition-all duration-300 border border-white/10 hover:border-[#C9A96E]/30 backdrop-blur-sm"
              aria-label="Next image"
            >
              <ChevronRight size={28} />
            </button>

            {/* Navigation pills reflect the DISPLAYED image; a pending image
                pulses subtly until it is ready. */}
            <div className="absolute bottom-[8rem] sm:bottom-[9.5rem] md:bottom-32 left-1/2 -translate-x-1/2 z-10 flex gap-1.5 px-4">
              {allImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => gallery.showImage(index)}
                  aria-label={`Go to image ${index + 1}`}
                  aria-current={index === gallery.displayedIndex ? "true" : undefined}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    index === gallery.displayedIndex
                      ? "w-6 bg-[#C9A96E]"
                      : index === gallery.pendingIndex
                        ? "w-3 bg-[#C9A96E]/60 animate-pulse"
                        : "w-3 bg-white/30 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {gallery.errorIndex !== null && (
          <p
            role="status"
            className="absolute bottom-[6.5rem] sm:bottom-[8rem] md:bottom-24 left-1/2 -translate-x-1/2 z-20 font-sans text-[11px] text-white/60"
          >
            This image could not be loaded. Please try again.
          </p>
        )}

        <div
          ref={scrollHintRef}
          onClick={() => {
            const next = sectionRef.current?.nextElementSibling;
            if (next) {
              next.scrollIntoView({ behavior: "smooth" });
            }
          }}
          className="absolute bottom-5 sm:bottom-5 md:bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 cursor-pointer group"
          style={{ opacity: 0 }}
        >
          <span className="font-sans text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.3em] text-white/70 group-hover:text-white transition-colors duration-300">
            Scroll down
          </span>
          <ChevronDown
            size={18}
            className="text-[#C9A96E] group-hover:text-white transition-colors duration-300"
          />
        </div>
      </div>
    </section>
  );
}
