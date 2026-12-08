"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Shared gallery state management for the property image galleries.
 *
 * Separates the currently DISPLAYED image from the REQUESTED image so that the
 * active navigation pill, image counter and visible image always stay in sync.
 * The outgoing image remains visible (two overlapping layers with a crossfade)
 * until the requested image has downloaded and decoded.
 *
 * Also provides:
 * - Progressive preloading of adjacent images (after a transition completes).
 * - Optional near-viewport activation so off-screen sections do not download
 *   their photography until the visitor approaches them.
 * - A bounded preload queue with request deduplication, so preloading never
 *   floods the network or competes with critical page resources.
 * - Request tracking that makes rapid navigation safe: stale callbacks are
 *   ignored, the most recent request wins, and failed requests never break
 *   navigation or desynchronise the navigation indicators.
 */

const TRANSITION_MS = 260;
const NEIGHBOUR_PRELOAD_DELAY_MS = 120;
const MAX_CONCURRENT_PRELOADS = 2;

export interface UseGalleryOptions {
  /** Responsive candidates also used by the visible gallery image. */
  sources?: Record<string, { srcSet?: string; sizes?: string }>;
  /**
   * "immediate" activates the initial image straight away (above-the-fold
   * galleries such as The Madeira).
   * "near-viewport" waits until the section approaches the viewport before
   * downloading the first image, protecting initial page weight.
   */
  activation?: "immediate" | "near-viewport";
  /** Preload the previous and next images once a transition completes. */
  preloadNeighbours?: boolean;
}

export interface GalleryState {
  /** Index of the image currently shown to the visitor (committed). */
  displayedIndex: number;
  /** Index of the image being prepared for display, if any. */
  pendingIndex: number | null;
  /** Index of the outgoing image kept visible underneath the crossfade. */
  outgoingIndex: number | null;
  /** True once the incoming image has begun its crossfade. */
  incomingVisible: boolean;
  /** Index of an image that failed to load, cleared on the next navigation. */
  errorIndex: number | null;
  /** True when the initial image may be downloaded and displayed. */
  activated: boolean;
  /** Activate the initial image (used with "near-viewport" activation). */
  activate: () => void;
  hasMultipleImages: boolean;
  showImage: (index: number) => void;
  next: () => void;
  previous: () => void;
  clearOutgoing: () => void;
  clearError: () => void;
}

