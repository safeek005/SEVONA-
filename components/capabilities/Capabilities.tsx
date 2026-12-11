import Link from "next/link";
import { Capability } from "@/types";
import { COLOR, CONTAINER_CLASS, buildWhatsAppUrl, getServiceWhatsAppUrl } from "@/lib/tokens";
import { contactInfo } from "@/data/company";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface CapabilitiesProps {
  chapters: Capability[];
}

const RELATED_PROJECT: Record<string, { name: string; href: string }> = {
  "online-stores": { name: "Voxxer & MAISON", href: "/work/voxxer-motorsports" },
  portfolios: { name: "Frame & Forever", href: "/work/frame-and-forever" },
  "custom-websites": { name: "The Magazine Co.", href: "/work/the-magazine-co" },
};

export function Capabilities({ chapters }: CapabilitiesProps) {
  return (
    <main style={{ backgroundColor: COLOR.paper }}>
      <section className={`${CONTAINER_CLASS} pt-28 md:pt-36 pb-12`}>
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
            Services &amp; Website Types
          </p>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 400,
              fontSize: "clamp(2.2rem, 4.8vw, 3.7rem)",
              lineHeight: 1.06,
              letterSpacing: "-0.025em",
              color: COLOR.ink,
              margin: "0 0 18px 0",
              maxWidth: 740,
            }}
          >
            All kinds of websites, built around how your business actually works.
          </h1>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(1rem, 1.7vw, 1.12rem)",
              lineHeight: 1.65,
              color: COLOR.graphite,
              margin: 0,
              maxWidth: 640,
            }}
          >
            Whether you need a sharp business website, a fast online store, a visual portfolio, or a custom web build—we prioritize mobile usability, clarity, and direct enquiries.
          </p>
        </Reveal>
      </section>

      <section className={`${CONTAINER_CLASS} pb-20`}>
        <div style={{ borderTop: `1px solid ${COLOR.borderStrong}` }}>
          {chapters.map((chapter, i) => {
            const related = RELATED_PROJECT[chapter.slug];
            return (
              <Reveal key={chapter.slug} delay={i * 35}>
                <article
                  id={chapter.slug}
                  style={{
                    scrollMarginTop: 92,
                    borderBottom: `1px solid ${COLOR.border}`,
                  }}
                  className="py-12 md:py-16"
                >
                  <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    <div className="lg:col-span-5 min-w-0">
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: 11.5,
                          fontWeight: 500,
                          color: COLOR.signal,
                        }}
                      >
                        {String(i + 1).padStart(2, "0")} / Website Type
                      </span>
                      <h2
                        style={{
                          fontFamily: "var(--font-display)",
                          fontWeight: 400,
                          fontSize: "clamp(1.75rem, 3vw, 2.35rem)",
                          letterSpacing: "-0.02em",
                          color: COLOR.ink,
                          margin: "10px 0 12px 0",
                        }}
                      >
                        {chapter.title}
                      </h2>
                      <p
                        style={{
                          fontFamily: "var(--font-sans)",
                          fontSize: 15.5,
                          lineHeight: 1.65,
                          color: COLOR.graphite,
                          margin: "0 0 24px 0",
                        }}
                      >
                        {chapter.subhead}
                      </p>

                      <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                        <a
                          href={getServiceWhatsAppUrl(chapter.slug)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="sevona-btn-signal w-full sm:w-auto"
                        >
                          <WhatsAppIcon size={15} />
                          <span>Discuss this option</span>
                        </a>
                        {related && (
                          <Link href={related.href} className="sevona-btn-quiet w-full sm:w-auto">
                            Example: {related.name} &rarr;
                          </Link>
                        )}
                      </div>
                    </div>

                    <div className="lg:col-span-7 min-w-0 grid sm:grid-cols-2 gap-6">
                      <DetailBox label="Why it matters" body={chapter.why} />
                      <DetailBox label="What goes wrong" body={chapter.problem} />
                      <DetailBox label="How SEVONA builds it" body={chapter.approach} />
                      <DetailBox label="What you get" body={chapter.clientExperience} />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section style={{ backgroundColor: COLOR.ink }}>
        <div className="max-w-4xl mx-auto px-5 sm:px-6 md:px-10 py-16 md:py-20 text-center">
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 400,
              fontSize: "clamp(1.85rem, 3.8vw, 2.75rem)",
              color: COLOR.reverse,
              letterSpacing: "-0.02em",
              margin: "0 0 14px 0",
            }}
          >
            Unsure which setup fits best?
          </h2>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 16,
              lineHeight: 1.65,
              color: "rgba(250,249,246,0.7)",
              margin: "0 auto 28px",
              maxWidth: 500,
            }}
          >
            Send a quick WhatsApp message with what your business does and we&apos;ll suggest the clearest path.
          </p>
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
              className="sevona-link-arrow no-underline py-3 px-4"
              style={{ fontFamily: "var(--font-sans)", fontWeight: 540, fontSize: 14, color: "rgba(250,249,246,0.82)" }}
            >
              Or email {contactInfo.email} <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

function DetailBox({ label, body }: { label: string; body: string }) {
  return (
    <div
      className="p-5"
      style={{
        backgroundColor: COLOR.paperDeep,
        borderTop: `2px solid ${COLOR.ink}`,
        borderRadius: 2,
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          color: COLOR.signal,
          margin: "0 0 8px 0",
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 14.5,
          lineHeight: 1.65,
          color: COLOR.inkSoft,
          margin: 0,
        }}
      >
        {body}
      </p>
    </div>
  );
}
