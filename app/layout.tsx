import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { getSEO, getFooterContent, getNavigation, getCapabilities, getFeaturedProjects, getContactInfo } from "@/lib/content";
import { Footer } from "@/components/layout/Footer";
import { NavMount } from "@/components/layout/NavMount";
import { OpeningCurtain } from "@/components/opening/OpeningCurtain";
import { PageTransition } from "@/components/layout/PageTransition";
import { ChatWidget } from "@/components/chatbot/ChatWidget";
import { NavVisibilityProvider } from "@/lib/context/NavVisibilityContext";
import { OpeningProvider } from "@/lib/context/OpeningContext";
// @ts-ignore: CSS module type declarations are not present in this project setup.
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
  adjustFontFallback: false,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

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
    <html
      lang="en"
      className={`${inter.className} ${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans">
        <NavVisibilityProvider>
          <OpeningProvider>
            <OpeningCurtain />
            <NavMount links={navLinks} />
            <PageTransition>{children}</PageTransition>
            <ChatWidget />
          </OpeningProvider>
        </NavVisibilityProvider>
        <Footer
          content={footerContent}
          navLinks={navLinks}
          capabilities={capabilities}
          featuredProjects={featuredProjects}
          contactInfo={contactInfo}
        />
      </body>
    </html>
  );
}
