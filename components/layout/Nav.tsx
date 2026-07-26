"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { COLOR, EASE } from "@/lib/tokens";
import { NavLink } from "@/types";
import { VMark } from "@/components/opening/VMark";

interface NavProps {
  visible: boolean;
  /** Already filtered to published and sorted by order — see
   *  lib/content/navigation.ts. Nav just renders what it's given. */
  links: NavLink[];
}

/**
 * The only place on the site (outside the hero) that carries the
 * SEVONA mark — and it carries the V alone, never the full wordmark.
 *
 * Mounted once, globally, in app/layout.tsx — it renders on every
 * route. `visible` is the one thing that varies by page: on the
 * homepage it's driven by the opening sequence (NavVisibilityContext,
 * via NavMount), staying hidden until the hero has fully settled; on
 * every other route it's simply always true.
 */
export function Nav({ visible, links }: NavProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -8 }}
      transition={{ duration: 0.6, ease: EASE.macro }}
      style={{ pointerEvents: visible ? "auto" : "none" }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div
        className="transition-colors duration-500"
        style={{
          backgroundColor: scrolled ? "rgba(252,252,251,0.7)" : "rgba(252,252,251,0)",
          backdropFilter: scrolled ? "blur(18px) saturate(160%)" : "blur(0px)",
          WebkitBackdropFilter: scrolled ? "blur(18px) saturate(160%)" : "blur(0px)",
          borderBottom: `1px solid ${scrolled ? "rgba(20,19,17,0.07)" : "rgba(20,19,17,0)"}`,
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10" style={{ height: 74 }}>
          <Link href="/" aria-label="Sevona — home" className="inline-flex items-center p-1 opacity-100 hover:opacity-60 transition-opacity duration-200">
            <VMark size={17} />
          </Link>

          <ul className="hidden md:flex items-center gap-10 list-none m-0 p-0">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="sevona-nav-link"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 680,
                    fontSize: 14,
                    letterSpacing: "0.06em",
                    color: COLOR.ink,
                    textDecoration: "none",
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            className="md:hidden bg-transparent border-none cursor-pointer p-2"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            style={{ fontFamily: "var(--font-sans)", fontWeight: 680, fontSize: 14, color: COLOR.ink }}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>

        <div
          className="md:hidden overflow-hidden transition-[max-height] duration-[420ms]"
          style={{
            maxHeight: open ? 260 : 0,
            backgroundColor: "rgba(252,252,251,0.98)",
            borderBottom: open ? `1px solid ${COLOR.border}` : "none",
          }}
        >
          <ul className="list-none m-0" style={{ padding: "8px 24px 24px" }}>
            {links.map((link) => (
              <li key={link.href} style={{ padding: "12px 0" }}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  style={{ fontFamily: "var(--font-sans)", fontSize: 16, color: COLOR.ink, textDecoration: "none" }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <style jsx>{`
        .sevona-nav-link {
          position: relative;
        }
        .sevona-nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -6px;
          width: 0%;
          height: 1px;
          background: ${COLOR.signal};
          transition: width 240ms cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .sevona-nav-link:hover::after {
          width: 100%;
        }
      `}</style>
    </motion.header>
  );
}
