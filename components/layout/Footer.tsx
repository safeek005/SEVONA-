import Link from "next/link";
import { FooterContent, NavLink, Capability, Project, ContactInfo } from "@/types";
import { COLOR } from "@/lib/tokens";
import { VMark } from "@/components/opening/VMark";

interface FooterProps {
  content: FooterContent;
  navLinks: NavLink[];
  capabilities: Capability[];
  featuredProjects: Project[];
  contactInfo: ContactInfo;
}

/**
 * A compact, confident close — not a second page. The brand block
 * lives inside the same grid as the link columns rather than as its
 * own full-width section above them, and every gap here is
 * deliberately tighter than a "generous" reading would suggest:
 * a footer earns attention by being brief and well-made, not by
 * occupying as much scroll distance as the content above it.
 */
export function Footer({ content, navLinks, capabilities, featuredProjects, contactInfo }: FooterProps) {
  return (
    <footer style={{ backgroundColor: COLOR.ink }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10" style={{ paddingTop: 64, paddingBottom: 28 }}>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-x-8 gap-y-10" style={{ marginBottom: 40 }}>
          {/* Brand — spans two columns on desktop, sits in the same grid rhythm as everything else */}
          <div className="col-span-2 md:col-span-2">
            <VMark size={20} color={COLOR.reverse} />
            <p
              style={{
                fontFamily: "var(--font-sans)", fontWeight: 440, fontSize: 14, lineHeight: 1.6,
                color: "rgba(250,249,246,0.55)", marginTop: 14, maxWidth: 260,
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

          <FooterColumn title="Services">
            {capabilities.map((c) => (
              <FooterLink key={c.slug} href={`/services#${c.slug}`}>
                {c.title.split(" ").slice(0, 3).join(" ")}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Projects">
            {featuredProjects.map((p) => (
              <FooterLink key={p.slug} href={`/work/${p.slug}`}>
                {p.name}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Contact">
            <FooterLink href={`mailto:${contactInfo.email}`}>{contactInfo.email}</FooterLink>
            <FooterLink href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}>{contactInfo.phone}</FooterLink>
            <FooterLink href="/contact">Start a conversation &rarr;</FooterLink>
          </FooterColumn>
        </div>

        {/* Everything below the hairline is one tight, single-purpose row */}
        <div style={{ borderTop: "1px solid rgba(250,249,246,0.1)", paddingTop: 20 }} className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            style={{
              fontFamily: "var(--font-sans)", fontWeight: 440, fontSize: 12.5, color: "rgba(250,249,246,0.4)",
              margin: 0, order: 2, textAlign: "center",
            }}
            className="md:order-none"
          >
            {content.finalSentence}
          </p>

          <div className="flex items-center gap-5" style={{ order: 1 }}>
            {content.socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="sevona-footer-link"
                style={{ fontFamily: "var(--font-sans)", fontWeight: 440, fontSize: 12.5, color: "rgba(250,249,246,0.55)", textDecoration: "none" }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, color: "rgba(250,249,246,0.35)", fontVariantNumeric: "tabular-nums", order: 3, whiteSpace: "nowrap" }}>
            {content.copyrightLine}
          </span>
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
          fontFamily: "var(--font-sans)", fontWeight: 680, fontSize: 11, letterSpacing: "0.1em",
          textTransform: "uppercase", color: "rgba(250,249,246,0.38)", marginBottom: 14,
        }}
      >
        {title}
      </p>
      <div className="flex flex-col gap-2.5">{children}</div>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const isInternal = href.startsWith("/");
  const commonStyle: React.CSSProperties = {
    fontFamily: "var(--font-sans)", fontWeight: 440, fontSize: 13.5, color: "rgba(250,249,246,0.72)", textDecoration: "none",
  };
  if (isInternal) {
    return (
      <Link href={href} className="sevona-footer-link" style={commonStyle}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className="sevona-footer-link" style={commonStyle}>
      {children}
    </a>
  );
}
