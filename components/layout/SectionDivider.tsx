interface SectionDividerProps {
  /** Vertical breathing room on each side of the line itself. Default
   *  matches the site's established large-section rhythm. */
  spacing?: number;
}

/**
 * "A new chapter begins" — nothing more. A single 1px hairline,
 * generous whitespace on both sides, no card, no box, no thickness.
 * Every future section (Story, Capabilities, Process, Case Studies,
 * Partnership) sits between two of these — this component doesn't
 * know or care what's on either side of it.
 */
export function SectionDivider({ spacing = 96 }: SectionDividerProps) {
  return (
    <div aria-hidden="true" style={{ paddingTop: spacing, paddingBottom: spacing }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div style={{ borderTop: "1px solid rgba(20,19,17,0.08)" }} />
      </div>
    </div>
  );
}
