"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { COLOR, CONTAINER_CLASS, EASE, TIMING } from "@/lib/tokens";
import { OpeningPhase } from "@/lib/context/OpeningContext";
import { HeroContent } from "@/types";
import { Wordmark } from "./Wordmark";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface HeroProps {
  phase: OpeningPhase;
  reducedMotion: boolean;
  heroVRef?: React.RefObject<HTMLSpanElement>;
  content: HeroContent;
}

interface HeroPreviewItem {
  id: string;
  tabLabel: string;
  shortLabel: string;
  href: string;
  domain: string;
  label: string;
  src: string;
  alt: string;
  dark?: boolean;
}

const HERO_PREVIEWS: HeroPreviewItem[] = [
  {
    id: "magazine",
    tabLabel: "Magazine Co.",
    shortLabel: "The Magazine Co.",
    href: "/work/the-magazine-co",
    domain: "mazine-tan.vercel.app",
    label: "Client",
    src: "/projects/magazine-cover.webp",
    alt: "The Magazine Co. personalized printed magazine storefront preview",
  },
  {
    id: "voxxer",
    tabLabel: "Voxxer",
    shortLabel: "Voxxer Motorsports",
    href: "/work/voxxer-motorsports",
    domain: "voxxermotorsports.in",
    label: "Client",
    src: "/projects/voxxer-cover.webp",
    alt: "Voxxer Motorsports dark automotive performance storefront preview",
    dark: true,
  },
  {
    id: "maison",
    tabLabel: "MAISON",
    shortLabel: "MAISON",
    href: "/work/maison",
    domain: "maison-three-beta.vercel.app",
    label: "Demo",
    src: "/projects/maison-cover.webp",
    alt: "MAISON fashion ecommerce demo storefront preview",
  },
];

interface BrowserWindowProps {
  href: string;
  domain: string;
  src: string;
  alt: string;
  label?: string;
  dark?: boolean;
  priority?: boolean;
  sizes: string;
  className?: string;
  compact?: boolean;
}

function BrowserWindow({
  href,
  domain,
  src,
  alt,
  label,
  dark = false,
  priority = false,
  sizes,
  className = "",
  compact = false,
}: BrowserWindowProps) {
  return (
    <Link
      href={href}
      aria-label={`Open ${domain} case study`}
      className={`group block no-underline sevona-browser-window ${dark ? "sevona-browser-window--dark" : ""
        } ${className}`}
    >
      <div
        className="flex items-center justify-between px-3"
        style={{
          height: compact ? 24 : 28,
          backgroundColor: dark ? "#1F2125" : "#F5F4F0",
          borderBottom: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(20,19,17,0.08)"}`,
        }}
      >
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span
            className="rounded-full"
            style={{
              width: compact ? 5 : 6,
              height: compact ? 5 : 6,
              backgroundColor: dark ? "rgba(255,255,255,0.22)" : "rgba(20,19,17,0.2)",
            }}
          />
          <span
            className="rounded-full"
            style={{
              width: compact ? 5 : 6,
              height: compact ? 5 : 6,
              backgroundColor: dark ? "rgba(255,255,255,0.16)" : "rgba(20,19,17,0.14)",
            }}
          />
          <span
            className="rounded-full"
            style={{
              width: compact ? 5 : 6,
              height: compact ? 5 : 6,
              backgroundColor: dark ? "rgba(255,255,255,0.12)" : "rgba(20,19,17,0.1)",
            }}
          />
        </div>

        <span
          className="truncate px-2"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: compact ? 10 : 10.5,
            color: dark ? "rgba(255,255,255,0.62)" : COLOR.graphite,
          }}
        >
          {domain}
        </span>

        {label ? (
          <span
            className="shrink-0"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: compact ? 9 : 9.5,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: dark ? "rgba(255,255,255,0.54)" : COLOR.graphite,
            }}
          >
            {label}
          </span>
        ) : (
          <span className="w-4 shrink-0" aria-hidden="true" />
        )}
      </div>

      <div className="relative w-full aspect-[16/10] overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
    </Link>
  );
}

