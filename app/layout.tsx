import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Space_Mono } from "next/font/google";
import "./globals.css";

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

export const metadata: Metadata = {
  title: "DreamSleeve — Synchronized dual-haptic embodiment",
  description:
    "DreamSleeve fuses neurostimulation and piezo-haptic texture into a single signal the nervous system can't tell from reality, gating the pain before the needle lands.",
  openGraph: {
    title: "DreamSleeve — Synchronized dual-haptic embodiment",
    description:
      "Two signals. One nervous system. No gap. A wearable that turns the needle into a boss fight.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0f22",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${spaceMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
