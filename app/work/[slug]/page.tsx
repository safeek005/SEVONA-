import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjectSlugs, getProjectBySlug, getProjectSEO, getAllProjects } from "@/lib/content";
import { COLOR, CONTAINER_CLASS, buildWhatsAppUrl } from "@/lib/tokens";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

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

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProjectBySlug(params.slug);
  if (!project || !project.documentary) notFound();
  const doc = project.documentary;

  const all = await getAllProjects();
  const crossLink = doc.crossLinkSlug ? all.find((p) => p.slug === doc.crossLinkSlug) : undefined;

  const sections = [
    { label: "What it is", body: doc.whatItIs },
    { label: "What it needed", body: doc.whatItNeeded },
    { label: "What SEVONA built", body: doc.whatWeBuilt },
    { label: "Design choices", body: doc.designDecisions },
    { label: "Engineering choices", body: doc.engineeringDecisions },
    { label: "Trade-offs", body: doc.tradeOffsMade },
    { label: doc.outcomeLabel ?? "Status & outcome", body: doc.outcome },
  ];

  return (
    <main style={{ backgroundColor: COLOR.paper }}>
      {/* Header */}
      <section className={`${CONTAINER_CLASS} pt-28 md:pt-36 pb-10`}>
        <Reveal>
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <Link
              href="/projects"
              className="no-underline"
              style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: COLOR.graphite }}
            >
              &larr; All Projects
            </Link>
            <span aria-hidden="true" style={{ color: COLOR.borderStrong }}>
              /
            </span>
            <span
              className="inline-flex items-center gap-2"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: COLOR.graphite,
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 6,
                  height: 6,
                  backgroundColor: project.status === "live" ? COLOR.signal : COLOR.ink,
                }}
              />
              {project.statusLabel}
            </span>
          </div>

          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 400,
              fontSize: "clamp(2.35rem, 5.4vw, 4.1rem)",
              lineHeight: 1.04,
              letterSpacing: "-0.025em",
              color: COLOR.ink,
              margin: "0 0 18px 0",
            }}
          >
            {project.name}
          </h1>

          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(1.05rem, 1.9vw, 1.2rem)",
              lineHeight: 1.65,
              color: COLOR.graphite,
              margin: "0 0 26px 0",
              maxWidth: 680,
            }}
          >
            {project.summary}
          </p>

          {project.statusNote && (
            <div
              className="pl-4 py-2 mb-7"
              style={{
                borderLeft: `2px solid ${COLOR.signal}`,
                maxWidth: 660,
              }}
            >
              <p style={{ fontFamily: "var(--font-sans)", fontSize: 14, lineHeight: 1.6, color: COLOR.ink, margin: 0 }}>
                <strong style={{ fontWeight: 620 }}>Status note:</strong> {project.statusNote}
              </p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sevona-btn w-full sm:w-auto"
              >
                View live project <span aria-hidden="true">&#8599;</span>
              </a>
            )}
            <a
              href={buildWhatsAppUrl(
                `Hi SEVONA, I saw the ${project.name} case study and want to discuss a website for my business.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="sevona-btn-signal w-full sm:w-auto"
            >
              <WhatsAppIcon size={16} />
              <span>Discuss a similar project</span>
            </a>
          </div>
        </Reveal>
      </section>

      {/* Large visual preview */}
      {project.coverImage && (
        <section className={`${CONTAINER_CLASS} pb-14`}>
          <div
            className="relative w-full aspect-[16/10] overflow-hidden"
            style={{
              border: `1px solid ${COLOR.border}`,
              borderRadius: 4,
              boxShadow: "0 20px 50px -20px rgba(20,19,17,0.14)",
            }}
          >
            <Image
              src={project.coverImage.src}
              alt={project.coverImage.alt}
              fill
              priority
              sizes="(max-width: 1440px) 100vw, 1340px"
              className="object-cover object-top"
            />
          </div>
          {project.coverImage.caption && (
            <p style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, color: COLOR.graphite, marginTop: 10 }}>
              {project.coverImage.caption}
            </p>
          )}
        </section>
      )}

      {/* Facts band */}
      <section style={{ backgroundColor: COLOR.ink }}>
        <div className={`${CONTAINER_CLASS} py-10 md:py-12`}>
          <div className="grid sm:grid-cols-3 gap-6 pb-6 border-b border-white/10">
            {doc.heroFacts.map((fact) => (
              <div key={fact.label}>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "rgba(250,249,246,0.5)",
                    marginBottom: 8,
                  }}
                >
                  {fact.label}
                </div>
                <div style={{ fontFamily: "var(--font-sans)", fontSize: 16.5, fontWeight: 560, color: COLOR.reverse }}>
                  {fact.value}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                color: "rgba(250,249,246,0.5)",
              }}
            >
              Deliverables:
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "rgba(250,249,246,0.85)" }}>
              {project.deliverables.join(" · ")}
            </span>
          </div>
        </div>
      </section>

      {/* Case study narrative */}
      <section className={`${CONTAINER_CLASS} py-14 md:py-20`}>
        <div className="flex flex-col gap-10 max-w-5xl">
          {sections.map((section, idx) => (
            <Reveal key={section.label}>
              <div className="grid sm:grid-cols-12 gap-3 sm:gap-8 pt-8 border-t border-black/[0.08] first:border-t-0 first:pt-0">
                <div className="sm:col-span-4">
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, color: COLOR.signal }}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 400,
                      fontSize: 22,
                      color: COLOR.ink,
                      margin: "6px 0 0 0",
                    }}
                  >
                    {section.label}
                  </h2>
                </div>
                <div className="sm:col-span-8">
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 16.5,
                      lineHeight: 1.72,
                      color: COLOR.inkSoft,
                      margin: 0,
                    }}
                  >
                    {section.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Gallery */}
        {doc.images && doc.images.length > 0 && (
          <div className="mt-14 pt-12 border-t border-black/[0.08]">
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11.5,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: COLOR.signal,
                margin: "0 0 20px 0",
              }}
            >
              Project Imagery
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {doc.images.map((img) => (
                <figure key={img.src} className="m-0">
                  <div
                    className="relative w-full aspect-[16/10] overflow-hidden"
                    style={{ border: `1px solid ${COLOR.border}`, borderRadius: 3 }}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 13,
                      lineHeight: 1.5,
                      color: COLOR.graphite,
                      marginTop: 8,
                    }}
                  >
                    {img.caption ?? img.alt}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {doc.reflection && (
          <div
            className="mt-14 pl-6 py-2"
            style={{ borderLeft: `2px solid ${COLOR.ink}` }}
          >
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                fontWeight: 400,
                fontSize: "clamp(1.25rem, 2.4vw, 1.65rem)",
                lineHeight: 1.45,
                color: COLOR.ink,
                margin: 0,
              }}
            >
              &ldquo;{doc.reflection}&rdquo;
            </p>
          </div>
        )}

        <div className="mt-14 pt-8 border-t border-black/[0.08] flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sevona-btn w-full sm:w-auto"
            >
              View live project <span aria-hidden="true">&#8599;</span>
            </a>
          )}
          <a
            href={buildWhatsAppUrl(`Hi SEVONA, I'd like to talk about building a website like ${project.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="sevona-btn-signal w-full sm:w-auto"
          >
            <WhatsAppIcon size={16} />
            <span>Start a WhatsApp conversation</span>
          </a>
        </div>
      </section>

      {/* Next project */}
      {crossLink && (
        <section style={{ backgroundColor: COLOR.ink }}>
          <div className="max-w-4xl mx-auto px-5 sm:px-6 md:px-10 py-16 text-center">
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11.5,
                color: "rgba(250,249,246,0.55)",
                margin: "0 0 10px 0",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Next Case Study
            </p>
            <Link
              href={`/work/${crossLink.slug}`}
              className="sevona-link-arrow no-underline"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 400,
                fontSize: "clamp(1.85rem, 3.8vw, 2.7rem)",
                color: COLOR.reverse,
              }}
            >
              {crossLink.name} <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}
