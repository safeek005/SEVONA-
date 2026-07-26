import Link from "next/link";
import { Project } from "@/types";
import { COLOR } from "@/lib/tokens";
import { FeaturedProjectCard } from "./FeaturedProjectCard";

interface FeaturedProjectsProps {
  projects: Project[];
}

/**
 * Renders exactly what it's given — `projects` is expected to already
 * be the featured-only, published, ordered list from
 * `getFeaturedProjects()`. This component has no opinion about which
 * projects those are; changing the homepage's curation is a content
 * edit (`featured: true/false` in content/projects.ts), never a
 * change here.
 */
export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  return (
    <section id="work" className="max-w-7xl mx-auto px-6 md:px-10">
      <p
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontFamily: "var(--font-sans)",
          fontWeight: 680,
          fontSize: 13,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: COLOR.graphite,
          margin: "0 0 40px 0",
        }}
      >
        <span aria-hidden="true" style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: COLOR.signal, display: "inline-block" }} />
        Featured work
      </p>

      <div className="grid md:grid-cols-3 gap-12">
        {projects.map((project) => (
          <FeaturedProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <div style={{ marginTop: 56, textAlign: "center" }}>
        <Link
          href="/projects"
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 680,
            fontSize: 14,
            letterSpacing: "0.03em",
            color: COLOR.ink,
            textDecoration: "none",
          }}
        >
          View All Projects →
        </Link>
      </div>
    </section>
  );
}
