"use client";

import Link from "next/link";
import Image from "next/image";
import { Project } from "@/types";
import { COLOR, EASE } from "@/lib/tokens";
import { Reveal } from "@/components/ui/Reveal";

interface EditorialProjectShowcaseProps {
  projects: Project[];
}

/**
 * The editorial replacement for the old text-list index. Each project
 * occupies significant screen space; layouts alternate — image-left,
 * image-right, then full-width — so a scroll through the page has
 * rhythm instead of repetition. Hover: image zoom, soft lift, arrow
 * slide, and a slight title shift, all through the one shared easing.
 */
export function EditorialProjectShowcase({ projects }: EditorialProjectShowcaseProps) {
  return (
    <div className="flex flex-col" style={{ gap: 120 }}>
      {projects.map((project, i) => {
        const variant = i % 3; // 0: image left · 1: image right · 2: full width
        return (
          <Reveal key={project.slug}>
            {variant === 2 ? <FullWidthEntry project={project} index={i} /> : <SplitEntry project={project} index={i} imageRight={variant === 1} />}
          </Reveal>
        );
      })}
    </div>
  );
}

function ProjectMeta({ project, index, light = false }: { project: Project; index: number; light?: boolean }) {
  const ink = light ? COLOR.reverse : COLOR.ink;
  const muted = light ? "rgba(250,249,246,0.6)" : COLOR.graphite;
  return (
    <div>
      <p style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: COLOR.signal, marginBottom: 14 }}>
        {String(index + 1).padStart(2, "0")} &middot; {project.sector} &middot; {project.year}
      </p>
      <h2
        className="sevona-editorial-title"
        style={{
          fontFamily: "var(--font-sans)", fontWeight: 655, fontSize: "clamp(1.9rem,4.2vw,3rem)",
          color: ink, letterSpacing: "-0.015em", lineHeight: 1.1, margin: "0 0 16px 0",
        }}
      >
        {project.name}
      </h2>
      <p style={{ fontFamily: "var(--font-sans)", fontWeight: 440, fontSize: 16, lineHeight: 1.65, color: muted, margin: "0 0 24px 0", maxWidth: 460 }}>
        {project.summary}
      </p>
      <span
        className="sevona-editorial-cta"
        style={{
          fontFamily: "var(--font-sans)", fontWeight: 680, fontSize: 14, color: ink,
          display: "inline-flex", alignItems: "center", gap: 6,
        }}
      >
        View Case Study
        <span className="sevona-editorial-arrow" aria-hidden="true" style={{ display: "inline-block" }}>
          &rarr;
        </span>
      </span>
    </div>
  );
}

function EditorialImage({ project, aspect }: { project: Project; aspect: string }) {
  if (!project.coverImage) return null;
  return (
    <div
      className="sevona-editorial-frame"
      style={{
        position: "relative", width: "100%", aspectRatio: aspect, overflow: "hidden",
        border: `1px solid ${COLOR.border}`,
      }}
    >
      <Image
        src={project.coverImage.src}
        alt={project.coverImage.alt}
        fill
        sizes="(max-width: 768px) 100vw, 60vw"
        className="sevona-editorial-img"
        style={{ objectFit: "cover", objectPosition: "top" }}
      />
    </div>
  );
}

function SplitEntry({ project, index, imageRight }: { project: Project; index: number; imageRight: boolean }) {
  const image = <EditorialImage project={project} aspect="16/11" />;
  const meta = (
    <div style={{ display: "flex", alignItems: "center" }}>
      <ProjectMeta project={project} index={index} />
    </div>
  );

  return (
    <Link href={`/work/${project.slug}`} className="sevona-editorial-entry" style={{ display: "block", textDecoration: "none" }}>
      <div className="grid md:grid-cols-5 gap-8 md:gap-12 items-center">
        <div className={imageRight ? "md:col-span-2 md:order-1" : "md:col-span-2 md:order-2"}>{meta}</div>
        <div className={imageRight ? "md:col-span-3 md:order-2" : "md:col-span-3 md:order-1"}>{image}</div>
      </div>
      <HoverStyles />
    </Link>
  );
}

function FullWidthEntry({ project, index }: { project: Project; index: number }) {
  return (
    <Link href={`/work/${project.slug}`} className="sevona-editorial-entry" style={{ display: "block", textDecoration: "none" }}>
      <EditorialImage project={project} aspect="21/10" />
      <div style={{ marginTop: 28, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 20, alignItems: "flex-end" }}>
        <ProjectMeta project={project} index={index} />
      </div>
      <HoverStyles />
    </Link>
  );
}

/** One shared styled-jsx block; rendered by each entry, deduplicated by content. */
function HoverStyles() {
  return (
    <style jsx global>{`
      .sevona-editorial-frame {
        box-shadow: 0 8px 24px rgba(20, 19, 17, 0.05);
        transition: box-shadow 400ms cubic-bezier(${EASE.standard.join(", ")}),
          transform 400ms cubic-bezier(${EASE.standard.join(", ")});
      }
      .sevona-editorial-entry:hover .sevona-editorial-frame {
        box-shadow: 0 28px 60px rgba(20, 19, 17, 0.14);
        transform: translateY(-4px);
      }
      .sevona-editorial-img {
        transition: transform 700ms cubic-bezier(${EASE.standard.join(", ")});
      }
      .sevona-editorial-entry:hover .sevona-editorial-img {
        transform: scale(1.04);
      }
      .sevona-editorial-title {
        transition: transform 400ms cubic-bezier(${EASE.standard.join(", ")});
      }
      .sevona-editorial-entry:hover .sevona-editorial-title {
        transform: translateX(6px);
      }
      .sevona-editorial-cta {
        transition: color 240ms cubic-bezier(${EASE.standard.join(", ")});
      }
      .sevona-editorial-entry:hover .sevona-editorial-cta {
        color: ${COLOR.signal};
      }
      .sevona-editorial-arrow {
        transition: transform 300ms cubic-bezier(${EASE.standard.join(", ")});
      }
      .sevona-editorial-entry:hover .sevona-editorial-arrow {
        transform: translateX(6px);
      }
      @media (prefers-reduced-motion: reduce) {
        .sevona-editorial-frame,
        .sevona-editorial-img,
        .sevona-editorial-title,
        .sevona-editorial-arrow {
          transition: none !important;
          transform: none !important;
        }
      }
    `}</style>
  );
}
