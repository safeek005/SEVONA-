"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { LOADING_STAGE_MS, TIMING, Stage } from "@/lib/tokens";
import { HeroContent } from "@/types";
import { useLenis } from "@/lib/hooks/useLenis";
import { useNavVisibility } from "@/lib/context/NavVisibilityContext";
import { Atmosphere } from "./Atmosphere";
import { Grain } from "./Grain";
import { Hero } from "./Hero";

interface OpeningExperienceProps {
  heroContent: HeroContent;
}

/**
 * Owns the entire opening sequence's timing:
 *
 *   loading → constructing → settling → ready
 *
 * See the Opening Experience design document for the full rationale.
 * This component only sequences state — every visual decision lives
 * in the child components it renders, and every word of copy is
 * passed in from the Server Component that fetched it (`app/page.tsx`),
 * not looked up here. That's what keeps this whole subtree free of
 * `async` and safe to mark `"use client"`.
 *
 * Nav itself is mounted globally in app/layout.tsx (it has to render
 * on every route, not just this one) — this component only reaches
 * up through NavVisibilityContext to tell it when to appear.
 */
export function OpeningExperience({ heroContent }: OpeningExperienceProps) {
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = Boolean(prefersReducedMotion);

  const [stage, setStage] = useState<Stage>("loading");
  const [envVisible, setEnvVisible] = useState(reducedMotion);
  const [subStage, setSubStage] = useState(0); // 0 none, 1 eyebrow, 2 headline, 3 lead, 4 cta, 5 nav

  const canSkip = useRef(false);
  const lenisRef = useLenis(reducedMotion);
  const { setNavVisible } = useNavVisibility();

  // Browsers restore a remembered scroll position on reload by
  // default. Combined with a scroll lock that only engages after
  // mount, that's another way to land mid-page for a frame before
  // snapping back to the top — disable it and force top explicitly,
  // as early as possible, on top of the declarative lock below.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    return () => {
      window.history.scrollRestoration = previous;
    };
  }, []);

  // The environment is the very first thing to appear — before any
  // text, before the sequence even begins counting down.
  useEffect(() => {
    if (reducedMotion) {
      setEnvVisible(true);
      return;
    }
    let raf2: number | null = null;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setEnvVisible(true));
    });
    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, [reducedMotion]);

  // Stage timers.
  useEffect(() => {
    if (reducedMotion) {
      setStage("ready");
      return;
    }
    const skipTimer = setTimeout(() => {
      canSkip.current = true;
    }, 500);
    const t1 = setTimeout(() => setStage("constructing"), LOADING_STAGE_MS);
    const t2 = setTimeout(() => setStage("settling"), LOADING_STAGE_MS + TIMING.constructMs);
    const t3 = setTimeout(() => setStage("ready"), LOADING_STAGE_MS + TIMING.constructMs + TIMING.settleMs);
    return () => {
      clearTimeout(skipTimer);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [reducedMotion]);

  // Hero content stagger — nav is deliberately last, and stays
  // non-interactive until it appears.
  useEffect(() => {
    if (stage !== "ready") {
      setSubStage(0);
      return;
    }
    if (reducedMotion) {
      setSubStage(5);
      return;
    }
    const s1 = setTimeout(() => setSubStage(1), 100);
    const s2 = setTimeout(() => setSubStage(2), 320);
    const s3 = setTimeout(() => setSubStage(3), 540);
    const s4 = setTimeout(() => setSubStage(4), 760);
    const s5 = setTimeout(() => setSubStage(5), 1500);
    return () => {
      clearTimeout(s1);
      clearTimeout(s2);
      clearTimeout(s3);
      clearTimeout(s4);
      clearTimeout(s5);
    };
  }, [stage, reducedMotion]);

  // Lenis start/stop during the intro. Scroll locking itself is
  // handled declaratively below (see the <style> tag in the return),
  // not imperatively here — imperative `document.body.style.overflow`
  // only runs after first paint, which is exactly what let a sliver
  // of the page beneath the hero flash into view before the lock
  // engaged. A style tag rendered as part of JSX, gated on `stage`,
  // is present in the very first HTML the server sends — there's no
  // window for it to be missing.
  useEffect(() => {
    if (typeof document === "undefined") return;

    if (stage === "ready") {
      lenisRef.current?.start();
      return;
    }

    lenisRef.current?.stop();

    const skip = () => {
      if (!canSkip.current) return;
      setStage("ready");
    };
    window.addEventListener("wheel", skip, { passive: true });
    window.addEventListener("touchstart", skip, { passive: true });
    window.addEventListener("keydown", skip);
    window.addEventListener("click", skip);
    return () => {
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchstart", skip);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("click", skip);
    };
  }, [stage, lenisRef]);

  // Nav is deliberately the last thing to arrive — push that state up
  // to the shared context instead of rendering Nav locally.
  useEffect(() => {
    setNavVisible(stage === "ready" && subStage >= 5);
  }, [stage, subStage, setNavVisible]);

  return (
    <>
      {/* Declarative scroll lock — `stage` starts at "loading" in
          useState, identically on server and client, so this tag is
          already present in the first HTML painted. No JS timing
          dependency, no flash. */}
      {stage !== "ready" && <style>{"body { overflow: hidden; }"}</style>}
      <Atmosphere active={envVisible} reducedMotion={reducedMotion} />
      <Grain />
      <Hero stage={stage} subStage={subStage} envVisible={envVisible} reducedMotion={reducedMotion} content={heroContent} />
    </>
  );
}
