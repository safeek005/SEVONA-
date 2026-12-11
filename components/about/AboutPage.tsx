import Link from "next/link";
import { AboutPageContent } from "@/content/aboutPage";
import { COLOR, CONTAINER_CLASS, buildWhatsAppUrl } from "@/lib/tokens";
import { contactInfo } from "@/data/company";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface AboutPageProps {
  content: AboutPageContent;
}

export function AboutPage({ content }: AboutPageProps) {
  return (
    <main>
      <section style={{ backgroundColor: COLOR.paper }}>
        <div className={`${CONTAINER_CLASS} pt-28 md:pt-36 pb-16`}>
          <div className="max-w-4xl">
          <Reveal>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11.5,
                letterSpacing: "0.09em",
                textTransform: "uppercase",
                color: COLOR.signal,
                margin: "0 0 12px 0",
              }}
            >
              {content.eyebrow}
            </p>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 400,
                fontSize: "clamp(2.2rem, 4.8vw, 3.7rem)",
                lineHeight: 1.06,
                letterSpacing: "-0.025em",
                color: COLOR.ink,
                margin: "0 0 28px 0",
              }}
            >
              {content.headline}
            </h1>
          </Reveal>

          <div className="flex flex-col gap-5 max-w-3xl">
            {content.intro.map((para, i) => (
              <Reveal key={i} delay={i * 40}>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: 17, lineHeight: 1.75, color: COLOR.graphite, margin: 0 }}>
                  {para}
                </p>
              </Reveal>
            ))}
          </div>
          </div>
        </div>
      </section>

      <section style={{ backgroundColor: COLOR.ink }}>
        <div className={`${CONTAINER_CLASS} py-16 md:py-20`}>
          <Reveal>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 400,
                fontSize: "clamp(1.65rem, 3.4vw, 2.45rem)",
                lineHeight: 1.28,
                color: COLOR.reverse,
                letterSpacing: "-0.015em",
                margin: 0,
                maxWidth: 860,
              }}
            >
              {content.beliefStatement}
            </p>
          </Reveal>
        </div>
      </section>

      <section style={{ backgroundColor: COLOR.paper }}>
        <div className={`${CONTAINER_CLASS} py-16 md:py-20`}>
          <div className="max-w-4xl">
          <Reveal>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11.5,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: COLOR.signal,
                margin: "0 0 18px 0",
              }}
            >
              Three principles we keep
            </p>
            <div className="flex flex-col gap-2 mb-10">
              {content.philosophy.map((p, i) => (
                <p
                  key={i}
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 400,
                    fontSize: "clamp(1.45rem, 3vw, 2.1rem)",
                    color: p.emphasis ? COLOR.ink : COLOR.graphite,
                    letterSpacing: "-0.015em",
                    margin: 0,
                  }}
                >
                  {p.line}
                </p>
              ))}
            </div>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 16.5, lineHeight: 1.75, color: COLOR.graphite, margin: 0 }}>
              {content.closing}
            </p>
          </Reveal>

          <Reveal>
            <div className="mt-14 pt-10 border-t border-black/[0.08]">
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11.5,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: COLOR.graphite,
                  margin: "0 0 16px 0",
                }}
              >
                What we design &amp; build
              </p>
              <div className="flex flex-col">
                {[
                  { label: "Business websites that establish trust quickly", href: "/services#business-websites" },
                  { label: "Online stores with smooth filtering & checkout", href: "/services#online-stores" },
                  { label: "Portfolios & showcases with room for imagery", href: "/services#portfolios" },
                  { label: "Custom web experiences built around your workflow", href: "/services#custom-websites" },
                ].map((item, i, arr) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="sevona-link-arrow no-underline py-4"
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 560,
                      fontSize: "clamp(1.02rem, 2vw, 1.18rem)",
                      color: COLOR.ink,
                      borderBottom: i < arr.length - 1 ? `1px solid ${COLOR.border}` : "none",
                    }}
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true" style={{ color: COLOR.signal }}>
                      &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
          </div>
        </div>
      </section>

      <section style={{ backgroundColor: COLOR.ink }}>
        <div className="max-w-4xl mx-auto px-5 sm:px-6 md:px-10 py-16 md:py-20 text-center">
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 400,
              fontSize: "clamp(1.85rem, 3.8vw, 2.75rem)",
              lineHeight: 1.2,
              color: COLOR.reverse,
              letterSpacing: "-0.02em",
              margin: "0 0 28px 0",
            }}
          >
            Want a clearer, faster website for your business?
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="sevona-btn-inverse w-full sm:w-auto"
            >
              <WhatsAppIcon size={16} />
              <span>Start a WhatsApp conversation</span>
            </a>
            <a
              href={`mailto:${contactInfo.email}`}
              className="sevona-link-arrow no-underline px-4 py-3"
              style={{ color: "rgba(250,249,246,0.82)", fontWeight: 540, fontSize: 14 }}
            >
              Or email {contactInfo.email} <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
