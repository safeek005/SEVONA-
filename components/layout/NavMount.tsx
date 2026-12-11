"use client";

import { usePathname } from "next/navigation";
import { EASE, TIMING } from "@/lib/tokens";
import { useOpening } from "@/lib/context/OpeningContext";
import { NavLink } from "@/types";
import { Nav } from "./Nav";

interface NavMountProps {
  links: NavLink[];
}

export function NavMount({ links }: NavMountProps) {
  const pathname = usePathname();
  const { phase, reducedMotion } = useOpening();
  const isHome = pathname === "/";

  const navRevealed = !isHome || reducedMotion || phase === "flying" || phase === "ready";

  if (!isHome || reducedMotion || phase === "ready") {
    return <Nav links={links} visible />;
  }

  return (
    <div
      data-hero-reveal="true"
      style={{
        opacity: navRevealed ? 1 : 0,
        pointerEvents: "none",
        transition:
          phase === "flying"
            ? `opacity ${TIMING.heroRevealMs}ms cubic-bezier(${EASE.macro.join(",")}) ${TIMING.heroRevealDelayMs}ms`
            : "none",
      }}
    >
      <Nav links={links} visible />
    </div>
  );
}
