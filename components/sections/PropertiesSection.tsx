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
import type { Property } from "@/types";
import { getPropertyImages } from "@/lib/format";
import {
  useGalleryImages,
  useNearViewportActivation,
  TRANSITION_MS,
} from "@/hooks/useGalleryImages";
import { SUMMARY_ICONS } from "@/components/property/icons";

interface PropertiesSectionProps {
  property: Property;
  index: number;
  total: number;
}

/**
 * Homepage full-screen property section. The design, animations and overlay
 * are unchanged. Factual information comes from the central property data
 * source, and image loading is coordinated with navigation state: the cover
 * image is only requested as the section approaches the viewport, and the
 * shared gallery hook keeps the displayed image, navigation pills and counter
 * in sync with progressive adjacent-image preloading.
 */
export default function PropertiesSection({
  property,
  index,
  total,
}: PropertiesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  const allImages = getPropertyImages(property);
  const gallery = useGalleryImages(allImages, {
    activation: "near-viewport",
  });

  // Download the cover image as the section approaches the viewport rather
  // than when the homepage opens.
  useNearViewportActivation(sectionRef, gallery.activate);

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
      id={property.slug}
      className="relative w-full h-screen bg-black overflow-hidden"
      aria-busy={gallery.pendingIndex !== null}
    >
      <div ref={contentRef} className="relative w-full h-full">
        {/* Main image - the outgoing layer stays visible until the incoming
            image is ready; the GSAP reveal targets the wrapper. */}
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
            {gallery.activated && (
              <img
                src={allImages[gallery.displayedIndex]}
                alt={
                  gallery.displayedIndex === 0
                    ? property.imageAlt ?? property.name
                    : `${property.name} - image ${gallery.displayedIndex + 1}`
                }
                decoding="async"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity ease-linear motion-reduce:transition-none ${
                  gallery.incomingVisible ? "opacity-100" : "opacity-0"
                }`}
                style={{ transitionDuration: `${TRANSITION_MS}ms` }}
              />
            )}
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
        </div>

        {/* Property Info - Bottom Left */}
        <div className="property-info absolute bottom-20 sm:bottom-24 md:bottom-0 left-0 right-0 p-6 sm:p-8 md:p-12 z-10">
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-1.5 md:mb-3">
              <MapPin size={14} className="text-[#C9A96E] shrink-0" />
              <span className="font-sans text-xs uppercase tracking-widest font-medium text-[#C9A96E]">
                {property.location}
              </span>
            </div>

            <h2
              className="font-display font-light text-white leading-tight mb-1.5 md:mb-4"
              style={{ fontSize: "clamp(2rem, 6vw, 5rem)" }}
            >
              {property.name}
            </h2>

            <p className="font-sans text-white/70 font-light leading-relaxed mb-3 md:mb-6 max-w-xl text-xs sm:text-sm md:text-base">
              {property.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-4 md:gap-6 mb-3 md:mb-6">
              {(property.homepageSummary ?? []).map((chip) => {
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
              href={`/properties/${property.slug}`}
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

        {/* Navigation Buttons */}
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
          </>
        )}

        {/* Counter - Top right */}
        <div className="absolute top-6 right-6 z-20 flex flex-col items-end gap-2">
          <div className="bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
            <span className="font-sans text-sm tracking-[0.2em] text-white/60">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
          </div>
          {gallery.hasMultipleImages && (
            <div className="bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">
              <span className="font-sans text-xs tracking-[0.2em] text-white/40">
                {String(gallery.displayedIndex + 1).padStart(2, "0")} /{" "}
                {String(allImages.length).padStart(2, "0")}
              </span>
            </div>
          )}
        </div>

        {/* Image navigation pills - reflect the displayed image; a pending
            image pulses subtly until it is ready. */}
        {gallery.hasMultipleImages && (
          <div className="absolute bottom-[8rem] sm:bottom-[9.5rem] md:bottom-32 left-1/2 -translate-x-1/2 z-10 flex gap-1.5 px-4">
            {allImages.map((_, imgIndex) => (
              <button
                key={imgIndex}
                onClick={() => gallery.showImage(imgIndex)}
                aria-label={`Go to image ${imgIndex + 1}`}
                aria-current={
                  imgIndex === gallery.displayedIndex ? "true" : undefined
                }
                className={`h-1 rounded-full transition-all duration-300 ${
                  imgIndex === gallery.displayedIndex
                    ? "w-6 bg-[#C9A96E]"
                    : imgIndex === gallery.pendingIndex
                      ? "w-3 bg-[#C9A96E]/60 animate-pulse"
                      : "w-3 bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        )}

        {gallery.errorIndex !== null && (
          <p
            role="status"
            className="absolute bottom-[6.5rem] sm:bottom-[8rem] md:bottom-24 left-1/2 -translate-x-1/2 z-20 font-sans text-[11px] text-white/60"
          >
            This image could not be loaded. Please try again.
          </p>
        )}

        {/* Scroll indicator - matching AnchorProjectSection style */}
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
