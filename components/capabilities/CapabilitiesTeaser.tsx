import Link from "next/link";
import { Capability } from "@/types";
import { COLOR, CONTAINER_CLASS, getServiceWhatsAppUrl } from "@/lib/tokens";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface CapabilitiesTeaserProps {
  chapters: Capability[];
}

const EXAMPLE_LINKS: Record<string, { label: string; shortLabel: string; href: string }> = {
  "business-websites": {
    label: "Explore business sites",
    shortLabel: "Explore",
    href: "/services#business-websites",
  },
  "online-stores": {
    label: "See Voxxer & MAISON",
    shortLabel: "See stores",
    href: "/work/voxxer-motorsports",
  },
  portfolios: {
    label: "See Frame & Forever",
    shortLabel: "See demo",
    href: "/work/frame-and-forever",
  },
  "custom-websites": {
    label: "See The Magazine Co.",
    shortLabel: "See project",
    href: "/work/the-magazine-co",
  },
};

export function CapabilitiesTeaser({ chapters }: CapabilitiesTeaserProps) {
  return (
    <section
      aria-labelledby="website-types-heading"
      style={{ backgroundColor: COLOR.paperDeep, borderBottom: `1px solid ${COLOR.border}` }}
    >
      <div className={`${CONTAINER_CLASS} py-14 sm:py-16 md:py-24`}>
        <Reveal>
          <div className="grid lg:grid-cols-12 gap-5 sm:gap-6 items-end mb-10 sm:mb-12 md:mb-14">
            <div className="lg:col-span-7 min-w-0">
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
                01 / What we build
              </p>
              <h2
                id="website-types-heading"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 400,
                  fontSize: "clamp(1.85rem, 3.6vw, 2.95rem)",
                  lineHeight: 1.08,
                  letterSpacing: "-0.02em",
                  color: COLOR.ink,
                  margin: 0,
                }}
              >
                Pick the kind of website your business needs.
              </h2>
            </div>

            <div className="lg:col-span-5 lg:text-right min-w-0">
              <p
                className="lg:max-w-[390px] lg:ml-auto"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 15,
                  lineHeight: 1.6,
                  color: COLOR.graphite,
                  margin: "0 0 10px 0",
                }}
              >
                Not sure which fit makes sense? Tell us what you offer and we&apos;ll help scope it.
              </p>
              <Link
                href="/services"
                className="sevona-link-arrow no-underline"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 580,
                  fontSize: 14,
                  color: COLOR.ink,
                }}
              >
                Compare all website types <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Hairline-ruled architectural 2x2 grid (2x2 at >=340px mobile, graceful 1-col below) */}
        <div
          className="grid grid-cols-1 min-[340px]:grid-cols-2"
          style={{ borderTop: `1px solid ${COLOR.borderStrong}`, borderBottom: `1px solid ${COLOR.border}` }}
        >
          {chapters.map((chapter, idx) => {
            const example = EXAMPLE_LINKS[chapter.slug];
            const isLeftCol = idx % 2 === 0;
            const isTopRow = idx < 2;
            return (
              <div
                key={chapter.slug}
                className={`py-5 sm:py-9 flex flex-col justify-between gap-4 sm:gap-6 min-w-0 ${
                  isLeftCol
                    ? "min-[340px]:pr-3.5 sm:pr-8 lg:pr-12 min-[340px]:border-r min-[340px]:border-black/10"
                    : "min-[340px]:pl-3.5 sm:pl-8 lg:pl-12"
                } ${isTopRow ? "border-b border-black/10" : "border-b min-[340px]:border-b-0 border-black/10 last:border-b-0"}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-4">
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 11.5,
                        color: COLOR.signal,
                        fontWeight: 500,
                      }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <Link
                      href={`/services#${chapter.slug}`}
                      className="no-underline py-1"
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 11,
                        color: COLOR.graphite,
                      }}
                    >
                      Details &rarr;
                    </Link>
                  </div>

                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 400,
                      fontSize: "clamp(1.15rem, 2.4vw, 1.85rem)",
                      lineHeight: 1.15,
                      letterSpacing: "-0.015em",
                      color: COLOR.ink,
                      margin: "0 0 8px 0",
                    }}
                  >
                    {chapter.title}
                  </h3>

                  <p
                    className="text-[13px] sm:text-[15px]"
                    style={{
                      fontFamily: "var(--font-sans)",
                      lineHeight: 1.55,
                      color: COLOR.graphite,
                      margin: 0,
                      maxWidth: 480,
                    }}
                  >
                    {chapter.subhead}
                  </p>
                </div>

                <div className="pt-3 sm:pt-4 border-t border-black/[0.07] flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2 sm:gap-3">
                  {example && (
                    <Link
                      href={example.href}
                      className="sevona-link-arrow no-underline min-h-[36px] sm:min-h-0"
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontWeight: 580,
                        fontSize: 13,
                        color: COLOR.ink,
                      }}
                    >
                      <span className="sm:hidden">{example.shortLabel}</span>
                      <span className="hidden sm:inline">{example.label}</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  )}

                  <a
                    href={getServiceWhatsAppUrl(chapter.slug)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 no-underline min-h-[36px] sm:min-h-0"
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 580,
                      fontSize: 12.5,
                      color: COLOR.signal,
                    }}
                  >
                    <WhatsAppIcon size={13} />
                    <span className="sm:hidden">Enquire</span>
                    <span className="hidden sm:inline">Ask on WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
