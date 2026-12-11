"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";

export type OpeningPhase = "constructing" | "flying" | "ready";

interface OpeningContextValue {
  phase: OpeningPhase;
  reducedMotion: boolean;
  heroVRef: React.RefObject<HTMLSpanElement>;
  startFlight: () => void;
  completeIntro: () => void;
}

const OpeningContext = createContext<OpeningContextValue | null>(null);

/**
 * In-memory per-visit flag: runs the full-viewport V opening + flight into Hero
 * on initial visit or browser refresh of "/", never on internal navigation.
 */
let hasCompletedIntroThisVisit = false;

export function resetIntroFlagForTests() {
  hasCompletedIntroThisVisit = false;
}

export function OpeningProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = Boolean(prefersReducedMotion);

  const shouldRunOnInitialMount =
    isHome && !(typeof window !== "undefined" && hasCompletedIntroThisVisit);

  const [phase, setPhase] = useState<OpeningPhase>(() =>
    shouldRunOnInitialMount ? "constructing" : "ready"
  );

  const heroVRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!isHome) {
      if (typeof window !== "undefined") {
        hasCompletedIntroThisVisit = true;
      }
      setPhase("ready");
      return;
    }

    if (reducedMotion || hasCompletedIntroThisVisit) {
      hasCompletedIntroThisVisit = true;
      setPhase("ready");
    }
  }, [isHome, reducedMotion]);

  const startFlight = useCallback(() => {
    setPhase((prev) => (prev === "constructing" ? "flying" : prev));
  }, []);

  const completeIntro = useCallback(() => {
    if (typeof window !== "undefined") {
      hasCompletedIntroThisVisit = true;
    }
    setPhase("ready");
  }, []);

  return (
    <OpeningContext.Provider value={{ phase, reducedMotion, heroVRef, startFlight, completeIntro }}>
      {children}
    </OpeningContext.Provider>
  );
}

export function useOpening() {
  const ctx = useContext(OpeningContext);
  if (!ctx) {
    throw new Error("useOpening must be used inside OpeningProvider");
  }
  return ctx;
}
