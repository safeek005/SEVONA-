import { Orderable, Publishable, Slug } from "./common";
import { SEOMetadata } from "./common";

/**
 * Not wired into any page yet. Defined now so that when a blog
 * exists, the shape of a post is already agreed on, and the accessor
 * pattern (`lib/content/blog.ts`) can be added the same way every
 * other domain was — without touching `Project`, `Capability`, or
 * anything else.
 */
export interface BlogPost extends Publishable {
  slug: Slug;
  title: string;
  excerpt: string;
  body: string;
  publishedAt: string;
  seo?: SEOMetadata;
}

export interface CareerListing extends Publishable, Orderable {
  slug: Slug;
  title: string;
  location: string;
  employmentType: string;
  description: string;
}

export interface DocPage extends Publishable, Orderable {
  slug: Slug;
  title: string;
  body: string;
}
