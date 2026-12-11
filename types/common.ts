export type Slug = string;

export type ContentStatus = "live" | "concept" | "in-progress" | "archived";

export interface CTA {
  label: string;
  href: string;
  external?: boolean;
}

export interface SEOMetadata {
  title: string;
  description: string;
  ogImage?: string;
  noIndex?: boolean;
}

export interface Orderable {
  order: number;
}

export interface Publishable {
  published: boolean;
}
