import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Caveat, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, KEYWORDS, SITE_URL } from "@/lib/site";

// Bricolage Grotesque carries everything; the serif italic answers it in second headline lines
// and the handwriting only appears on the polaroid and desk notes.
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-instrument", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], weight: "600", variable: "--font-caveat", display: "swap", preload: false });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: "%s | Jaimin Panchal" },
  description: DEFAULT_DESCRIPTION,
  keywords: KEYWORDS,
  category: "technology",
  publisher: "Jaimin Panchal",
  formatDetection: { telephone: false, address: false, email: false },
  // Search Console / Bing Webmaster verification: set the env vars after adding the property.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
  applicationName: "Jaimin Panchal",
  authors: [{ name: "Jaimin Panchal", url: SITE_URL }],
  creator: "Jaimin Panchal",
  openGraph: { siteName: "Jaimin Panchal", locale: "en_IN", type: "website", title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, url: "/" },
  twitter: { card: "summary_large_image", title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION },
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#15110f" },
    { media: "(prefers-color-scheme: light)", color: "#fbf7ee" },
  ],
  colorScheme: "light dark",
};

// Applies the stored motion preference before first paint (prevents an animation flash
// for visitors who chose "Reduced" in the settings panel).
// Also covers the home page before first paint when the intro will play (first visit this
// session, motion allowed). A 5s safety timeout guarantees the cover can never trap anyone.
const motionBootScript = `(function(){var d=document.documentElement;d.classList.add("js");try{var p=JSON.parse(localStorage.getItem("jp-experience")||"{}");if(p.motion&&p.motion!=="system")d.setAttribute("data-motion",p.motion);var rm=p.motion==="reduced"||(p.motion!=="full"&&matchMedia("(prefers-reduced-motion: reduce)").matches);if(location.pathname==="/"&&!rm&&!sessionStorage.getItem("jp-intro-seen")){d.setAttribute("data-intro","");setTimeout(function(){d.removeAttribute("data-intro")},5000)}}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${bricolage.variable} ${instrument.variable} ${caveat.variable} ${geistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
