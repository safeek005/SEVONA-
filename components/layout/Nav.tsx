"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { COLOR, CONTAINER_CLASS, buildWhatsAppUrl } from "@/lib/tokens";
import { NavLink } from "@/types";
import { VMark } from "@/components/opening/VMark";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface NavProps {
  visible?: boolean;
  links: NavLink[];
}

export function Nav({ visible = true, links }: NavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!visible) return null;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backgroundColor: "#FCFCFB",
        borderBottom: `1px solid ${COLOR.border}`,
      }}
    >
      <div className={`${CONTAINER_CLASS} flex items-center justify-between h-16 lg:h-[70px]`}>
        {/* V mark alone on the left, comfortable >=44px tap target */}
        <Link
          href="/"
          aria-label="SEVONA — Home"
          className="inline-flex items-center justify-center no-underline transition-opacity hover:opacity-70 shrink-0 -ml-2"
          style={{ minWidth: 44, minHeight: 44 }}
        >
          <VMark size={19} />
        </Link>

        {/* Desktop navigation (>= 1024px) */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7 xl:gap-9">
          {links.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href === "/projects" && pathname.startsWith("/work/"));
            return (
              <Link
                key={link.href}
                href={link.href}
                className="relative py-2 no-underline transition-colors duration-150 whitespace-nowrap"
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: isActive ? 620 : 480,
                  fontSize: 14,
                  color: isActive ? COLOR.signal : COLOR.ink,
                }}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      bottom: 2,
                      height: 1.5,
                      backgroundColor: COLOR.signal,
                    }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="sevona-btn-hero-primary !min-h-[40px] !py-2 !px-4 !text-[13.5px]"
          >
            <WhatsAppIcon size={14} />
            <span>Discuss your website</span>
          </a>
        </div>

        {/* Symbol-only architectural Menu / Close button on tablet & phone (< 1024px) */}
        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center bg-transparent cursor-pointer shrink-0 transition-colors duration-150 hover:bg-black/[0.04]"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="sevona-mobile-menu"
          style={{
            width: 44,
            height: 44,
            borderRadius: 3,
            border: `1px solid ${open ? COLOR.ink : COLOR.borderStrong}`,
            backgroundColor: open ? COLOR.ink : "transparent",
            color: open ? COLOR.reverse : COLOR.ink,
          }}
        >
          {open ? (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M4 4L14 14M14 4L4 14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" />
            </svg>
          ) : (
            <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden="true">
              <line x1="2" y1="2" x2="18" y2="2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
              <line x1="6" y1="7" x2="18" y2="7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
              <line x1="2" y1="12" x2="14" y2="12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
              <rect x="2" y="6.1" width="1.8" height="1.8" fill={COLOR.signal} />
            </svg>
          )}
        </button>
      </div>

      {/* Tablet & Mobile drawer: fits viewport height, scrolls internally if needed, never clips Close */}
      {open && (
        <div
          id="sevona-mobile-menu"
          className="lg:hidden border-t border-black/10 px-5 sm:px-6 pb-8 pt-3 flex flex-col justify-between overflow-y-auto"
          style={{
            backgroundColor: COLOR.paper,
            height: "calc(100dvh - 4rem)",
            maxHeight: "calc(100dvh - 4rem)",
          }}
        >
          <nav aria-label="Mobile navigation">
            <ul className="list-none m-0 p-0 flex flex-col">
              {links.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href === "/projects" && pathname.startsWith("/work/"));
                return (
                  <li key={link.href} className="border-b border-black/[0.08] last:border-b-0">
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between py-4 no-underline"
                      style={{
                        minHeight: 52,
                        fontFamily: "var(--font-sans)",
                        fontWeight: isActive ? 620 : 500,
                        fontSize: 17,
                        color: isActive ? COLOR.signal : COLOR.ink,
                      }}
                    >
                      <span>{link.label}</span>
                      <span aria-hidden="true" style={{ color: isActive ? COLOR.signal : COLOR.graphite }}>
                        &rarr;
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-6 pt-4 border-t border-black/10">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="sevona-btn w-full"
              onClick={() => setOpen(false)}
            >
              <WhatsAppIcon size={15} />
              <span>Discuss your website</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
