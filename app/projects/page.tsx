import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Project } from "@/types";
import { COLOR, CONTAINER_CLASS, buildWhatsAppUrl } from "@/lib/tokens";
import { contactInfo } from "@/data/company";
import { getSEO, getPublishedProjects } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSEO("work");
  return { title: seo.title, description: seo.description };
}

function ProjectSpread({ project, index }: { project: Project; index: number }) {
  const isDark = index === 0;
  const dotColor =
    project.status === "live"
      ? isDark
        ? "#6F82FF"
        : COLOR.signal
      : isDark
        ? "#E5E5E0"
        : COLOR.ink;

  return (
    <Reveal delay={index * 40}>
      <article
        className={`grid lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
          isDark ? "p-6 sm:p-8 lg:p-10" : "py-8 md:py-10"
        }`}
        style={
          isDark
            ? { backgroundColor: COLOR.ink, color: COLOR.reverse, borderRadius: 4 }
            : { borderBottom: `1px solid ${COLOR.border}` }
        }
      >
        <div className={`lg:col-span-7 min-w-0 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
          {project.coverImage && (
            <Link
              href={`/work/${project.slug}`}
              className="group block relative w-full aspect-[16/10] overflow-hidden"
              style={{
                border: `1px solid ${isDark ? COLOR.borderDark : COLOR.border}`,
                borderRadius: 4,
              }}
            >
              <Image
                src={project.coverImage.src}
                alt={project.coverImage.alt}
                fill
                priority={index === 0}
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]"
              />
            </Link>
          )}
        </div>

        <div className={`lg:col-span-5 min-w-0 flex flex-col gap-4 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
          <div>
            <span
              className="inline-flex items-center gap-2"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: isDark ? "rgba(250,249,246,0.78)" : COLOR.graphite,
              }}
            >
              <span aria-hidden="true" style={{ width: 6, height: 6, backgroundColor: dotColor, display: "inline-block" }} />
              {project.statusLabel}
            </span>
          </div>

          <div>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11.5,
                color: isDark ? "rgba(250,249,246,0.55)" : COLOR.graphite,
                margin: "0 0 6px 0",
              }}
            >
              {String(index + 1).padStart(2, "0")} &middot; {project.websiteType} &middot; {project.year}
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 400,
                fontSize: "clamp(1.75rem, 3vw, 2.4rem)",
                letterSpacing: "-0.02em",
                color: isDark ? COLOR.reverse : COLOR.ink,
                margin: 0,
              }}
            >
              {project.name}
            </h2>
          </div>

          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 15.5,
              lineHeight: 1.65,
              color: isDark ? "rgba(250,249,246,0.74)" : COLOR.graphite,
              margin: 0,
            }}
          >
            {project.summary}
          </p>

          {project.statusNote && (
            <p
              className="pl-3.5 py-1 m-0"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 13,
                lineHeight: 1.55,
                color: isDark ? "rgba(250,249,246,0.72)" : COLOR.inkSoft,
                borderLeft: `2px solid ${isDark ? COLOR.signalDark : COLOR.signal}`,
              }}
            >
              {project.statusNote}
            </p>
          )}

          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11.5,
              color: isDark ? "rgba(250,249,246,0.5)" : COLOR.graphite,
              margin: 0,
            }}
          >
            {project.deliverables.join(" · ")}
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
            <Link href={`/work/${project.slug}`} className={`${isDark ? "sevona-btn-inverse" : "sevona-btn"} w-full sm:w-auto`}>
              Read case study <span aria-hidden="true">&rarr;</span>
            </Link>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={isDark ? "inline-flex items-center justify-center gap-2 px-4 py-3 no-underline w-full sm:w-auto" : "sevona-btn-quiet w-full sm:w-auto"}
                style={
                  isDark
                    ? {
                        minHeight: 46,
                        fontFamily: "var(--font-sans)",
                        fontWeight: 560,
                        fontSize: 14,
                        color: "rgba(250,249,246,0.88)",
                        border: `1px solid ${COLOR.borderDark}`,
                        borderRadius: 3,
                      }
                    : undefined
                }
              >
                View live project &#8599;
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return (
    <main style={{ backgroundColor: COLOR.paper }}>
      <section className={`${CONTAINER_CLASS} pt-28 md:pt-36 pb-12`}>
        <Reveal>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11.5,
              letterSpacing: "0.09em",
              textTransform: "uppercase",
              color: COLOR.signal,
              margin: "0 0 12px 0",
            }}
          >
            Selected Work
          </p>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 400,
              fontSize: "clamp(2.2rem, 4.8vw, 3.8rem)",
              lineHeight: 1.06,
              letterSpacing: "-0.025em",
              color: COLOR.ink,
              margin: "0 0 18px 0",
              maxWidth: 720,
            }}
          >
            Client websites, ecommerce builds, and interactive studio demos.
          </h1>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(1rem, 1.7vw, 1.12rem)",
              lineHeight: 1.65,
              color: COLOR.graphite,
              margin: 0,
              maxWidth: 640,
            }}
          >
            Every entry below is labeled clearly by project type—client platforms alongside interactive studio demos—with what each build needed and how SEVONA delivered it.
          </p>
        </Reveal>
      </section>

      <section className={`${CONTAINER_CLASS} pb-20`}>
        <div className="flex flex-col gap-10">
          {projects.map((project, idx) => (
            <ProjectSpread key={project.slug} project={project} index={idx} />
          ))}
        </div>
      </section>

      <section style={{ backgroundColor: COLOR.ink }}>
        <div className="max-w-4xl mx-auto px-5 sm:px-6 md:px-10 py-16 md:py-20 text-center">
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 400,
              fontSize: "clamp(1.85rem, 3.8vw, 2.8rem)",
              color: COLOR.reverse,
              letterSpacing: "-0.02em",
              margin: "0 0 14px 0",
            }}
          >
            Need a website built for your business?
          </h2>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 16,
              lineHeight: 1.65,
              color: "rgba(250,249,246,0.7)",
              margin: "0 auto 28px",
              maxWidth: 500,
            }}
          >
            Tell us what type of site you have in mind on WhatsApp and we&apos;ll help scope it clearly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="sevona-btn-inverse w-full sm:w-auto"
            >
              <WhatsAppIcon size={16} />
              <span>Discuss your website</span>
            </a>
            <a
              href={`mailto:${contactInfo.email}`}
              className="sevona-link-arrow no-underline py-3 px-4"
              style={{ fontFamily: "var(--font-sans)", fontWeight: 540, fontSize: 14, color: "rgba(250,249,246,0.82)" }}
            >
              Or email {contactInfo.email} <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
