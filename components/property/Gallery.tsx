"use client";
import { useMemo, useState } from "react";
import { getImageProps } from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useGalleryImages, TRANSITION_MS } from "@/hooks/useGalleryImages";
export interface Frame {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  delivery?: { src: string; srcSet: string; width: number; height: number };
}
export default function Gallery({
  frames,
  hero = false,
  children,
}: {
  frames: Frame[];
  hero?: boolean;
  children?: React.ReactNode;
}) {
  const [retry, setRetry] = useState(0);
  const [broken, setBroken] = useState<string | null>(null);
  const pictures = useMemo(
    () =>
      frames.map((frame) => {
        const { width, height } = frame.delivery ?? frame;
        const ratio = width && height ? width / height : null;
        // Match the visible image inside the gallery's contained frame.
        const sizes = hero
          ? "max(100vw, min(141svh, 1275px))"
          : ratio
            ? `(max-width: 680px) min(100vw, max(${Math.round(280 * ratio)}px, ${Math.round(59 * ratio)}svh)), min(100vw, clamp(${Math.round(320 * ratio)}px, ${Math.round(60 * ratio)}vw, ${Math.round(720 * ratio)}px))`
            : "100vw";
        if (frame.delivery) return { ...frame.delivery, sizes };
        return getImageProps({
          src: frame.src,
          alt: frame.alt,
          fill: true,
          sizes,
          quality: hero && frame === frames[0] ? 75 : 78,
          priority: hero,
        }).props;
      }),
    [frames, hero],
  );
  const urls = useMemo(() => pictures.map((p) => p.src), [pictures]);
  const sources = useMemo(
    () =>
      Object.fromEntries(
        pictures.map(({ src, srcSet, sizes }) => [src, { srcSet, sizes }]),
      ),
    [pictures],
  );
  const gallery = useGalleryImages(urls, {
    activation: "near-viewport",
    sources,
  });
  const show = (index: number, outgoing: boolean) => {
    const p = pictures[index];
    return (
      <img
        key={p.src + retry}
        src={p.src}
        srcSet={p.srcSet}
        sizes={p.sizes}
        width={frames[index].delivery?.width ?? frames[index].width}
        height={frames[index].delivery?.height ?? frames[index].height}
        alt={outgoing ? "" : frames[index].alt}
        aria-hidden={outgoing || undefined}
        className={
          outgoing
            ? "outgoing"
            : gallery.incomingVisible
              ? "visible"
              : "incoming"
        }
        style={{ transitionDuration: `${TRANSITION_MS}ms` }}
        decoding="async"
        loading={hero ? "eager" : "lazy"}
        fetchPriority={hero && index === 0 ? "high" : "auto"}
        onLoad={() => {
          if (!outgoing) {
            gallery.activate();
            setBroken((previous) => (previous === p.src ? null : previous));
          }
        }}
        onError={(event) => {
          if (outgoing) return;
          const image = event.currentTarget;
          // A local original is available if its responsive derivative cannot be served.
          if (
            frames[index].src.startsWith("/") &&
            image.hasAttribute("srcset")
          ) {
            image.removeAttribute("srcset");
            image.src = frames[index].src;
          } else {
            setBroken(p.src);
            if (frames.length > 1 && gallery.pendingIndex === null)
              gallery.showImage(index + 1);
          }
        }}
      />
    );
  };
  const unavailable = broken === urls[gallery.displayedIndex];
  return (
    <section
      className={hero ? "hero gallery" : "detail-gallery gallery"}
      data-enter={hero || undefined}
      data-scroll-photo={hero ? undefined : ""}
      aria-label={hero ? "Company capabilities" : "Development gallery"}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") gallery.next();
        else if (event.key === "ArrowLeft") gallery.previous();
      }}
    >
      <div
        className="gallery-media"
        data-enter-media
        data-unavailable={unavailable || undefined}
      >
        {gallery.outgoingIndex !== null && show(gallery.outgoingIndex, true)}
        {show(gallery.displayedIndex, false)}
      </div>
      {children}
      {unavailable && !hero && (
        <div className="image-recovery" role="status">
          <span>This view is unavailable.</span>
          <button
            type="button"
            className="btn outline"
            onClick={() => {
              setBroken(null);
              setRetry((n) => n + 1);
            }}
          >
            Retry image
          </button>
        </div>
      )}
      <div className="gallery-foot">
        <span className="gallery-status" role="status">
          {unavailable || gallery.errorIndex !== null
            ? "Image unavailable. Choose another view."
            : gallery.pendingIndex !== null
              ? "Loading image…"
              : null}
        </span>
        {gallery.hasMultipleImages && (
          <div className="controls">
            <button
              type="button"
              onClick={gallery.previous}
              aria-label="Previous image"
            >
              <ArrowLeft />
            </button>
            <span aria-live="polite">
              {String(gallery.displayedIndex + 1).padStart(2, "0")} /{" "}
              {String(frames.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              aria-label="Next image"
              onClick={gallery.next}
            >
              <ArrowRight />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
