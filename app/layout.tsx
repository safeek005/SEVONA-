import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { getSEO, getFooterContent, getNavigation, getCapabilities, getFeaturedProjects, getContactInfo } from "@/lib/content";
import { PaperTexture } from "@/components/layout/PaperTexture";
import { Footer } from "@/components/layout/Footer";
import { NavMount } from "@/components/layout/NavMount";
import { PageTransition } from "@/components/layout/PageTransition";
import { ChatWidget } from "@/components/chatbot/ChatWidget";
import { NavVisibilityProvider } from "@/lib/context/NavVisibilityContext";
// @ts-ignore: CSS module type declarations are not present in this project setup.
import "./globals.css";

// Variable fonts, self-hosted via next/font (no runtime CDN request,
// no layout shift). Both expose a continuous weight axis, which is
// what lets the design system's bespoke weights (655 / 680 / 620 /
// 560) render as real interpolated cuts rather than rounded stock
// weights, until the licensed Sevona Sans / Sevona Mono files exist.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

/**
 * `generateMetadata` rather than a static `export const metadata` —
 * the static form can't `await`, and SEO copy lives in the content
 * layer like everything else. This is the site-wide fallback; a
 * route that needs its own metadata (a project page, eventually a
 * blog post) exports its own `generateMetadata` calling `getSEO()`
 * or `getProjectSEO()` with a different key, and Next.js merges the
 * two automatically.
 */
export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSEO("home");
  return {
    metadataBase: new URL("https://sevona.tech"),
    title: seo.title,
    description: seo.description,
    robots: seo.noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: seo.title,
      description: seo.description,
      type: "website",
      url: "https://sevona.tech",
      siteName: "SEVONA",
      images: seo.ogImage ? [seo.ogImage] : undefined,
    },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [footerContent, navLinks, capabilities, featuredProjects, contactInfo] = await Promise.all([
    getFooterContent(),
    getNavigation(),
    getCapabilities(),
    getFeaturedProjects(),
    getContactInfo(),
  ]);

  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <PaperTexture />
        <NavVisibilityProvider>
          <NavMount links={navLinks} />
          <PageTransition>{children}</PageTransition>
          <ChatWidget />
        </NavVisibilityProvider>
        <Footer content={footerContent} navLinks={navLinks} capabilities={capabilities} featuredProjects={featuredProjects} contactInfo={contactInfo} />
      </body>
    </html>
  );
}