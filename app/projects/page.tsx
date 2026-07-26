import type { Metadata } from "next";
import { getSEO, getPublishedProjects } from "@/lib/content";
import { EditorialProjectShowcase } from "@/components/work/EditorialProjectShowcase";
import { Reveal } from "@/components/ui/Reveal";
import { COLOR } from "@/lib/tokens";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSEO("work");
  return { title: seo.title, description: seo.description };
}

/**
 * The editorial showcase — "Selected Work" introduction, then every
 * published project at significant scale, alternating layouts for
 * rhythm. The old numbered text list is retired; a project index
 * that never shows the work was always a strange way to sell it.
 */
export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return (
    <main>
      {/* Selected Work — dark introduction */}
      <section style={{ backgroundColor: COLOR.ink }}>
        <div className="max-w-4xl mx-auto px-6 md:px-10" style={{ paddingTop: 170, paddingBottom: 88 }}>
          <Reveal>
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 680, fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(250,249,246,0.45)", marginBottom: 20 }}>
              Selected Work
            </p>
            <h1 style={{ fontFamily: "var(--font-sans)", fontWeight: 655, fontSize: "clamp(2.4rem, 5.6vw, 4rem)", color: COLOR.reverse, letterSpacing: "-0.015em", lineHeight: 1.08, margin: "0 0 24px 0", maxWidth: 700 }}>
              Work that survived its own scrutiny.
            </h1>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 17, lineHeight: 1.7, color: "rgba(250,249,246,0.6)", margin: 0, maxWidth: 540 }}>
              Every project here is real, shipped, and documented honestly — the decisions,
              the trade-offs, and the parts that went wrong before they went right.
            </p>
          </Reveal>
        </div>
      </section>

      {/* The showcase itself — light, letting the imagery carry the page */}
      <section style={{ backgroundColor: COLOR.paper, paddingTop: 104, paddingBottom: 140 }}>
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <EditorialProjectShowcase projects={projects} />
        </div>
      </section>
    </main>
  );
}
