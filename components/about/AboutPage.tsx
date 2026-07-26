import Link from "next/link";
import { AboutPageContent } from "@/content/aboutPage";
import { COLOR } from "@/lib/tokens";
import { Reveal } from "@/components/ui/Reveal";

interface AboutPageProps {
  content: AboutPageContent;
}

const REVERSE_MUTED = "rgba(250,249,246,0.62)";

/**
 * Alternates as you scroll — light intro, a dark full-bleed moment
 * for the belief statement (the one line on this page that earns a
 * change of register), light again for the philosophy and closing.
 */
export function AboutPage({ content }: AboutPageProps) {
  return (
    <main>
      <section style={{ backgroundColor: COLOR.paper }}>
        <div className="max-w-3xl mx-auto px-6 md:px-10" style={{ paddingTop: 140, paddingBottom: 80 }}>
          <Reveal>
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 680, fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", color: COLOR.signal, marginBottom: 16 }}>
              {content.eyebrow}
            </p>
            <h1 style={{ fontFamily: "var(--font-sans)", fontWeight: 655, fontSize: "clamp(2.2rem,5.5vw,3.6rem)", color: COLOR.ink, letterSpacing: "-0.01em", marginBottom: 40 }}>
              {content.headline}
            </h1>
          </Reveal>

          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            {content.intro.map((para, i) => (
              <Reveal key={i} delay={i * 80}>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: 18, lineHeight: 1.75, color: COLOR.graphite, margin: 0 }}>{para}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The one dark moment on this page — the belief statement,
          the single line here that earns a full change of register
          rather than just a bordered blockquote on the same canvas. */}
      <section style={{ backgroundColor: COLOR.ink }}>
        <div className="max-w-3xl mx-auto px-6 md:px-10" style={{ paddingTop: 96, paddingBottom: 96 }}>
          <Reveal>
            <p
              style={{
                fontFamily: "var(--font-sans)", fontWeight: 655, fontSize: "clamp(1.7rem,4vw,2.6rem)",
                lineHeight: 1.4, color: COLOR.reverse, letterSpacing: "-0.01em", margin: 0,
              }}
            >
              {content.beliefStatement}
            </p>
          </Reveal>
        </div>
      </section>

      <section style={{ backgroundColor: COLOR.paper }}>
        <div className="max-w-3xl mx-auto px-6 md:px-10" style={{ paddingTop: 80, paddingBottom: 96 }}>
          <Reveal>
            <p style={{ fontFamily: "var(--font-sans)", fontWeight: 560, fontSize: 15, color: COLOR.graphite, marginBottom: 16 }}>That belief holds three shapes.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 48 }}>
              {content.philosophy.map((p, i) => (
                <p
                  key={i}
                  style={{
                    fontFamily: "var(--font-sans)", fontWeight: 620, fontSize: "clamp(1.3rem,3vw,1.8rem)",
                    color: p.emphasis ? COLOR.ink : COLOR.graphite, letterSpacing: "-0.01em", margin: 0,
                  }}
                >
                  {p.line}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 17, lineHeight: 1.75, color: COLOR.graphite, margin: 0 }}>{content.closing}</p>
          </Reveal>

          {/* Capabilities bridge — the four practices, as a quiet index into /services */}
          <Reveal>
            <div style={{ marginTop: 72, borderTop: `1px solid ${COLOR.border}`, paddingTop: 48 }}>
              <p style={{ fontFamily: "var(--font-sans)", fontWeight: 680, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: COLOR.graphite, marginBottom: 20 }}>
                What that care is applied to
              </p>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {[
                  { label: "Interfaces, considered down to the state nobody asked about", href: "/services#interfaces" },
                  { label: "Intelligence applied only where it's earned", href: "/services#intelligence" },
                  { label: "Automation that removes the work no one should do", href: "/services#automation" },
                  { label: "Whole products, not just their surfaces", href: "/services#full-stack" },
                ].map((item, i, arr) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="sevona-link-arrow"
                    style={{
                      fontFamily: "var(--font-sans)", fontWeight: 620, fontSize: "clamp(1.05rem,2.2vw,1.3rem)",
                      color: COLOR.ink, textDecoration: "none", padding: "14px 0",
                      borderBottom: i < arr.length - 1 ? `1px solid ${COLOR.border}` : "none",
                    }}
                  >
                    {item.label} <span aria-hidden="true" style={{ color: COLOR.signal }}>&rarr;</span>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Closing CTA — the page's own ending, not just a stop */}
      <section style={{ backgroundColor: COLOR.ink }}>
        <div className="max-w-3xl mx-auto px-6 md:px-10 text-center" style={{ paddingTop: 96, paddingBottom: 104 }}>
          <Reveal>
            <p
              style={{
                fontFamily: "var(--font-sans)", fontWeight: 655, fontSize: "clamp(1.7rem,4vw,2.6rem)",
                lineHeight: 1.35, color: COLOR.reverse, letterSpacing: "-0.01em", margin: "0 0 28px 0",
              }}
            >
              If this sounds like the standard your product deserves —
            </p>
            <Link href="/contact" className="sevona-btn-inverse">
              Start a conversation
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
