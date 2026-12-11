"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { LOADING_STAGE_MS, TIMING, Stage, COLOR } from "@/lib/tokens";
import { HeroContent } from "@/types";
import { useLenis } from "@/lib/hooks/useLenis";
import { Hero } from "./Hero";

interface OpeningExperienceProps {
  heroContent: HeroContent;
}

/**
 * Preserves SEVONA's recognizable V-construction opening sequence without
 * locking scroll or delaying access to the headline, collage, or CTAs.
 */
export function OpeningExperience({ heroContent }: OpeningExperienceProps) {
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = Boolean(prefersReducedMotion);
  const [stage, setStage] = useState<Stage>("loading");

  useLenis(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setStage("ready");
      return;
    }

    if (typeof window !== "undefined" && sessionStorage.getItem("sevona_intro_seen") === "1") {
      setStage("ready");
      return;
    }

    const t1 = setTimeout(() => setStage("constructing"), LOADING_STAGE_MS);
    const t2 = setTimeout(() => {
      setStage("ready");
      if (typeof window !== "undefined") {
        sessionStorage.setItem("sevona_intro_seen", "1");
      }
    }, LOADING_STAGE_MS + TIMING.constructMs);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [reducedMotion]);

  return (
    <div style={{ backgroundColor: COLOR.paper, borderBottom: `1px solid ${COLOR.border}` }}>
      <Hero stage={stage} reducedMotion={reducedMotion} content={heroContent} />
    </div>
  );
}
