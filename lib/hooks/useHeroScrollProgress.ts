"use client";

import { RefObject, useEffect, useState } from "react";
import { useMotionValue, useTransform, MotionValue } from "framer-motion";

interface HeroScrollTransforms {
  scale: MotionValue<number>;
  y: MotionValue<number>;
  opacity: MotionValue<number>;
}

/**
 * Continuous, Apple-like scroll transform: the hero shrinks and
 * lifts toward the nav rather than cutting to a separate state.
 * Progress reaches 1 after scrolling 85% of the hero's own height.
 *
 * Driven entirely through motion values — scrolling updates the DOM
 * directly via Framer Motion's own scheduler, not React state, which
 * is the difference between this and a naive `onScroll` + `setState`
 * implementation at this frequency.
 */
export function useHeroScrollProgress(heroRef: RefObject<HTMLElement>, active: boolean): HeroScrollTransforms {
  const [heroHeight, setHeroHeight] = useState(900);
  const scrollY = useMotionValue(0);

  useEffect(() => {
    const measure = () => {
      if (heroRef.current) setHeroHeight(heroRef.current.offsetHeight);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [heroRef]);

  useEffect(() => {
    if (!active || typeof window === "undefined") return;
    if (window.matchMedia("(max-width: 768px)").matches) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        scrollY.set(window.scrollY || 0);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [active, scrollY]);

  const progress = useTransform(scrollY, (v) => Math.min(v / (heroHeight * 0.85), 1));
  const scale = useTransform(progress, (p) => Math.max(1 - p * 0.56, 0.42));
  const y = useTransform(progress, (p) => -p * 58);
  const opacity = useTransform(progress, (p) => Math.max(1 - p * 1.2, 0));

  return { scale, y, opacity };
}
