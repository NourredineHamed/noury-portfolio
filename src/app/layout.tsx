import type { Metadata } from "next";
import {
  Space_Grotesk,
  Instrument_Serif,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CursorEnvironment } from "@/components/ui/CursorEnvironment";
import { SpeedInsights } from "@vercel/speed-insights/next";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NOURY — Nourredine Hamed | Full-Stack, IoT & Cloud Engineer · Video Editor",
    template: "%s | NOURY — Nourredine Hamed",
  },
  description:
    "Portfolio of Nourredine Hamed (NOURY) — Full-Stack Software Engineer (C#, .NET, Angular, React & TypeScript), IoT & Cloud Engineer, and Video Editor based in Tunis, Tunisia.",
  keywords: [
    "Nourredine Hamed",
    "NOURY",
    "Full-Stack Developer",
    "IoT Engineer",
    "Cloud Engineer",
    "Video Editor",
    "ASP.NET Core",
    "Angular",
    "Next.js",
    "Azure IoT",
    "ISET Mahdia",
  ],
  authors: [{ name: "Nourredine Hamed", url: "https://github.com/NourredineHamed/" }],
  openGraph: {
    title: "NOURY — Nourredine Hamed | Engineering & Visual Storytelling",
    description:
      "I build digital experiences and connected systems, and I create visual stories that make ideas memorable.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "NOURY — Nourredine Hamed",
    description:
      "Full-Stack Developer | IoT & Cloud Engineer | Video Editor",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen flex flex-col bg-[#090909] text-[#F4F4F5] antialiased relative">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#3B82F6] focus:text-white focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest"
        >
          Skip to main content
        </a>

        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[60] film-grain opacity-70"
        />

        <CursorEnvironment />
        <SiteHeader />

        <main id="main-content" className="flex-1 flex flex-col">
          {children}
        </main>

        <SiteFooter />
        <SpeedInsights />
      </body>
    </html>
  );
}
