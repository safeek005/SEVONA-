import Link from "next/link";
import { COLOR } from "@/lib/tokens";
import { Reveal } from "@/components/ui/Reveal";

export function ContactTeaser() {
  return (
    <section style={{ backgroundColor: COLOR.ink }}>
      <div className="max-w-3xl mx-auto px-6 md:px-10 text-center" style={{ paddingTop: 120, paddingBottom: 128 }}>
        <Reveal>
          <p style={{ fontFamily: "var(--font-sans)", fontWeight: 560, fontSize: "clamp(1rem,2vw,1.2rem)", color: "rgba(250,249,246,0.5)", marginBottom: 18 }}>
            If this is the way you'd want something built —
          </p>
          <p
            style={{
              fontFamily: "var(--font-sans)", fontWeight: 655, fontSize: "clamp(2rem,5vw,3.4rem)",
              lineHeight: 1.15, letterSpacing: "-0.015em", color: COLOR.reverse, margin: "0 0 36px 0",
            }}
          >
            Let&apos;s build something people remember.
          </p>
          <Link href="/contact" className="sevona-btn-inverse">
            Start a conversation
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
