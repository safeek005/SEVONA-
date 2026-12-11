import Link from "next/link";
import { FooterContent, NavLink, Capability, Project, ContactInfo } from "@/types";
import { COLOR, CONTAINER_CLASS } from "@/lib/tokens";
import { VMark } from "@/components/opening/VMark";

interface FooterProps {
  content: FooterContent;
  navLinks: NavLink[];
  capabilities: Capability[];
  featuredProjects: Project[];
  contactInfo: ContactInfo;
}

export function Footer({ content, navLinks, capabilities, featuredProjects, contactInfo }: FooterProps) {
  const nonBreakingPhone = contactInfo.phone.replace(/ /g, "\u00A0");

  return (
    <footer style={{ backgroundColor: COLOR.ink, color: COLOR.reverse }}>
      <div className={`${CONTAINER_CLASS} pt-14 pb-8`}>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-x-6 sm:gap-x-8 gap-y-10 pb-10 border-b border-white/10">
          <div className="col-span-2 sm:col-span-4 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5 no-underline">
              <VMark size={18} color={COLOR.reverse} />
              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 650,
                  fontSize: 13,
                  letterSpacing: "0.14em",
                  color: COLOR.reverse,
                }}
              >
                SEVONA
              </span>
            </Link>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 420,
                fontSize: 14,
                lineHeight: 1.65,
                color: "rgba(250,249,246,0.68)",
                marginTop: 14,
                maxWidth: 300,
              }}
            >
              {content.brandStatement}
            </p>
          </div>

          <FooterColumn title="Navigation">
            {navLinks.map((link) => (
              <FooterLink key={link.href} href={link.href}>
                {link.label}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Websites">
            {capabilities.map((c) => (
              <FooterLink key={c.slug} href={`/services#${c.slug}`}>
                {c.title}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Selected Work">
            {featuredProjects.map((p) => (
              <FooterLink key={p.slug} href={`/work/${p.slug}`}>
                {p.name}
              </FooterLink>
            ))}
          </FooterColumn>

          <div className="col-span-2 sm:col-span-1">
            <FooterColumn title="Enquiries">
              <FooterLink href={contactInfo.whatsappHref} external>
                WhatsApp: {nonBreakingPhone}
              </FooterLink>
              <FooterLink href={`mailto:${contactInfo.email}`}>{contactInfo.email}</FooterLink>
              <FooterLink href="/contact">Contact options &rarr;</FooterLink>
            </FooterColumn>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 12.5,
              color: "rgba(250,249,246,0.52)",
              margin: 0,
            }}
          >
            {content.finalSentence}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {content.socialLinks.map((link) => {
              const isExternal = link.href.startsWith("http");
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="sevona-footer-link"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 12.5,
                    color: "rgba(250,249,246,0.68)",
                    textDecoration: "none",
                  }}
                >
                  {link.label}
                </a>
              );
            })}
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11.5,
                color: "rgba(250,249,246,0.45)",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {content.copyrightLine}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p
        style={{
          fontFamily: "var(--font-mono)",
          fontWeight: 500,
          fontSize: 11,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "rgba(250,249,246,0.45)",
          marginBottom: 14,
          marginTop: 0,
        }}
      >
        {title}
      </p>
      <div className="flex flex-col gap-2.5">{children}</div>
    </div>
  );
}

function FooterLink({
  href,
  children,
  external,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const isInternal = href.startsWith("/");
  const commonStyle: React.CSSProperties = {
    fontFamily: "var(--font-sans)",
    fontWeight: 420,
    fontSize: 13.5,
    lineHeight: 1.45,
    color: "rgba(250,249,246,0.78)",
    textDecoration: "none",
  };
  if (isInternal) {
    return (
      <Link href={href} className="sevona-footer-link" style={commonStyle}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="sevona-footer-link"
      style={commonStyle}
    >
      {children}
    </a>
  );
}
