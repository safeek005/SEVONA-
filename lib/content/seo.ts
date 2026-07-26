import { seoDefaults } from "@/data/seo";
import { getProjectBySlug } from "./projects";
import { SEOMetadata } from "@/types";

export async function getSEO(pageKey: string): Promise<SEOMetadata> {
  return seoDefaults[pageKey] ?? seoDefaults.home;
}

/**
 * A project's SEO is derived from its own content rather than
 * duplicated in data/seo.ts — `summary` already is a description an
 * editor wrote on purpose. If a project ever needs SEO copy that
 * diverges from its on-page summary, add an optional `seo` field to
 * `Project` rather than maintaining a second, parallel description.
 */
export async function getProjectSEO(slug: string): Promise<SEOMetadata | undefined> {
  const project = await getProjectBySlug(slug);
  if (!project) return undefined;
  return {
    title: `${project.name} — SEVONA`,
    description: project.summary,
  };
}
