import { Orderable, Publishable, Slug } from "./common";

/**
 * A Capabilities chapter — this is SEVONA's "services" content model.
 * There is deliberately no separate, parallel `Service` type: the
 * brief's request for an editable Services list and the site's own
 * Capabilities Experience are the same list, described two ways. A
 * second, competing list would just be a second source of truth for
 * an editor to keep in sync by hand.
 */
export interface Capability extends Orderable, Publishable {
  slug: Slug;
  title: string;
  subhead: string;
  why: string;
  problem: string;
  approach: string;
  clientExperience: string;
  timelessness: string;
  /** Plain description of the chapter's companion visual (e.g.
   *  "hairline guides drifting into alignment") — content, not a
   *  design decision, since which motif belongs to which chapter is
   *  itself something an editor should be able to see and adjust. */
  visualMotif: string;
}
