import { ProjectCardMotif } from "@/types";
import { COLOR } from "@/lib/tokens";

interface ProjectMotifProps {
  motif: ProjectCardMotif;
}

/**
 * Each variant echoes the abstract visual already assigned to that
 * project's dedicated page (see the Case Study Pages design doc) —
 * CivicOS's bars, MeshAid's hub-less mesh, Vortex's settling
 * telemetry lines. Static here, deliberately: a card is a teaser, not
 * the moment that visual is meant to pay off. `"none"` renders
 * nothing at all rather than a placeholder graphic, for a project
 * (Continuum) that hasn't earned one yet.
 */
export function ProjectMotif({ motif }: ProjectMotifProps) {
  if (motif === "none") return null;

  return (
    <svg viewBox="0 0 200 120" width="100%" height="100%" aria-hidden="true" focusable="false">
      {motif === "bars" && (
        <g stroke={COLOR.graphite} strokeWidth={1} opacity={0.55}>
          <line x1="30" y1="30" x2="170" y2="30" />
          <line x1="30" y1="50" x2="150" y2="50" />
          <line x1="30" y1="70" x2="110" y2="70" />
          <line x1="30" y1="90" x2="60" y2="90" />
        </g>
      )}
      {motif === "mesh" && (
        <g stroke={COLOR.graphite} strokeWidth={1} opacity={0.5}>
          <line x1="40" y1="30" x2="90" y2="60" />
          <line x1="90" y1="60" x2="60" y2="95" />
          <line x1="90" y1="60" x2="150" y2="40" />
          <line x1="150" y1="40" x2="165" y2="85" />
          {[
            [40, 30],
            [90, 60],
            [60, 95],
            [150, 40],
            [165, 85],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r={2.5} fill={COLOR.graphite} stroke="none" />
          ))}
        </g>
      )}
      {motif === "telemetry" && (
        <g fill="none" strokeWidth={1.25}>
          <path d="M20 90 L60 90 L75 85 L90 90 L200 90" stroke={COLOR.graphite} opacity={0.4} />
          <path d="M20 70 L70 70 L85 30 L100 70 L200 70" stroke={COLOR.signal} opacity={0.85} />
          <path d="M20 50 L120 50 L135 55 L150 50 L200 50" stroke={COLOR.graphite} opacity={0.4} />
        </g>
      )}
    </svg>
  );
}
