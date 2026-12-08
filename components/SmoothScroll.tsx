"use client";
import { ReactLenis, useLenis } from "@studio-freight/react-lenis";
import { useEffect, useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)");
function subscribe(callback: () => void) {
  const m = reduced();
  m.addEventListener("change", callback);
  return () => m.removeEventListener("change", callback);
}
function Bridge() {
  const pathname = usePathname();
  const lenis = useLenis(() => ScrollTrigger.update());
  const previousPath = useRef(pathname);
  const historyPath = useRef<string | null>(null);

  useEffect(() => {
    const rememberHistoryPath = () => {
      historyPath.current = window.location.pathname;
    };
    window.addEventListener("popstate", rememberHistoryPath);
    return () => window.removeEventListener("popstate", rememberHistoryPath);
  }, []);

  useLayoutEffect(() => {
    const previous = previousPath.current;
    previousPath.current = pathname;
    if (previous === pathname) return;
    const restoringHistory = historyPath.current === pathname;
    historyPath.current = null;

    // Property slugs share a layout, so Next can leave its visible scroll
    // target in place when the detail content changes.
    if (
      !restoringHistory &&
      !window.location.hash &&
      previous.startsWith("/properties/") &&
      pathname.startsWith("/properties/")
    ) {
      if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, lenis]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const motion = "/assets/motion/motion.js";
    import(/* webpackIgnore: true */ motion)
      .then((kit) => kit.refresh())
      .catch(() => {});
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-scroll-photo]").forEach((frame) => {
        const photo = frame.querySelector("img, .gallery-media");
        if (!photo) return;
        gsap.fromTo(
          photo,
          { "--scroll-photo-scale": 1.075 },
          {
            "--scroll-photo-scale": 1,
            duration: 0.85,
            ease: "power2.out",
            clearProps: "--scroll-photo-scale",
            immediateRender: false,
            scrollTrigger: { trigger: frame, start: "top 86%", once: true },
          },
        );
      });
    });
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    let active = true;
    document.fonts.ready.then(() => {
      if (active) ScrollTrigger.refresh();
    });
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      media.revert();
    };
  }, [pathname]);
  return null;
}
export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const still = useSyncExternalStore(
    subscribe,
    () => reduced().matches,
    () => true,
  );
  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: !still }}>
      <Bridge />
      <div>{children}</div>
    </ReactLenis>
  );
}
