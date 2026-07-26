import { CTA, ContentStatus, Orderable, Publishable, Slug } from "./common";

/** A single labeled fact shown in a project's hero, e.g. "Sector". */
export interface ProjectFact {
  label: string;
  value: string;
}

/**
 * One beat of the five-part homepage teaser story (Problem / Thinking
 * / Design / Engineering / Result) — see the Case Studies design doc.
 * `label` is data, not a hardcoded heading, specifically so a project
 * like Continuum can relabel its own last beat ("Where It Stands")
 * without a component needing a special case for it.
 */
export interface CaseStudyBeat {
  label: string;
  body: string;
}

/** One mark on a project's timeline spine, e.g. CivicOS's "Week 1". */
export interface TimelineEntry {
  marker: string;
  note?: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
}

/**
 * The fuller, sixteen-beat content for a project's own dedicated
 * page (see the Case Study Pages design doc). Optional on `Project`
 * because a project can exist — and even be linked from the homepage
 * teaser — before its dedicated page is written.
 */
export interface DocumentaryContent {
  openingDevice: "sentence" | "silence" | "image" | "typography";
  openingLine?: string;
  heroFacts: ProjectFact[];
  context: string;
  problem: string;
  research: string;
  constraints: string;
  thinking: string;
  designDecisions: string;
  engineeringDecisions: string;
  /** Omitted entirely, not filled with a placeholder, for a project
   *  too early to have one honestly (see Continuum). */
  systemArchitecture?: string;
  motionPhilosophy: string;
  failuresEncountered: string;
  tradeOffsMade: string;
  outcome: string;
  /** Defaults to "Final Outcome" at render time if unset. Continuum
   *  sets this to "What Exists So Far" instead. */
  outcomeLabel?: string;
  lessonsLearned: string;
  /** Defaults to "Lessons Learned" if unset. */
  lessonsLabel?: string;
  reflection: string;
  timeline?: TimelineEntry[];
  /** The one other project this page links to — the site's cross-link
   *  ring is expressed entirely as data, one field per project. */
  crossLinkSlug?: Slug;
  /** Real screenshots of the shipped project, shown in the case
   *  study's gallery — used only for real, actually-built projects.
   *  A fictional/conceptual project simply omits this. */
  images?: ProjectImage[];
}

export type ProjectCardMotif = "bars" | "mesh" | "telemetry" | "none";

export interface Project extends Orderable, Publishable {
  slug: Slug;
  name: string;
  sector: string;
  status: ContentStatus;
  year: string;
  /** The short line shown in a compact list — homepage "Selected Work"
   *  row, nav previews, anywhere the project needs one line, not five. */
  summary: string;
  /** Controls homepage visibility, independent of `published`. A
   *  project can be published (has a real page, appears on the
   *  all-projects page) without being featured (doesn't appear on
   *  the homepage) — and featured status can change without touching
   *  `published`, `order`, or anything else. */
  featured: boolean;
  /** Which abstract companion motif a featured card shows when no
   *  real cover image exists — reuses the same visual vocabulary as
   *  a fictional project's dedicated page. Ignored once `coverImage`
   *  is set. */
  cardMotif: ProjectCardMotif;
  /** A real screenshot of the shipped project. Set this and the card
   *  /case-study hero use it in place of the abstract `cardMotif`. */
  coverImage?: ProjectImage;
  liveUrl?: string;
  teaser: CaseStudyBeat[];
  documentary?: DocumentaryContent;
}

export interface Product extends Orderable, Publishable {
  slug: Slug;
  name: string;
  status: ContentStatus;
  summary: string;
  cta?: CTA;
}
