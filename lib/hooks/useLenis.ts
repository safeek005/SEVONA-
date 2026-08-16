"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

/**
 * Initializes Lenis smooth scroll for the whole document.
 *
 * Returns a ref to the Lenis instance so callers (namely the opening
 * sequence, which needs to hold scroll during the intro) can call
 * `.stop()` / `.start()` directly rather than fighting Lenis with
 * `document.body.style.overflow`, which Lenis doesn't observe.
 *
 * When the user prefers reduced motion, Lenis is never instantiated
 * at all — native scroll behavior is a better default than a
 * smoothed scroll for anyone who's asked for less motion.
 */
export function useLenis(reducedMotion: boolean) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;
    if (window.matchMedia("(max-width: 768px)").matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => 1 - Math.pow(1 - t, 3), // matches the site's ease-out character
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  return lenisRef;
}
