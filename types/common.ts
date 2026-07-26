/**
 * Shared primitives. Every other type file imports from here rather
 * than redefining these shapes locally — the point of a content
 * architecture is that "what is a status" has exactly one answer.
 */

export type Slug = string;

/** Deliberately a small closed union, not a free-text string — the
 *  whole site's honesty framework (Story, Case Studies) depends on
 *  status being one of a few known, meaningful values, not whatever
 *  string a future editor happens to type. */
export type ContentStatus = "live" | "concept" | "in-progress" | "archived";

export interface CTA {
  label: string;
  href: string;
}

export interface SEOMetadata {
  title: string;
  description: string;
  ogImage?: string;
  noIndex?: boolean;
}

/**
 * Anything with an `order` can be resequenced by editing a number —
 * never by cutting and pasting JSX. Every list-type content model
 * (projects, capabilities, process steps, nav links, social links)
 * implements this.
 */
export interface Orderable {
  order: number;
}

/**
 * Anything with `published` can be added to a data file long before
 * it should appear on the live site, or retired without deleting its
 * history. Accessor functions filter on this — components never
 * see unpublished content and never need an `if` statement to hide it.
 */
export interface Publishable {
  published: boolean;
}
