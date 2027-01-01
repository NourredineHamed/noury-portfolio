"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, FolderGit2, MoveDown } from "lucide-react";
import { siteConfig } from "@/data/site";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { AnimatedHeadline } from "@/components/ui/AnimatedHeadline";
import { SignalFrameVisual } from "@/components/home/SignalFrameVisual";

const HeroSculptureCanvas = dynamic(
  () =>
    import("@/components/hero/HeroSculptureCanvas").then(
      (mod) => mod.HeroSculptureCanvas
    ),
  { ssr: false }
);

export function HeroStage() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [enableWebGL, setEnableWebGL] = useState(false);

  useEffect(() => {
    const checkCapabilities = () => {
      const wideEnough = window.matchMedia("(min-width: 768px)").matches;
      const finePointer = window.matchMedia("(pointer: fine)").matches;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      setEnableWebGL(wideEnough && finePointer && !reduced);
    };

    checkCapabilities();
    window.addEventListener("resize", checkCapabilities, { passive: true });
    return () => window.removeEventListener("resize", checkCapabilities);
  }, []);

  return (
    <section
      ref={heroRef}
      data-cursor="stage"
      id="hero-stage"
      className="relative min-h-[calc(100vh-4rem)] flex items-center border-b border-white/[0.08] overflow-hidden"
    >
      {/* Subtle cursor-parallax architectural grid layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 bg-lab-grid cursor-parallax-grid opacity-80"
      />

      {/* Desktop 3D WebGL Sculpture Stage */}
      {enableWebGL && (
        <div className="pointer-events-none absolute inset-0 z-[1]">
          <HeroSculptureCanvas containerRef={heroRef} />
        </div>
      )}

      {/* Atmospheric contrast gradient behind editorial copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-[#090909]/92 via-[#090909]/58 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 z-[2] bg-gradient-to-t from-[#090909] to-transparent"
      />

      {/* Hero Editorial Foreground */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <AvailabilityBadge />
              <p className="pt-2 font-mono text-[11px] uppercase tracking-[0.24em] text-[#60A5FA]">
                {siteConfig.brand.roleHeadline}
              </p>
            </div>

            <AnimatedHeadline
              as="h1"
              text="Engineering ideas."
              italicPart="Creating experiences."
              trigger="mount"
              staggerMs={60}
              splitCharactersOnItalic
              className="font-[family-name:var(--font-space-grotesk)] text-4xl font-medium tracking-[-0.035em] text-zinc-50 sm:text-6xl lg:text-[4.35rem] leading-[0.98]"
              italicClassName="font-[family-name:var(--font-instrument-serif)] italic font-normal text-zinc-300"
            />

            <p className="max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {siteConfig.brand.heroSubheadline}
            </p>

            {/* Primary Actions: Explore my work, Let's connect, GitHub */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/engineering"
                className="group inline-flex items-center justify-between gap-4 border border-[#3B82F6] bg-[#3B82F6] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all hover:bg-[#2563EB]"
              >
                <span>Explore my work</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact"
                className="group inline-flex items-center justify-between gap-4 border border-white/15 bg-[#101012]/90 backdrop-blur-xs px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-100 transition-colors hover:border-[#3B82F6]/60 hover:text-white"
              >
                <span>Let&apos;s connect</span>
                <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#60A5FA]" />
              </Link>

              {siteConfig.contact.github.value && (
                <a
                  href={siteConfig.contact.github.value}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 border border-white/12 bg-[#090909]/85 px-5 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:border-[#3B82F6]/50 hover:text-[#60A5FA]"
                >
                  <FolderGit2 className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              )}
            </div>

            {/* Identity Footnote */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
              <span>ISET Mahdia · IoT Master&apos;s</span>
              <span className="hidden sm:inline text-zinc-700">/</span>
              <span>Novation CITY 2023 Winner</span>
              <span className="hidden sm:inline text-zinc-700">/</span>
              <span>{siteConfig.contact.location.value}</span>
            </div>
          </div>

          {/* Mobile / Reduced-Motion Lightweight Touch Visual */}
          {!enableWebGL && (
            <div className="lg:col-span-5">
              <SignalFrameVisual />
            </div>
          )}

          {/* Desktop subtle spatial HUD caption */}
          {enableWebGL && (
            <div className="hidden lg:flex lg:col-span-5 flex-col items-end justify-end self-end pb-2 pointer-events-none">
              <div className="border border-white/[0.08] bg-[#090909]/70 backdrop-blur-xs px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400 space-y-1 text-right">
                <p className="text-[#60A5FA]">SYSTEMS × VISUAL TIMELINE</p>
                <p className="text-zinc-500">Move cursor to orbit light &amp; field</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Scroll Continuity Cue */}
      <a
        href="#two-worlds"
        aria-label="Scroll to selected engineering and creative disciplines"
        className="hidden sm:inline-flex items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 z-10 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500 hover:text-[#60A5FA] transition-colors"
      >
        <span>Scroll</span>
        <MoveDown className="h-3.5 w-3.5" />
      </a>
    </section>
  );
}
