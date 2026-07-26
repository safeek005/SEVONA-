import Link from "next/link";
import { Capability } from "@/types";
import { COLOR } from "@/lib/tokens";
import { Reveal } from "@/components/ui/Reveal";

interface CapabilitiesTeaserProps {
  chapters: Capability[];
}

export function CapabilitiesTeaser({ chapters }: CapabilitiesTeaserProps) {
  return (
    <section style={{ backgroundColor: COLOR.ink }}>
      <div className="max-w-4xl mx-auto px-6 md:px-10" style={{ paddingTop: 96, paddingBottom: 96 }}>
        <Reveal>
          <p style={{ fontFamily: "var(--font-sans)", fontWeight: 680, fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(250,249,246,0.5)", marginBottom: 16 }}>
            Services
          </p>
        </Reveal>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {chapters.map((c, i) => (
            <Reveal key={c.slug} delay={i * 70}>
              <p style={{ fontFamily: "var(--font-sans)", fontWeight: 620, fontSize: "clamp(1.3rem,3.2vw,1.9rem)", color: COLOR.reverse, letterSpacing: "-0.01em", margin: 0, paddingTop: 10, paddingBottom: 10, borderBottom: i < chapters.length - 1 ? "1px solid rgba(250,249,246,0.1)" : "none" }}>
                {c.title}
              </p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={chapters.length * 70}>
          <Link href="/services" className="sevona-link-arrow" style={{ display: "inline-flex", marginTop: 24, fontFamily: "var(--font-sans)", fontWeight: 680, fontSize: 14, color: COLOR.signalDark, textDecoration: "none" }}>
            Explore our services <span aria-hidden="true">&rarr;</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
