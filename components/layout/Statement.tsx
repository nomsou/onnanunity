"use client";
import { useEffect, useRef } from "react";

export default function Statement({ children }: { children: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let active = true;
    let cleanup: (() => void) | undefined;
    // Load the supplied moment as a native browser module, outside the app bundle.
    const source = "/assets/moments/moments.js";
    import(/* webpackIgnore: true */ source)
      .then(async (kit) => {
        if (!active) return;
        const moment = await kit.mount(node);
        cleanup = () => moment?.destroy?.();
        if (!active) cleanup();
      })
      .catch(() => {
        /* The statement is readable before enhancement. */
      });
    return () => {
      active = false;
      cleanup?.();
    };
  }, []);
  return (
    <p
      key={children}
      ref={ref}
      role="group"
      data-moment="word-highlight"
      className="statement"
    >
      {children}
    </p>
  );
}
