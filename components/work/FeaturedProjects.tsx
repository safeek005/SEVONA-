import Link from "next/link";
import Image from "next/image";
import { Project } from "@/types";
import { COLOR, CONTAINER_CLASS } from "@/lib/tokens";
import { Reveal } from "@/components/ui/Reveal";
import { MobileProjectCarousel } from "./MobileProjectCarousel";

interface FeaturedProjectsProps {
  projects: Project[];
}

function StatusLabel({ project, dark = false }: { project: Project; dark?: boolean }) {
  const dotColor =
    project.status === "live"
      ? dark
        ? "#6F82FF"
        : COLOR.signal
      : dark
        ? "#E5E5E0"
        : COLOR.ink;

  return (
    <span
      className="inline-flex items-center gap-2"
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        color: dark ? "rgba(250,249,246,0.78)" : COLOR.graphite,
      }}
    >
      <span aria-hidden="true" style={{ width: 6, height: 6, backgroundColor: dotColor, display: "inline-block" }} />
      {project.statusLabel}
    </span>
  );
}

/**
 * Tailored editorial showcase:
 * - 01 Voxxer Motorsports: Dark ink architectural spread
 * - 02 The Magazine Co.: Warm paper editorial spread
 * - 03 MAISON & 04 Frame & Forever: Asymmetric 7/5 hairline pair
 */
