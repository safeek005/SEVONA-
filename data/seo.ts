import { SEOMetadata } from "@/types";

/**
 * Keyed by a page identifier, not a URL — so moving a route later
 * (changing `/work/[slug]` to `/case-studies/[slug]`, say) never
 * requires touching this file. `home` is the fallback every other
 * key inherits from via `getSEO()` in lib/content/seo.ts.
 */
export const seoDefaults: Record<string, SEOMetadata> = {
  home: {
    title: "SEVONA — Digital Product Studio",
    description:
      "SEVONA is a digital product studio. Every interface we ship is treated like it has to last a decade — because it does.",
  },
  work: {
    title: "Selected Work — SEVONA",
    description: "Four projects. Four different problems. The same standard applied to all of them.",
  },
};

/**
 * Per-project SEO is derived from project content itself (see
 * lib/content/seo.ts) rather than duplicated here — a project's
 * `summary` field already is its own description.
 */