function PhoneHeroPreview() {
  const [activeIdx, setActiveIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const active = HERO_PREVIEWS[activeIdx];

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 36) return;
    if (delta < 0) {
      setActiveIdx((prev) => (prev + 1) % HERO_PREVIEWS.length);
    } else {
      setActiveIdx((prev) => (prev - 1 + HERO_PREVIEWS.length) % HERO_PREVIEWS.length);
    }
  }

  return (
    <div className="sm:hidden flex flex-col gap-3">
      <div
        className="flex items-center gap-1.5"
        role="tablist"
        aria-label="Featured hero previews"
      >
        {HERO_PREVIEWS.map((item, idx) => {
          const isCurrent = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => setActiveIdx(idx)}
              className="flex-1 min-w-0 px-2 py-2.5 text-center truncate cursor-pointer transition-colors duration-150"
              style={{
                minHeight: 40,
                borderRadius: 3,
                border: `1px solid ${isCurrent ? COLOR.ink : COLOR.border}`,
                backgroundColor: isCurrent ? COLOR.ink : "#FFFFFF",
                color: isCurrent ? COLOR.reverse : COLOR.ink,
                fontFamily: "var(--font-mono)",
                fontSize: 10.5,
                letterSpacing: "0.02em",
              }}
            >
              {item.tabLabel}
            </button>
          );
        })}
      </div>

      <div onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <BrowserWindow
          href={active.href}
          domain={active.domain}
          label={active.label}
          src={active.src}
          alt={active.alt}
          dark={active.dark}
          priority
          sizes="92vw"
        />
      </div>

      <div className="flex items-center justify-between pt-0.5">
        <Link
          href={active.href}
          className="sevona-link-arrow no-underline"
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 560,
            fontSize: 13,
            color: COLOR.ink,
          }}
        >
          Inspect {active.shortLabel} <span aria-hidden="true">&rarr;</span>
        </Link>

        <span
          aria-live="polite"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            color: COLOR.graphite,
          }}
        >
          {String(activeIdx + 1).padStart(2, "0")} / {String(HERO_PREVIEWS.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

export function Hero({ phase, reducedMotion, heroVRef, content }: HeroProps) {
  const contentRevealed = reducedMotion || phase === "flying" || phase === "ready";

  const copyTransition = reducedMotion
    ? { duration: 0 }
    : phase === "flying"
      ? {
          duration: TIMING.heroRevealMs / 1000,
          delay: TIMING.heroRevealDelayMs / 1000,
          ease: EASE.macro,
        }
      : { duration: 0 };

  const mediaTransition = reducedMotion
    ? { duration: 0 }
    : phase === "flying"
      ? {
          duration: TIMING.heroRevealMs / 1000,
          delay: (TIMING.heroRevealDelayMs + 70) / 1000,
          ease: EASE.macro,
        }
      : { duration: 0 };

  return (
    <section
      id="top"
      className={`relative ${CONTAINER_CLASS} pt-24 sm:pt-28 lg:pt-28 xl:pt-32 pb-12 sm:pb-16 lg:pb-20 xl:pb-24`}
    >
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-12 items-center">
        {/* Left column: Wordmark + Headline + Supporting Copy + Black/White Hero Actions */}
        <div className="lg:col-span-5 min-w-0">
          <div className="mb-5 sm:mb-6">
            <Wordmark phase={phase} reducedMotion={reducedMotion} vRef={heroVRef} />
          </div>

          <motion.div
            data-hero-reveal="true"
            initial={false}
            animate={{
              opacity: contentRevealed ? 1 : 0,
              y: contentRevealed ? 0 : 10,
            }}
            transition={copyTransition}
          >
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 400,
                fontSize: "clamp(2.15rem, 4vw, 3.85rem)",
                lineHeight: 1.06,
                letterSpacing: "-0.025em",
                color: COLOR.ink,
                margin: "0 0 18px 0",
                maxWidth: 540,
              }}
            >
              A better website starts with a{" "}
              <em style={{ fontStyle: "italic", color: COLOR.ink }}>clearer</em> idea.
            </h1>

            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 420,
                fontSize: "clamp(0.98rem, 1.35vw, 1.08rem)",
                lineHeight: 1.65,
                color: COLOR.graphite,
                margin: "0 0 26px 0",
                maxWidth: 460,
              }}
            >
              {content.lead}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <a
                href={content.cta.href}
                target={content.cta.external ? "_blank" : undefined}
                rel={content.cta.external ? "noopener noreferrer" : undefined}
                className="sevona-btn-hero-primary w-full sm:w-auto"
              >
                <WhatsAppIcon size={16} />
                <span>{content.cta.label}</span>
              </a>

              <a href={content.secondaryCta.href} className="sevona-btn-hero-secondary w-full sm:w-auto">
                <span>{content.secondaryCta.label}</span>
                <span aria-hidden="true">&darr;</span>
              </a>
            </div>

            <div
              className="hidden md:flex mt-7 pt-5 flex-wrap gap-x-5 gap-y-1.5"
              style={{ borderTop: `1px solid ${COLOR.border}` }}
            >
              {["Business websites", "Online stores", "Portfolios", "Custom web builds"].map((item) => (
                <span
                  key={item}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11.5,
                    color: COLOR.graphite,
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right column: Desktop layered collage + Tablet balanced composition + Phone compact switcher */}
        <motion.div
          className="lg:col-span-7 min-w-0"
          data-hero-reveal="true"
          initial={false}
          animate={{
            opacity: contentRevealed ? 1 : 0,
            y: contentRevealed ? 0 : 14,
          }}
          transition={mediaTransition}
        >
          {/* Desktop & 1024px landscape layered collage (>= 1024px) */}
          <div className="hidden lg:block relative w-full h-[430px] xl:h-[515px]">
            <div className="absolute left-0 top-0" style={{ width: "61%", zIndex: 10 }}>
              <BrowserWindow
                href="/work/voxxer-motorsports"
                domain="voxxermotorsports.in"
                label="Client"
                src="/projects/voxxer-cover.webp"
                alt="Voxxer Motorsports dark automotive performance storefront preview"
                dark
                priority
                sizes="(max-width: 1280px) 40vw, 560px"
              />
            </div>

            <div className="absolute right-0 top-[38px] xl:top-[50px]" style={{ width: "57%", zIndex: 20 }}>
              <BrowserWindow
                href="/work/maison"
                domain="maison-three-beta.vercel.app"
                label="Demo"
                src="/projects/maison-cover.webp"
                alt="MAISON fashion ecommerce demo storefront preview"
                priority
                sizes="(max-width: 1280px) 38vw, 520px"
              />
            </div>

            <div className="absolute bottom-0 left-[11%]" style={{ width: "64%", zIndex: 30 }}>
              <BrowserWindow
                href="/work/the-magazine-co"
                domain="mazine-tan.vercel.app"
                label="Client"
                src="/projects/magazine-cover.webp"
                alt="The Magazine Co. personalized printed magazine storefront preview"
                priority
                sizes="(max-width: 1280px) 42vw, 590px"
              />
            </div>
          </div>

          {/* Tablet deliberate balanced layout (640px–1023px) */}
          <div className="hidden sm:flex lg:hidden flex-col gap-4">
            <BrowserWindow
              href="/work/the-magazine-co"
              domain="mazine-tan.vercel.app"
              label="Client"
              src="/projects/magazine-cover.webp"
              alt="The Magazine Co. personalized printed magazine storefront preview"
              priority
              sizes="(max-width: 1024px) 92vw, 720px"
            />
            <div className="grid grid-cols-2 gap-4">
              <BrowserWindow
                href="/work/voxxer-motorsports"
                domain="voxxermotorsports.in"
                label="Client"
                src="/projects/voxxer-cover.webp"
                alt="Voxxer Motorsports storefront preview"
                dark
                compact
                sizes="(max-width: 1024px) 46vw, 350px"
              />
              <BrowserWindow
                href="/work/maison"
                domain="maison-three-beta.vercel.app"
                label="Demo"
                src="/projects/maison-cover.webp"
                alt="MAISON fashion demo preview"
                compact
                sizes="(max-width: 1024px) 46vw, 350px"
              />
            </div>
          </div>

          {/* Phone compact interactive preview (< 640px) */}
          <PhoneHeroPreview />
        </motion.div>
      </div>
    </section>
  );
}
