/**
 * The site-wide background. Deliberately separate from Opening
 * Experience's `Atmosphere`/`sevona-hero-light`/`sevona-layer-far` —
 * those are untouched and stay hero-specific. This is a new, deeper
 * layer (z-index -2, sitting behind Atmosphere's -1) meant to read
 * everywhere on the site, including sections that don't have their
 * own ambient light.
 *
 * Technique: two layers of low-frequency SVG feTurbulence — the same
 * primitive Grain already uses for its fine film-grain texture, just
 * tuned an order of magnitude softer and slower, so it reads as
 * paper fiber rather than noise. Strictly grayscale (feColorMatrix
 * desaturates it) — no color, no gradients of color, no blob shapes.
 * Two octave-scales, drifting at different, very slow speeds, is
 * what gives it "layered" depth rather than a single flat texture.
 *
 * No reference image was available when this was built — these
 * values (frequency, opacity, drift speed) are a reasoned starting
 * point from the written brief, not a pixel match to something seen.
 * If it reads as too present or too absent once you can compare it
 * against your reference, the two opacity values are set directly on
 * `.sevona-paper-layer--broad` / `.sevona-paper-layer--fine` in
 * globals.css — nothing else needs to change to adjust them.
 */
export function PaperTexture() {
  return (
    <>
      <div aria-hidden="true" className="sevona-paper-layer sevona-paper-layer--broad" />
      <div aria-hidden="true" className="sevona-paper-layer sevona-paper-layer--fine" />
    </>
  );
}
