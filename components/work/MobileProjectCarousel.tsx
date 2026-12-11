"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { Project } from "@/types";
import { COLOR } from "@/lib/tokens";

interface MobileProjectCarouselProps {
  projects: Project[];
}

export function MobileProjectCarousel({ projects }: MobileProjectCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleScroll = () => {
      const children = Array.from(track.children) as HTMLElement[];
      if (children.length === 0) return;
      const trackLeft = track.scrollLeft;
      let closestIdx = 0;
      let minDist = Infinity;
      children.forEach((child, idx) => {
        const dist = Math.abs(child.offsetLeft - trackLeft);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });
      setActiveIndex(closestIdx);
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => track.removeEventListener("scroll", handleScroll);
  }, []);

  function goToIndex(index: number) {
    const clamped = Math.max(0, Math.min(projects.length - 1, index));
    const track = trackRef.current;
    const child = track?.children[clamped] as HTMLElement | undefined;
    if (!track || !child) return;

    setActiveIndex(clamped);
    track.scrollTo({
      left: child.offsetLeft,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goToIndex(activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToIndex(activeIndex - 1);
    }
  }

  return (
    <div
      className="md:hidden"
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected projects sequence"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {/* Navigation controls & progress indicator */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose project">
          {projects.map((proj, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={proj.slug}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show project ${idx + 1}: ${proj.name}`}
                onClick={() => goToIndex(idx)}
                className="inline-flex items-center justify-center cursor-pointer transition-all duration-150"
                style={{
                  minWidth: 32,
                  height: 36,
                  background: "transparent",
                  border: "none",
                  padding: "0 4px",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    display: "block",
                    height: 3,
                    width: active ? 26 : 12,
                    backgroundColor: active ? COLOR.ink : "rgba(20,19,17,0.2)",
                    transition: reducedMotion ? "none" : "width 180ms ease, background-color 180ms ease",
                  }}
                />
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <span
            aria-live="polite"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11.5,
              color: COLOR.graphite,
              marginRight: 4,
            }}
          >
            {String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>

          <button
            type="button"
            onClick={() => goToIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous project"
            className="inline-flex items-center justify-center cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
            style={{
              width: 44,
              height: 44,
              borderRadius: 3,
              border: `1px solid ${COLOR.borderStrong}`,
              backgroundColor: COLOR.paper,
              color: COLOR.ink,
            }}
          >
            <span aria-hidden="true">&larr;</span>
          </button>

          <button
            type="button"
            onClick={() => goToIndex(activeIndex + 1)}
            disabled={activeIndex === projects.length - 1}
            aria-label="Next project"
            className="inline-flex items-center justify-center cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
            style={{
              width: 44,
              height: 44,
              borderRadius: 3,
              border: `1px solid ${COLOR.borderStrong}`,
              backgroundColor: COLOR.paper,
              color: COLOR.ink,
            }}
          >
            <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
      </div>

      {/* Horizontal swipeable card track (1 main card visible + subtle edge cue of next card) */}
      <div
        ref={trackRef}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory sevona-no-scrollbar pb-2"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {projects.map((project, idx) => {
          const isDark = idx === 0;
          const dotColor =
            project.status === "live"
              ? isDark
                ? "#6F82FF"
                : COLOR.signal
              : isDark
                ? "#E5E5E0"
                : COLOR.ink;

          return (
            <article
              key={project.slug}
              className="snap-start shrink-0 flex flex-col justify-between p-4"
              style={{
                width: "88%",
                backgroundColor: isDark ? COLOR.ink : COLOR.paperDeep,
                color: isDark ? COLOR.reverse : COLOR.ink,
                border: `1px solid ${isDark ? COLOR.ink : COLOR.border}`,
                borderRadius: 4,
              }}
            >
              <div className="flex flex-col gap-3.5">
                {project.coverImage && (
                  <Link
                    href={`/work/${project.slug}`}
                    className="block relative w-full aspect-[16/10] overflow-hidden"
                    style={{
                      border: `1px solid ${isDark ? COLOR.borderDark : COLOR.border}`,
                      borderRadius: 3,
                    }}
                  >
                    <Image
                      src={project.coverImage.src}
                      alt={project.coverImage.alt}
                      fill
                      loading={idx === 0 ? "eager" : "lazy"}
                      sizes="82vw"
                      className="object-cover object-top"
                    />
                  </Link>
                )}

                <span
                  className="inline-flex items-center gap-2"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10.5,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: isDark ? "rgba(250,249,246,0.78)" : COLOR.graphite,
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{ width: 6, height: 6, backgroundColor: dotColor, display: "inline-block" }}
                  />
                  {project.statusLabel}
                </span>

                <div>
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 11,
                      color: isDark ? "rgba(250,249,246,0.55)" : COLOR.graphite,
                      margin: "0 0 4px 0",
                    }}
                  >
                    {String(idx + 1).padStart(2, "0")} &middot; {project.websiteType}
                  </p>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 400,
                      fontSize: "1.55rem",
                      lineHeight: 1.12,
                      letterSpacing: "-0.015em",
                      color: isDark ? COLOR.reverse : COLOR.ink,
                      margin: 0,
                    }}
                  >
                    {project.name}
                  </h3>
                </div>

                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 14,
                    lineHeight: 1.58,
                    color: isDark ? "rgba(250,249,246,0.78)" : COLOR.graphite,
                    margin: 0,
                  }}
                >
                  {project.summary}
                </p>

                {project.statusNote && idx === 0 && (
                  <p
                    className="pl-3 py-0.5 m-0"
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 12.5,
                      lineHeight: 1.5,
                      color: "rgba(250,249,246,0.7)",
                      borderLeft: "2px solid #5468FF",
                    }}
                  >
                    {project.statusNote}
                  </p>
                )}
              </div>

              <div
                className="mt-4 pt-3.5 flex flex-wrap items-center justify-between gap-2.5"
                style={{ borderTop: `1px solid ${isDark ? COLOR.borderDark : COLOR.border}` }}
              >
                <Link
                  href={`/work/${project.slug}`}
                  className="sevona-link-arrow no-underline min-h-[40px]"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 580,
                    fontSize: 13.5,
                    color: isDark ? COLOR.reverse : COLOR.ink,
                  }}
                >
                  Read case study <span aria-hidden="true">&rarr;</span>
                </Link>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline inline-flex items-center min-h-[40px]"
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 580,
                      fontSize: 13,
                      color: isDark ? "#93A2FF" : COLOR.signal,
                    }}
                  >
                    View live project &#8599;
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <p
        className="mt-2 m-0"
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          color: COLOR.graphite,
        }}
      >
        Swipe or use arrows to browse all {projects.length} projects.
      </p>
    </div>
  );
}
