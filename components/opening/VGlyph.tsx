"use client";

import { forwardRef } from "react";
import { COLOR } from "@/lib/tokens";

interface VGlyphProps {
  /** Whether the real Hero V should be visible (hidden while flying V is in transit). */
  visible?: boolean;
}

/**
 * The constructed V emblem (two 105:100 triangular legs meeting at a true point).
 * Preserves exact inline box geometry (0.92em x 0.87619em) at all times so
 * the opening V lands cleanly on this exact bounding box without layout shift.
 */
export const VGlyph = forwardRef<HTMLSpanElement, VGlyphProps>(function VGlyph(
  { visible = true },
  ref
) {
  return (
    <span
      ref={ref}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: "0.92em",
        height: "0.87619em",
        verticalAlign: "-0.02em",
        flexShrink: 0,
        opacity: visible ? 1 : 0,
      }}
    >
      <svg
        viewBox="0 0 105 100"
        width="100%"
        height="100%"
        aria-hidden="true"
        focusable="false"
        style={{ display: "block", overflow: "visible" }}
      >
        <polygon points="0,0 24,0 52.5,100" fill={COLOR.ink} />
        <polygon points="105,0 81,0 52.5,100" fill={COLOR.ink} />
      </svg>
    </span>
  );
});
