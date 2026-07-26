"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Project } from "@/types";
import { COLOR, EASE } from "@/lib/tokens";
import { ProjectMotif } from "./ProjectMotif";

interface FeaturedProjectCardProps {
  project: Project;
}

const STATUS_LABEL: Record<Project["status"], string> = {
  live: "Live",
  concept: "Concept",
  "in-progress": "Active",
  archived: "Archived",
};

export function FeaturedProjectCard({ project }: FeaturedProjectCardProps) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25, ease: EASE.standard }}>
      <Link
        href={`/work/${project.slug}`}
        className="sevona-project-card"
        style={{ display: "block", textDecoration: "none" }}
      >
        <div
          className="sevona-project-card-image"
          style={{
            aspectRatio: "5 / 3",
            border: `1px solid ${COLOR.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: project.coverImage ? 0 : 24,
            overflow: "hidden",
            position: "relative",
          }}
        >
          {project.coverImage ? (
            <Image
              src={project.coverImage.src}
              alt={project.coverImage.alt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="sevona-project-card-img"
              style={{ objectFit: "cover", objectPosition: "top" }}
            />
          ) : (
            <ProjectMotif motif={project.cardMotif} />
          )}
        </div>

        <div style={{ marginTop: 20, display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12 }}>
          <h3 style={{ fontFamily: "var(--font-sans)", fontWeight: 620, fontSize: 22, color: COLOR.ink, margin: 0 }}>
            {project.name}
          </h3>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: COLOR.graphite }}>{project.year}</span>
        </div>

        <p style={{ fontFamily: "var(--font-sans)", fontWeight: 440, fontSize: 15, color: COLOR.graphite, marginTop: 8, marginBottom: 0 }}>
          {project.summary}
        </p>

        <div style={{ marginTop: 16, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 680,
              fontSize: 12,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: COLOR.graphite,
            }}
          >
            {STATUS_LABEL[project.status]}
          </span>
          <span className="sevona-view-case-study" style={{ fontFamily: "var(--font-sans)", fontWeight: 680, fontSize: 13, color: COLOR.ink, display: "inline-flex", alignItems: "center", gap: 4 }}>
            View Case Study <span aria-hidden="true">&rarr;</span>
          </span>
        </div>

        <style jsx>{`
          .sevona-project-card-image {
            box-shadow: 0 0 0 rgba(20, 19, 17, 0);
            transition: box-shadow 300ms cubic-bezier(${EASE.standard.join(", ")}), border-color 300ms cubic-bezier(${EASE.standard.join(", ")});
          }
          .sevona-project-card:hover .sevona-project-card-image {
            box-shadow: 0 20px 40px rgba(20, 19, 17, 0.14);
            border-color: ${COLOR.signal};
          }
          .sevona-project-card :global(.sevona-project-card-img) {
            transition: transform 500ms cubic-bezier(${EASE.standard.join(", ")});
          }
          .sevona-project-card:hover :global(.sevona-project-card-img) {
            transform: scale(1.05);
          }
          .sevona-project-card :global(.sevona-view-case-study) {
            transition: color 240ms cubic-bezier(${EASE.standard.join(", ")}), gap 240ms cubic-bezier(${EASE.standard.join(", ")});
          }
          .sevona-project-card:hover :global(.sevona-view-case-study) {
            color: ${COLOR.signal};
            gap: 8px;
          }
        `}</style>
      </Link>
    </motion.div>
  );
}
