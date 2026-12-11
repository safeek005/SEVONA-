import { CTA, ContentStatus, Orderable, Publishable, Slug } from "./common";

export interface ProjectFact {
  label: string;
  value: string;
}

export interface CaseStudyBeat {
  label: string;
  body: string;
}

export interface TimelineEntry {
  marker: string;
  note?: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface DocumentaryContent {
  openingDevice: "sentence" | "silence" | "image" | "typography";
  openingLine?: string;
  heroFacts: ProjectFact[];
  whatItIs: string;
  whatItNeeded: string;
  whatWeBuilt: string;
  designDecisions: string;
  engineeringDecisions: string;
  tradeOffsMade: string;
  outcome: string;
  outcomeLabel?: string;
  reflection?: string;
  crossLinkSlug?: Slug;
  images?: ProjectImage[];
}

export type ProjectCardMotif = "bars" | "mesh" | "telemetry" | "none";

export interface Project extends Orderable, Publishable {
  slug: Slug;
  name: string;
  sector: string;
  websiteType: string;
  kindLabel: string;
  status: ContentStatus;
  statusLabel: string;
  statusNote?: string;
  year: string;
  summary: string;
  featured: boolean;
  cardMotif: ProjectCardMotif;
  coverImage?: ProjectImage;
  liveUrl?: string;
  stack: string[];
  deliverables: string[];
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
