import type { Metadata, Viewport } from "next";
import "@fontsource/unbounded/500.css";
import "@fontsource/unbounded/700.css";
import "@fontsource/onest/400.css";
import "@fontsource/onest/500.css";
import "@fontsource/onest/600.css";
import "@fontsource/onest/700.css";
import "./globals.css";
import { site } from "@/lib/content";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Dock from "@/components/Dock";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Elina Academy · Live online Hausa & Igbo classes",
    template: "%s · Elina Academy",
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Elina Academy · Live online Hausa & Igbo classes",
    description: site.description,
    url: site.url,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0e1c" },
  ],
};

// Structured data: tells Google the site's name, logo and contact details.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: `${site.url}/`,
      logo: `${site.url}/brand/icon-512.png`,
      description: site.description,
      email: site.email,
      telephone: `+${site.whatsapp.e164}`,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: site.email,
        telephone: `+${site.whatsapp.e164}`,
        availableLanguage: ["English", "Hausa", "Igbo"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: `${site.url}/`,
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

// Sets the theme before first paint: a saved light/dark choice, else the device setting.
// With no saved choice ("system"), it also follows the device live if that setting changes.
const themeScript = `(function(){var d=document.documentElement,m=window.matchMedia("(prefers-color-scheme: dark)");function p(){try{return localStorage.getItem("theme")}catch(e){return null}}function a(){var t=p();if(t!=="light"&&t!=="dark"){t=m.matches?"dark":"light"}d.setAttribute("data-theme",t)}a();try{m.addEventListener("change",a)}catch(e){}})()`;

// First visit only: show the 2-second intro. Decided before first paint so the page never flashes.
// Skipped for reduced motion, automated browsers, and when storage is blocked (it would replay every visit).
// A tap or key press ends it early.
const introScript = `(function(){try{var d=document.documentElement;if(localStorage.getItem("intro-seen")||navigator.webdriver||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;localStorage.setItem("intro-seen","1");d.classList.add("intro");var end=function(){d.classList.add("intro-done")};setTimeout(end,2000);window.addEventListener("pointerdown",end,{once:true});window.addEventListener("keydown",end,{once:true})}catch(e){}})()`;

// The 3D mark is the logo stacked in depth (CSS only, no 3D library), so it has real thickness.
// Back to front, so the front face is painted last whatever the browser does with depth.
const introLayers = Array.from({ length: 12 }, (_, i) => 11 - i);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="min-h-dvh bg-bg text-ink font-sans">
        <div className="intro-overlay" aria-hidden="true">
          <span className="intro-bubble" />
          <span className="intro-bubble" />
          <span className="intro-bubble" />
          <span className="intro-bubble" />
          <div className="intro-fade">
            <div className="intro-mark">
              {introLayers.map((i) => (
                <span key={i} style={{ "--z": i } as React.CSSProperties} />
              ))}
            </div>
          </div>
        </div>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-indigo focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <SmoothScroll />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Dock />
      </body>
    </html>
  );
}
