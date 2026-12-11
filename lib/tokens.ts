/**
 * SEVONA — Design tokens & shared contact utilities
 */

export const COLOR = {
  ink: "#141311",
  inkSoft: "#1E1D1A",
  paper: "#FCFCFB",
  paperDeep: "#F3F3F0",
  paperWarm: "#ECEBE6",
  graphite: "#5B5852",
  reverse: "#FAF9F6",
  signal: "#2E43E0",
  signalHover: "#2234BA",
  signalDark: "#5468FF",
  border: "rgba(20,19,17,0.1)",
  borderStrong: "rgba(20,19,17,0.18)",
  borderDark: "rgba(250,249,246,0.12)",
} as const;

export const EASE = {
  macro: [0.16, 0.84, 0.44, 1] as [number, number, number, number],
  standard: [0.2, 0.8, 0.2, 1] as [number, number, number, number],
  micro: [0.2, 0.8, 0.2, 1] as [number, number, number, number],
  reveal: "easeOut" as const,
} as const;

/**
 * Purposeful, fast opening choreography (~1.05s total, never blocks
 * scrolling or delays access to the headline and CTAs).
 */
export const TIMING = {
  introSplitHoldMs: 70,
  constructMs: 520,
  poiseBeatMs: 130,
  flightMs: 560,
  backdropFadeMs: 420,
  wordmarkResolveDelayMs: 220,
  wordmarkResolveMs: 320,
  heroRevealDelayMs: 250,
  heroRevealMs: 400,
} as const;

export const LOADING_STAGE_MS = TIMING.introSplitHoldMs + TIMING.constructMs;

export const CONTAINER_CLASS = "max-w-[90rem] mx-auto px-4 sm:px-8 lg:px-12 xl:px-14";

export const FONT_WEIGHT = {
  display: 655,
  heading: 620,
  nav: 650,
  signature: 560,
  body: 440,
} as const;

export type Stage = "loading" | "constructing" | "ready";

export const WHATSAPP_NUMBER = "917200268812";
export const WHATSAPP_DISPLAY = "+91 72002 68812";
export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi SEVONA, I\u2019m looking for a website for my business.";

export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const SERVICE_WHATSAPP_MESSAGES: Record<string, string> = {
  "business-websites":
    "Hi SEVONA, I\u2019m interested in a business website for my company.",
  "online-stores":
    "Hi SEVONA, I\u2019m interested in building an online store for my business.",
  portfolios:
    "Hi SEVONA, I\u2019m interested in a portfolio website to showcase my work.",
  "custom-websites":
    "Hi SEVONA, I\u2019m interested in a custom web experience tailored to my business.",
};

export function getServiceWhatsAppUrl(slug: string): string {
  return buildWhatsAppUrl(SERVICE_WHATSAPP_MESSAGES[slug] ?? DEFAULT_WHATSAPP_MESSAGE);
}