export function useGalleryImages(
  images: string[],
  options: UseGalleryOptions = {},
): GalleryState {
  const {
    activation = "immediate",
    preloadNeighbours = true,
    sources,
  } = options;

  const [displayedIndex, setDisplayedIndex] = useState(0);
  const [pendingIndex, setPendingIndex] = useState<number | null>(null);
  const [outgoingIndex, setOutgoingIndex] = useState<number | null>(null);
  const [incomingVisible, setIncomingVisible] = useState(true);
  const [errorIndex, setErrorIndex] = useState<number | null>(null);
  const [activated, setActivated] = useState(activation === "immediate");

  // Refs mirror state for stable callbacks (avoids stale closures).
  const displayedIndexRef = useRef(0);
  const requestIdRef = useRef(0);
  const targetRef = useRef(0);
  const mountedRef = useRef(true);
  const pendingLoads = useRef(
    new Map<string, { image: HTMLImageElement; ready: Promise<void> }>(),
  );
  const loadedUrlsRef = useRef<Set<string>>(new Set());
  const outgoingTimerRef = useRef<number | null>(null);
  const neighbourTimerRef = useRef<number | null>(null);
  const preloadQueueRef = useRef<string[]>([]);
  const activePreloadsRef = useRef(0);

  // URLs that are guaranteed unique - galleries with a single unique image
  // skip adjacent preloading entirely.
  const uniqueImages = [...new Set(images)];

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (outgoingTimerRef.current !== null) {
        window.clearTimeout(outgoingTimerRef.current);
        outgoingTimerRef.current = null;
      }
      if (neighbourTimerRef.current !== null) {
        window.clearTimeout(neighbourTimerRef.current);
        neighbourTimerRef.current = null;
      }
      preloadQueueRef.current = [];
    };
  }, []);

  /** Load and decode one image; resolves once it is ready to paint instantly. */
  const prepareImage = useCallback(
    (src: string, priority: "high" | "low" = "high"): Promise<void> => {
      if (loadedUrlsRef.current.has(src)) return Promise.resolve();
      const existing = pendingLoads.current.get(src);
      if (existing) {
        if (priority === "high") existing.image.fetchPriority = priority;
        return existing.ready;
      }
      const img = new Image();
      img.fetchPriority = priority;
      const ready = new Promise<void>((resolve, reject) => {
        img.decoding = "async";
        const loaded = new Promise<void>((res, rej) => {
          img.onload = () => res();
          img.onerror = () => rej(new Error(`Image failed to load: ${src}`));
        });
        const source = sources?.[src];
        if (source?.srcSet) {
          if (source.sizes) img.sizes = source.sizes;
          img.srcset = source.srcSet;
        }
        img.src = src;
        // decode() resolves once the image is ready to be painted without a
        // further decoding delay; fall back to the load event if unsupported.
        const decoded =
          typeof img.decode === "function"
            ? img.decode().catch(() => loaded)
            : loaded;
        Promise.all([loaded, decoded])
          .then(() => {
            loadedUrlsRef.current.add(src);
            resolve();
          })
          .catch(reject);
      }).finally(() => pendingLoads.current.delete(src));
      pendingLoads.current.set(src, { image: img, ready });
      return ready;
    },
    [sources],
  );

  /** Bounded preload queue so requests never compete with critical resources. */
  const enqueuePreload = useCallback(
    (srcs: string[]) => {
      for (const src of srcs) {
        if (!src || loadedUrlsRef.current.has(src)) continue;
        if (preloadQueueRef.current.includes(src)) continue;
        preloadQueueRef.current.push(src);
      }
      const pump = () => {
        if (!mountedRef.current) return;
        while (
          activePreloadsRef.current < MAX_CONCURRENT_PRELOADS &&
          preloadQueueRef.current.length > 0
        ) {
          const src = preloadQueueRef.current.shift();
          if (!src) continue;
          activePreloadsRef.current += 1;
          prepareImage(src, "low")
            .catch(() => {
              /* Failed preloads are retried naturally on explicit navigation. */
            })
            .finally(() => {
              activePreloadsRef.current -= 1;
              pump();
            });
        }
      };
      pump();
    },
    [prepareImage],
  );

  /** After a transition completes, prepare neighbouring images for the next navigation. */
  const scheduleNeighbourPreload = useCallback(
    (index: number) => {
      if (!preloadNeighbours || uniqueImages.length <= 1) return;
      if (neighbourTimerRef.current !== null) {
        window.clearTimeout(neighbourTimerRef.current);
      }
      neighbourTimerRef.current = window.setTimeout(() => {
        neighbourTimerRef.current = null;
        if (!mountedRef.current) return;
        const count = images.length;
        const nextImage = images[(index + 1) % count];
        const prevImage = images[(index - 1 + count) % count];
        enqueuePreload([...new Set([nextImage, prevImage])]);
      }, NEIGHBOUR_PRELOAD_DELAY_MS);
    },
    [images, uniqueImages.length, preloadNeighbours, enqueuePreload],
  );

  // Prepare neighbours of the initial image as soon as the gallery activates.
  useEffect(() => {
    if (!activated) return;
    scheduleNeighbourPreload(displayedIndexRef.current);
  }, [activated, scheduleNeighbourPreload]);

  const commitImage = useCallback(
    (index: number) => {
      // The image currently on screen becomes the outgoing layer and stays
      // visible underneath until the crossfade retires it.
      setOutgoingIndex(displayedIndexRef.current);
      displayedIndexRef.current = index;
      setDisplayedIndex(index);
      setIncomingVisible(false);
      setPendingIndex(null);
      setErrorIndex(null);

      // Begin the crossfade only after the incoming image has painted at
      // opacity 0 (double rAF guarantees the initial state is committed).
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (!mountedRef.current) return;
          setIncomingVisible(true);
        });
      });

      // Retire the outgoing layer once the crossfade has finished. Any timer
      // from a previous, superseded transition is replaced.
      if (outgoingTimerRef.current !== null) {
        window.clearTimeout(outgoingTimerRef.current);
      }
      outgoingTimerRef.current = window.setTimeout(() => {
        if (!mountedRef.current) return;
        setOutgoingIndex(null);
        outgoingTimerRef.current = null;
      }, TRANSITION_MS + 100);

      scheduleNeighbourPreload(index);
    },
    [scheduleNeighbourPreload],
  );

  const showImage = useCallback(
    (target: number) => {
      if (images.length === 0) return;
      // Explicit navigation also activates a gallery if the observer has not run.
      setActivated(true);
      const count = images.length;
      const index = ((target % count) + count) % count;

      targetRef.current = index;
      // Returning to the visible image cancels any pending navigation.
      if (index === displayedIndexRef.current) {
        ++requestIdRef.current;
        setPendingIndex(null);
        setErrorIndex(null);
        return;
      }

      const reqId = ++requestIdRef.current;
      setPendingIndex(index);

      prepareImage(images[index])
        .then(() => {
          // Ignore stale callbacks: only the most recent navigation request wins.
          if (!mountedRef.current || reqId !== requestIdRef.current) return;
          commitImage(index);
        })
        .catch(() => {
          // Keep the successfully displayed image visible and allow navigation.
          if (!mountedRef.current || reqId !== requestIdRef.current) return;
          setPendingIndex(null);
          setErrorIndex(index);
        });
    },
    [images, prepareImage, commitImage],
  );

  const next = useCallback(() => {
    // Rapid navigation walks forward from the pending target so repeated
    // clicks are never lost.
    const base = targetRef.current;
    showImage(base + 1);
  }, [showImage]);

  const previous = useCallback(() => {
    const base = targetRef.current;
    showImage(base - 1);
  }, [showImage]);

  const clearError = useCallback(() => setErrorIndex(null), []);

  const clearOutgoing = useCallback(() => {
    if (outgoingTimerRef.current !== null) {
      window.clearTimeout(outgoingTimerRef.current);
      outgoingTimerRef.current = null;
    }
    setOutgoingIndex(null);
  }, []);

  const activate = useCallback(() => setActivated(true), []);

  return {
    displayedIndex,
    pendingIndex,
    outgoingIndex,
    incomingVisible,
    errorIndex,
    activated,
    activate,
    hasMultipleImages: uniqueImages.length > 1,
    showImage,
    next,
    previous,
    clearOutgoing,
    clearError,
  };
}

export { TRANSITION_MS };

/**
 * Observe a section and activate (download) its gallery once the section
 * approaches the viewport. Used by the homepage property sections so that all
 * thirteen developments are not requested when the homepage first opens.
 */
export function useNearViewportActivation(
  ref: React.RefObject<HTMLElement | null>,
  onActivate: () => void,
  rootMargin = "600px 0px",
): boolean {
  const [nearViewport, setNearViewport] = useState(false);
  const callbackRef = useRef(onActivate);

  // Keep the latest callback without re-creating the observer.
  useEffect(() => {
    callbackRef.current = onActivate;
  }, [onActivate]);

  useEffect(() => {
    const el = ref.current;
    if (!el || nearViewport) return;
    // Environments without IntersectionObserver: activate once mounted.
    if (typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => {
        setNearViewport(true);
        callbackRef.current();
      }, 0);
      return () => window.clearTimeout(timer);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNearViewport(true);
          callbackRef.current();
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, nearViewport, rootMargin]);

  return nearViewport;
}
