import { COLOR } from "@/lib/tokens";

interface VMarkProps {
  size?: number;
  color?: string;
  className?: string;
}

/**
 * The static, locked V — the company's symbol everywhere outside the
 * hero. The hero is the only place the full wordmark ever appears;
 * nav, footer, and any future surface carry the V alone.
 *
 * No animation here by design: replaying the construction outside
 * the one moment it means something would cheapen it into a logo
 * sting instead of a one-time event.
 */
export function VMark({ size = 18, color = COLOR.ink, className }: VMarkProps) {
  return (
    <svg
      viewBox="0 0 105 100"
      width={size}
      height={size * (100 / 105)}
      aria-hidden="true"
      focusable="false"
      className={className}
      style={{ display: "block" }}
    >
      <polygon points="0,0 24,0 52.5,100" fill={color} />
      <polygon points="105,0 81,0 52.5,100" fill={color} />
    </svg>
  );
}
