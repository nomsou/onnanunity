"use client";

import { useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLenis } from "@studio-freight/react-lenis";

/**
 * Shared navigation helper for homepage section anchors.
 *
 * Homepage anchors such as "#anchor", "#portfolio" and "#mission" must work
 * from any route (property details pages, engineering services, contact).
 * On the homepage the visitor is scrolled directly; elsewhere the homepage is
 * loaded first and the scroll is performed once the section has rendered.
 * Plain paths are routed normally.
 */
export function useSectionNavigation() {
  const pathname = usePathname();
  const router = useRouter();
  const lenis = useLenis();

  const scrollToSection = useCallback(
    (target: string) => {
      const element = document.querySelector(target);
      if (!element) return;
      if (lenis) {
        lenis.scrollTo(element as HTMLElement, { duration: 1.2 });
      } else {
        element.scrollIntoView({ behavior: "smooth" });
      }
    },
    [lenis],
  );

  const navigate = useCallback(
    (target: string) => {
      if (target.startsWith("#")) {
        if (pathname !== "/") {
          router.push(`/${target}`);
          window.setTimeout(() => scrollToSection(target), 900);
        } else {
          scrollToSection(target);
        }
      } else {
        router.push(target);
      }
    },
    [pathname, router, scrollToSection],
  );

  return navigate;
}
