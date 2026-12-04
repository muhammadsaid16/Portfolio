import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { clashDisplay } from "@/lib/fonts";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const SITE_URL = "https://hyro-six.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hyro — Frontend-first full-stack developer",
    template: "%s — Hyro",
  },
  description:
    "Hyro builds polished products, developer tools, and web applications. Current work: Ruvren, Ledger, Quran Cognitive OS, atelier.os, Qestak, Kinetix Studio.",
  keywords: [
    "Hyro",
    "frontend developer",
    "full-stack developer",
    "Next.js",
    "React",
    "TypeScript",
    "certificates",
  ],
  authors: [{ name: "Hyro", url: "https://github.com/muhammadsaid16" }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Hyro",
    title: "Hyro — Frontend-first full-stack developer",
    description:
      "Polished products, developer tools, and web applications. Current work: Ruvren, Ledger, Quran Cognitive OS, atelier.os, Qestak, Kinetix Studio.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hyro — Frontend-first full-stack developer",
    description:
      "Polished products, developer tools, and web applications. Current work: Ruvren, Ledger, Quran Cognitive OS, atelier.os, Qestak, Kinetix Studio.",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${jetbrains.variable} ${clashDisplay.variable}`}
    >
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-sm focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
