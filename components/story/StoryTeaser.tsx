import Link from "next/link";
import { COLOR } from "@/lib/tokens";
import { Reveal } from "@/components/ui/Reveal";

/** A taste, not a replay — the full narrative lives at /about. */
export function StoryTeaser() {
  return (
    <section className="max-w-3xl mx-auto px-6 md:px-10 text-center" style={{ paddingTop: 96, paddingBottom: 96 }}>
      <Reveal>
        <p style={{ fontFamily: "var(--font-sans)", fontWeight: 655, fontSize: "clamp(1.5rem,3.6vw,2.2rem)", color: COLOR.ink, letterSpacing: "-0.01em", lineHeight: 1.4, marginBottom: 24 }}>
          SEVONA exists because we believe a product deserves the same care as a building, an instrument, a film.
        </p>
        <Link href="/about" className="sevona-link-arrow" style={{ fontFamily: "var(--font-sans)", fontWeight: 680, fontSize: 14, color: COLOR.signal, textDecoration: "none" }}>
          Read why <span aria-hidden="true">&rarr;</span>
        </Link>
      </Reveal>
    </section>
  );
}
