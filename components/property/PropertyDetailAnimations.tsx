"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Keep property content server-rendered; animate only marked descendants. */
export default function PropertyDetailAnimations({
  children,
}: {
  children: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", (context) => {
      const heroImage = root.querySelector("[data-property-hero-image]");
      if (heroImage) {
        // Animate the wrapper, never the image layers managed by the gallery.
        gsap.from(heroImage, {
          scale: 1.035,
          duration: 1.1,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      gsap.from(root.querySelectorAll("[data-property-hero-copy]"), {
        y: 24,
        opacity: 0.65,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "opacity,transform",
      });

      // Content is visible by default. Apply a short reveal only on entry,
      // not a persistent opacity:0 state that can survive route changes.
      const reveal = (trigger: Element, targets: Element | Element[], stagger = 0) => {
        ScrollTrigger.create({
          trigger,
          start: "top 95%",
          once: true,
          onEnter: () => {
            context.add(() => gsap.fromTo(
              targets,
              { y: 20, opacity: 0.55 },
              {
                y: 0,
                opacity: 1,
                duration: 0.65,
                stagger,
                ease: "power3.out",
                clearProps: "opacity,transform",
              },
            ));
          },
        });
      };

      root.querySelectorAll("[data-property-reveal]").forEach((element) => {
        reveal(element, element);
      });
      root.querySelectorAll("[data-property-reveal-group]").forEach((group) => {
        reveal(group, Array.from(group.children), 0.055);
      });

      const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => cancelAnimationFrame(frame);
    });

    return () => media.revert();
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
