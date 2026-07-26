import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjectSlugs, getProjectBySlug, getProjectSEO, getAllProjects } from "@/lib/content";
import { DocumentaryContent } from "@/types";
import { COLOR } from "@/lib/tokens";
import { Reveal } from "@/components/ui/Reveal";

interface ProjectPageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const seo = await getProjectSEO(params.slug);
  if (!seo) return {};
  return { title: seo.title, description: seo.description };
}

const SECTION_ORDER: { key: keyof DocumentaryContent; label: string }[] = [
  { key: "context", label: "Context" },
  { key: "problem", label: "The Problem" },
  { key: "research", label: "Research" },
  { key: "constraints", label: "Constraints" },
  { key: "thinking", label: "Thinking" },
  { key: "designDecisions", label: "Design Decisions" },
  { key: "engineeringDecisions", label: "Engineering Decisions" },
  { key: "motionPhilosophy", label: "Motion Philosophy" },
  { key: "failuresEncountered", label: "Failures Encountered" },
  { key: "tradeOffsMade", label: "Trade-offs Made" },
];

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProjectBySlug(params.slug);
  if (!project || !project.documentary) notFound();
  const doc = project.documentary;

  const all = await getAllProjects();
  const crossLink = doc.crossLinkSlug ? all.find((p) => p.slug === doc.crossLinkSlug) : undefined;

  const bodySections = SECTION_ORDER.filter(({ key }) => typeof doc[key] === "string" && doc[key]);
  let sectionCount = 0;

  return (
    <main style={{ backgroundColor: COLOR.paper }}>
      {/* Hero */}
      <section style={{ paddingTop: 150, paddingBottom: 0 }}>
        <div className="max-w-4xl mx-auto px-6 md:px-10" style={{ marginBottom: 48 }}>
          <Reveal>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: COLOR.signal, marginBottom: 18, letterSpacing: "0.02em" }}>
              {project.sector} &middot; {project.status === "live" ? "Live" : project.status} &middot; {project.year}
            </p>
            <h1 style={{ fontFamily: "var(--font-sans)", fontWeight: 655, fontSize: "clamp(2.4rem, 6vw, 4.4rem)", color: COLOR.ink, letterSpacing: "-0.015em", lineHeight: 1.05, margin: 0 }}>
              {project.name}
            </h1>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 19, lineHeight: 1.6, color: COLOR.graphite, marginTop: 20, maxWidth: 620 }}>
              {project.summary}
            </p>
          </Reveal>
        </div>

        {project.coverImage && (
          <Reveal>
            <div className="max-w-5xl mx-auto px-6 md:px-10">
              <div style={{ position: "relative", width: "100%", aspectRatio: "16/10", border: `1px solid ${COLOR.border}`, overflow: "hidden", boxShadow: "0 30px 70px rgba(20,19,17,0.1)" }}>
                <Image src={project.coverImage.src} alt={project.coverImage.alt} fill sizes="(max-width: 1024px) 100vw, 1024px" style={{ objectFit: "cover", objectPosition: "top" }} priority />
              </div>
            </div>
          </Reveal>
        )}
      </section>

      {/* Facts band — real stat-card treatment, not a plain list */}
      <section style={{ backgroundColor: COLOR.ink }}>
        <div className="max-w-5xl mx-auto px-6 md:px-10" style={{ paddingTop: 56, paddingBottom: 56 }}>
          <Reveal>
            <div className="grid sm:grid-cols-3 gap-4">
              {doc.heroFacts.map((fact) => (
                <div
                  key={fact.label}
                  style={{
                    backgroundColor: "rgba(250,249,246,0.03)", border: "1px solid rgba(250,249,246,0.1)",
                    borderRadius: 4, padding: "20px 22px",
                  }}
                >
                  <div style={{ fontFamily: "var(--font-sans)", fontWeight: 680, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(250,249,246,0.4)", marginBottom: 8 }}>
                    {fact.label}
                  </div>
                  <div style={{ fontFamily: "var(--font-sans)", fontSize: 18, fontWeight: 620, color: COLOR.reverse }}>{fact.value}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Documentary sections — numbered, editorial rhythm, a signal-colored
          marginal rule beside each body paragraph */}
      <div className="max-w-3xl mx-auto px-6 md:px-10 flex flex-col" style={{ gap: 64, paddingTop: 72, paddingBottom: 56 }}>
        {bodySections.map(({ key, label }) => {
          sectionCount += 1;
          const body = doc[key] as string;
          return (
            <Reveal key={key}>
              <div style={{ display: "flex", gap: 24 }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono)", fontSize: 13, color: COLOR.graphite,
                    paddingTop: 2, flexShrink: 0, width: 24,
                  }}
                >
                  {String(sectionCount).padStart(2, "0")}
                </span>
                <div style={{ borderLeft: `2px solid ${COLOR.signal}`, paddingLeft: 24, flex: 1 }}>
                  <h2 style={{ fontFamily: "var(--font-sans)", fontWeight: 680, fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", color: COLOR.signal, marginBottom: 12 }}>
                    {label}
                  </h2>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: 18, lineHeight: 1.75, color: COLOR.ink, margin: 0 }}>{body}</p>
                </div>
              </div>
            </Reveal>
          );
        })}

        {doc.images && doc.images.length > 0 && (
          <Reveal>
            <div className={`grid ${doc.images.length > 1 ? "sm:grid-cols-2" : ""} gap-5`}>
              {doc.images.map((img) => (
                <figure key={img.src} style={{ margin: 0 }}>
                  <div style={{ position: "relative", width: "100%", aspectRatio: "16/10", border: `1px solid ${COLOR.border}`, boxShadow: "0 16px 40px rgba(20,19,17,0.08)" }}>
                    <Image src={img.src} alt={img.alt} fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: "cover", objectPosition: "top" }} />
                  </div>
                  <figcaption style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: COLOR.graphite, marginTop: 10 }}>{img.alt}</figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        )}

        <Reveal>
          <div style={{ display: "flex", gap: 24 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: COLOR.graphite, paddingTop: 2, flexShrink: 0, width: 24 }}>
              {String(sectionCount + 1).padStart(2, "0")}
            </span>
            <div style={{ borderLeft: `2px solid ${COLOR.signal}`, paddingLeft: 24, flex: 1 }}>
              <h2 style={{ fontFamily: "var(--font-sans)", fontWeight: 680, fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", color: COLOR.signal, marginBottom: 12 }}>
                {doc.outcomeLabel ?? "Result"}
              </h2>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 18, lineHeight: 1.75, color: COLOR.ink, margin: 0 }}>{doc.outcome}</p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div style={{ display: "flex", gap: 24 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: COLOR.graphite, paddingTop: 2, flexShrink: 0, width: 24 }}>
              {String(sectionCount + 2).padStart(2, "0")}
            </span>
            <div style={{ borderLeft: `2px solid ${COLOR.signal}`, paddingLeft: 24, flex: 1 }}>
              <h2 style={{ fontFamily: "var(--font-sans)", fontWeight: 680, fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", color: COLOR.signal, marginBottom: 12 }}>
                {doc.lessonsLabel ?? "Lessons Learned"}
              </h2>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 18, lineHeight: 1.75, color: COLOR.ink, margin: 0 }}>{doc.lessonsLearned}</p>
            </div>
          </div>
        </Reveal>

        {/* Reflection — the one large pull-quote moment on the page */}
        <Reveal>
          <div style={{ borderTop: `1px solid ${COLOR.border}`, paddingTop: 48, textAlign: "center" }}>
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 560, fontSize: "clamp(1.5rem,3.4vw,2.1rem)", lineHeight: 1.45, color: COLOR.ink, fontStyle: "italic", margin: "0 auto", maxWidth: 640 }}>
              &ldquo;{doc.reflection}&rdquo;
            </p>
          </div>
        </Reveal>

        {project.liveUrl && (
          <Reveal>
            <div style={{ textAlign: "center" }}>
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="sevona-btn">
                Visit the live site &#8599;
              </a>
            </div>
          </Reveal>
        )}
      </div>

      {/* Cross-link */}
      {crossLink && (
        <section style={{ backgroundColor: COLOR.ink }}>
          <div className="max-w-3xl mx-auto px-6 md:px-10 text-center" style={{ paddingTop: 72, paddingBottom: 88 }}>
            <Reveal>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 13, color: "rgba(250,249,246,0.5)", marginBottom: 10, letterSpacing: "0.05em", textTransform: "uppercase" }}>Next Case Study</p>
              <Link href={`/work/${crossLink.slug}`} className="sevona-link-arrow" style={{ fontFamily: "var(--font-sans)", fontWeight: 655, fontSize: "clamp(1.7rem,3.8vw,2.5rem)", color: COLOR.reverse, textDecoration: "none" }}>
                {crossLink.name} <span aria-hidden="true">&rarr;</span>
              </Link>
            </Reveal>
          </div>
        </section>
      )}
    </main>
  );
}