export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  const voxxer = projects.find((p) => p.slug === "voxxer-motorsports") ?? projects[0];
  const magazine = projects.find((p) => p.slug === "the-magazine-co") ?? projects[1];
  const secondary = projects.filter((p) => p.slug !== voxxer?.slug && p.slug !== magazine?.slug);

  return (
    <section
      id="work"
      aria-labelledby="featured-work-heading"
      className={`${CONTAINER_CLASS} py-14 sm:py-16 md:py-24`}
    >
      <Reveal>
        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 pb-6 sm:pb-8 mb-8 sm:mb-12 md:mb-14"
          style={{ borderBottom: `1px solid ${COLOR.border}` }}
        >
          <div>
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
              02 / Selected work
            </p>
            <h2
              id="featured-work-heading"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 400,
                fontSize: "clamp(1.95rem, 3.8vw, 3.05rem)",
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                color: COLOR.ink,
                margin: 0,
                maxWidth: 640,
              }}
            >
              Client builds and interactive studio demos.
            </h2>
          </div>

          <Link
            href="/projects"
            className="sevona-link-arrow no-underline self-start md:self-end"
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 580,
              fontSize: 14,
              color: COLOR.ink,
            }}
          >
            View all case studies <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </Reveal>

      <MobileProjectCarousel projects={projects} />

      <div className="hidden md:flex flex-col gap-12 md:gap-16">
        {/* 01 · Voxxer Motorsports — dark ink feature spread */}
        {voxxer && (
          <Reveal>
            <article
              className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-8 lg:p-10"
              style={{
                backgroundColor: COLOR.ink,
                color: COLOR.reverse,
                borderRadius: 4,
              }}
            >
              <div className="lg:col-span-7 min-w-0">
                {voxxer.coverImage && (
                  <Link
                    href={`/work/${voxxer.slug}`}
                    className="group block relative w-full aspect-[16/10] overflow-hidden"
                    style={{ border: `1px solid ${COLOR.borderDark}`, borderRadius: 3 }}
                  >
                    <Image
                      src={voxxer.coverImage.src}
                      alt={voxxer.coverImage.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                    />
                  </Link>
                )}
              </div>

              <div className="lg:col-span-5 min-w-0 flex flex-col gap-4">
                <div>
                  <StatusLabel project={voxxer} dark />
                </div>

                <div>
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 11.5,
                      color: "rgba(250,249,246,0.55)",
                      margin: "0 0 6px 0",
                    }}
                  >
                    01 &middot; {voxxer.websiteType}
                  </p>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 400,
                      fontSize: "clamp(1.75rem, 3vw, 2.4rem)",
                      letterSpacing: "-0.02em",
                      color: COLOR.reverse,
                      margin: 0,
                    }}
                  >
                    {voxxer.name}
                  </h3>
                </div>

                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 15.5,
                    lineHeight: 1.65,
                    color: "rgba(250,249,246,0.74)",
                    margin: 0,
                  }}
                >
                  {voxxer.summary}
                </p>

                {voxxer.statusNote && (
                  <p
                    className="pl-3.5 py-1 m-0"
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 13,
                      lineHeight: 1.55,
                      color: "rgba(250,249,246,0.72)",
                      borderLeft: "2px solid #5468FF",
                    }}
                  >
                    {voxxer.statusNote}
                  </p>
                )}

                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11.5,
                    color: "rgba(250,249,246,0.5)",
                    margin: 0,
                  }}
                >
                  {voxxer.deliverables.slice(0, 3).join(" · ")}
                </p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                  <Link href={`/work/${voxxer.slug}`} className="sevona-btn-inverse w-full sm:w-auto">
                    Read case study <span aria-hidden="true">&rarr;</span>
                  </Link>
                  {voxxer.liveUrl && (
                    <a
                      href={voxxer.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 no-underline w-full sm:w-auto"
                      style={{
                        minHeight: 46,
                        fontFamily: "var(--font-sans)",
                        fontWeight: 560,
                        fontSize: 14,
                        color: "rgba(250,249,246,0.86)",
                        border: `1px solid ${COLOR.borderDark}`,
                        borderRadius: 3,
                      }}
                    >
                      View live project &#8599;
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* 02 · The Magazine Co. — reverse light editorial spread */}
        {magazine && (
          <Reveal>
            <article
              className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center py-6 md:py-8"
              style={{ borderBottom: `1px solid ${COLOR.border}` }}
            >
              <div className="lg:col-span-5 min-w-0 order-2 lg:order-1 flex flex-col gap-4">
                <div>
                  <StatusLabel project={magazine} />
                </div>

                <div>
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 11.5,
                      color: COLOR.graphite,
                      margin: "0 0 6px 0",
                    }}
                  >
                    02 &middot; {magazine.websiteType}
                  </p>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 400,
                      fontSize: "clamp(1.75rem, 3vw, 2.4rem)",
                      letterSpacing: "-0.02em",
                      color: COLOR.ink,
                      margin: 0,
                    }}
                  >
                    {magazine.name}
                  </h3>
                </div>

                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 15.5,
                    lineHeight: 1.65,
                    color: COLOR.graphite,
                    margin: 0,
                  }}
                >
                  {magazine.summary}
                </p>

                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11.5,
                    color: COLOR.graphite,
                    margin: 0,
                  }}
                >
                  {magazine.deliverables.slice(0, 3).join(" · ")}
                </p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                  <Link href={`/work/${magazine.slug}`} className="sevona-btn w-full sm:w-auto">
                    Read case study <span aria-hidden="true">&rarr;</span>
                  </Link>
                  {magazine.liveUrl && (
                    <a
                      href={magazine.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sevona-btn-quiet w-full sm:w-auto"
                    >
                      View live project &#8599;
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 min-w-0 order-1 lg:order-2">
                {magazine.coverImage && (
                  <Link
                    href={`/work/${magazine.slug}`}
                    className="group block relative w-full aspect-[16/10] overflow-hidden"
                    style={{ border: `1px solid ${COLOR.border}`, borderRadius: 4 }}
                  >
                    <Image
                      src={magazine.coverImage.src}
                      alt={magazine.coverImage.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]"
                    />
                  </Link>
                )}
              </div>
            </article>
          </Reveal>
        )}

        {/* 03 MAISON & 04 Frame & Forever — asymmetric 7/5 editorial pair */}
        {secondary.length > 0 && (
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {secondary.map((project, idx) => {
              const isWider = idx === 0;
              return (
                <Reveal key={project.slug} className={isWider ? "lg:col-span-7 min-w-0" : "lg:col-span-5 min-w-0"}>
                  <article className="flex flex-col gap-4">
                    {project.coverImage && (
                      <Link
                        href={`/work/${project.slug}`}
                        className={`group block relative w-full ${
                          isWider ? "aspect-[16/10]" : "aspect-[4/3]"
                        } overflow-hidden`}
                        style={{ border: `1px solid ${COLOR.border}`, borderRadius: 4 }}
                      >
                        <Image
                          src={project.coverImage.src}
                          alt={project.coverImage.alt}
                          fill
                          sizes={isWider ? "(max-width: 1024px) 100vw, 56vw" : "(max-width: 1024px) 100vw, 38vw"}
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]"
                        />
                      </Link>
                    )}

                    <div className="pt-1">
                      <StatusLabel project={project} />
                    </div>

                    <div>
                      <p
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: 11.5,
                          color: COLOR.graphite,
                          margin: "0 0 4px 0",
                        }}
                      >
                        {String(idx + 3).padStart(2, "0")} &middot; {project.websiteType}
                      </p>
                      <h3
                        style={{
                          fontFamily: "var(--font-display)",
                          fontWeight: 400,
                          fontSize: "clamp(1.45rem, 2.4vw, 1.9rem)",
                          letterSpacing: "-0.015em",
                          color: COLOR.ink,
                          margin: 0,
                        }}
                      >
                        {project.name}
                      </h3>
                    </div>

                    <p
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: 15,
                        lineHeight: 1.65,
                        color: COLOR.graphite,
                        margin: 0,
                      }}
                    >
                      {project.summary}
                    </p>

                    <div
                      className="pt-3 flex flex-wrap items-center justify-between gap-3"
                      style={{ borderTop: `1px solid ${COLOR.border}` }}
                    >
                      <Link
                        href={`/work/${project.slug}`}
                        className="sevona-link-arrow no-underline"
                        style={{
                          fontFamily: "var(--font-sans)",
                          fontWeight: 580,
                          fontSize: 14,
                          color: COLOR.ink,
                        }}
                      >
                        Read case study <span aria-hidden="true">&rarr;</span>
                      </Link>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="no-underline"
                          style={{
                            fontFamily: "var(--font-sans)",
                            fontWeight: 580,
                            fontSize: 13.5,
                            color: COLOR.signal,
                          }}
                        >
                          View live project &#8599;
                        </a>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
