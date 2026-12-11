"use client";

import { COLOR } from "@/lib/tokens";
import { HeroContent } from "@/types";
import { useOpening } from "@/lib/context/OpeningContext";
import { Hero } from "./Hero";

interface OpeningExperienceProps {
  heroContent: HeroContent;
}

/**
 * Connects Hero branding + coordinated reveal to OpeningContext so the opening V
 * lands seamlessly onto the real Hero Wordmark without duplicate marks or jumps.
 */
export function OpeningExperience({ heroContent }: OpeningExperienceProps) {
  const { phase, reducedMotion, heroVRef } = useOpening();

  return (
    <div style={{ backgroundColor: COLOR.paper, borderBottom: `1px solid ${COLOR.border}` }}>
      <Hero
        phase={phase}
        reducedMotion={reducedMotion}
        heroVRef={heroVRef}
        content={heroContent}
      />
    </div>
  );
}
