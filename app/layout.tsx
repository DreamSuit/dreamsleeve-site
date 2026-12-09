import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Space_Mono } from "next/font/google";
import "./globals.css";
import ConsentBanner from "@/components/ConsentBanner";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://dreamsuit.github.io/dreamsleeve-site";
const TITLE = "DreamSleeve — Synchronized dual-haptic embodiment";
const DESCRIPTION =
  "DreamSleeve fuses neurostimulation and piezo-haptic texture into a single signal the nervous system can't tell from reality, gating the pain before the needle lands — from a child's first vaccine to an adult's weekly GLP-1 pen.";
const OG_IMAGE = `${SITE_URL}/og.png`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "DreamSleeve",
  keywords: [
    "DreamSleeve",
    "needle pain",
    "TENS",
    "piezo haptics",
    "vaccine anxiety",
    "GLP-1",
    "wearable",
    "visuo-haptic",
  ],
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    siteName: "DreamSleeve",
    title: "Two signals. One nervous system. No gap.",
    description: DESCRIPTION,
    url: SITE_URL,
    locale: "en_US",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "DreamSleeve — Two signals. One nervous system. No gap.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Two signals. One nervous system. No gap.",
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0f22",
  width: "device-width",
  initialScale: 1,
};

// Structured data so search engines and social crawlers understand the
// product and brand behind the page. Rendered once in <head> via a JSON-LD
// script tag below.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "DreamSleeve",
      url: SITE_URL,
      logo: OG_IMAGE,
      description: DESCRIPTION,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "DreamSleeve",
      description: DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-US",
    },
    {
      "@type": "Product",
      "@id": `${SITE_URL}/#product`,
      name: "DreamSleeve",
      brand: { "@id": `${SITE_URL}/#organization` },
      category: "Wearable wellness device",
      description:
        "A synchronized dual-haptic wearable that fuses neurostimulation (TENS) and piezo-haptic texture into a single signal, gating needle pain before the injection lands.",
      image: OG_IMAGE,
      url: SITE_URL,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Before first paint: if the intro hasn't been seen this session, hold a
            solid backdrop over the page so the site never flashes before the
            intro overlay mounts after hydration. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{if(sessionStorage.getItem('ds-intro-seen')!=='1'){document.documentElement.classList.add('intro-pending');}}catch(e){}})();",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body>
        {children}
        <ConsentBanner />
      </body>
    </html>
  );
}
