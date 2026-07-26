import { projects } from "@/content/projects";
import { Project } from "@/types";

/**
 * Every accessor in `lib/content/*` is `async` and returns a
 * `Promise`, even though right now it just filters and sorts a plain
 * array imported from `/content`. That's deliberate, not decorative:
 *
 * Today:      `const p = projects.find(...)`               — synchronous, static import
 * With a CMS: `const p = await sanityClient.fetch(query)`   — asynchronous, network call
 *
 * Because every call site already does `await getProjectBySlug(...)`,
 * swapping the *implementation* of this file for a real Sanity /
 * Contentful / Payload / Notion / markdown-frontmatter source later
 * is a change to this file alone. No Server Component, no page, and
 * no other accessor needs to change shape when that happens.
 */

export async function getAllProjects(): Promise<Project[]> {
  return [...projects].sort((a, b) => a.order - b.order);
}

export async function getPublishedProjects(): Promise<Project[]> {
  const all = await getAllProjects();
  return all.filter((p) => p.published);
}

/** Homepage-only. Independent of `published` — a project can be
 *  published and visible on the all-projects page without ever
 *  appearing here, and vice versa isn't possible (a project can't be
 *  featured without being published; see getAllProjects filtering
 *  upstream in practice, enforced by content discipline rather than
 *  a runtime check, since `featured` implies "show it," which
 *  requires it to exist as a real page). */
export async function getFeaturedProjects(): Promise<Project[]> {
  const published = await getPublishedProjects();
  return published.filter((p) => p.featured);
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const all = await getAllProjects();
  return all.find((p) => p.slug === slug && p.published);
}

/** Used by `generateStaticParams()` in the dynamic project route. */
export async function getAllProjectSlugs(): Promise<string[]> {
  const published = await getPublishedProjects();
  return published.map((p) => p.slug);
}
