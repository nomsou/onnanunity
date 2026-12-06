"use client";

import { ArrowLeft, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import Link from "next/link";
import type { Property } from "@/types";
import { getPropertyImages } from "@/lib/format";
import { useGalleryImages, TRANSITION_MS } from "@/hooks/useGalleryImages";

/**
 * Hero gallery for the individual property details pages. Reuses the shared
 * gallery behaviour (preloading, synchronised navigation state, crossfade)
 * with the visual language of the homepage galleries.
 */
export default function PropertyGallery({ property }: { property: Property }) {
  const allImages = getPropertyImages(property);
  const gallery = useGalleryImages(allImages);

  return (
    <section className="relative w-full h-[85vh] min-h-[560px] bg-black overflow-hidden">
      <div className="absolute inset-0">
        <div data-property-hero-image className="gallery-image absolute inset-0">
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
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
      </div>

      {/* Title block */}
      <div className="absolute bottom-16 sm:bottom-20 md:bottom-24 left-0 right-0 p-6 sm:p-8 md:p-12 z-10">
        <div className="max-w-site mx-auto">
          <div data-property-hero-copy className="flex items-center gap-3 mb-3">
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] font-medium text-[#C9A96E]">
              {property.category}
            </span>
            <span
              className="w-8 h-px bg-[#C9A96E]/50"
              aria-hidden="true"
            />
            <span className="flex items-center gap-1.5 font-sans text-xs uppercase tracking-widest font-medium text-[#C9A96E]">
              <MapPin size={13} className="shrink-0" aria-hidden="true" />
              {property.location}
            </span>
          </div>
          <h1
            data-property-hero-copy
            className="font-display font-light text-white leading-tight"
            style={{ fontSize: "clamp(2rem, 6vw, 5rem)" }}
          >
            {property.name}
          </h1>
        </div>
      </div>

      {/* Back to portfolio */}
      <Link
        href="/#portfolio"
        className="absolute top-24 left-6 sm:left-8 md:left-12 z-20 inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-widest text-white/70 hover:text-white transition-colors duration-300 group"
      >
        <ArrowLeft
          size={14}
          className="transition-transform duration-300 group-hover:-translate-x-1.5"
        />
        <span>Back to Portfolio</span>
      </Link>

      {/* Gallery controls */}
      {gallery.hasMultipleImages && (
        <>
          <button
            onClick={gallery.previous}
            className="absolute right-24 md:right-28 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-black/60 text-white p-3 md:p-4 rounded-full transition-all duration-300 border border-white/10 hover:border-[#C9A96E]/30 backdrop-blur-sm"
            aria-label="Previous image"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={gallery.next}
            className="absolute right-6 md:right-10 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-black/60 text-white p-3 md:p-4 rounded-full transition-all duration-300 border border-white/10 hover:border-[#C9A96E]/30 backdrop-blur-sm"
            aria-label="Next image"
          >
            <ChevronRight size={22} />
          </button>

          {/* Counter */}
          <div className="absolute top-24 right-6 md:right-10 z-20 bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
            <span className="font-sans text-xs tracking-[0.2em] text-white/60">
              {String(gallery.displayedIndex + 1).padStart(2, "0")} /{" "}
              {String(allImages.length).padStart(2, "0")}
            </span>
          </div>

          {/* Navigation pills */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-1.5 px-4">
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
        </>
      )}

      {gallery.errorIndex !== null && (
        <p
          role="status"
          className="absolute bottom-14 left-1/2 -translate-x-1/2 z-20 font-sans text-[11px] text-white/60"
        >
          This image could not be loaded. Please try again.
        </p>
      )}
    </section>
  );
}
