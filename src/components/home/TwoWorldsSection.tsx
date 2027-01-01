"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, Cpu, Film } from "lucide-react";
import { engineeringProjects } from "@/data/engineeringProjects";
import { creativeVideos } from "@/data/creativeVideos";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { InteractiveTiltCard } from "@/components/ui/InteractiveTiltCard";

const ENGINEERING_DOMAINS = [
  "Full-Stack & Enterprise",
  "IoT & Embedded Systems",
  "Cloud & Distributed Systems",
  "Cybersecurity & Integrity",
  "Data Analytics & ML",
];

const CREATIVE_DOMAINS = [
  "Showreel",
  "Short-Form Editing",
  "Podcast & Talking-Head",
  "Storytelling & Pacing",
  "Color Grading & Sound",
];

export function TwoWorldsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const labLayerRef = useRef<HTMLDivElement | null>(null);
  const studioLayerRef = useRef<HTMLDivElement | null>(null);

  const featuredEngineering = engineeringProjects
    .filter((p) => p.featured)
    .slice(0, 3);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!wide || reduced) return;

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const vh = Math.max(window.innerHeight, 1);
      const progress = Math.max(
        -1,
        Math.min(1, (vh * 0.5 - (rect.top + rect.height * 0.5)) / vh)
      );

      if (labLayerRef.current) {
        labLayerRef.current.style.transform = `translate3d(0, ${(
          progress * -12
        ).toFixed(2)}px, 0)`;
      }
      if (studioLayerRef.current) {
        studioLayerRef.current.style.transform = `translate3d(0, ${(
          progress * 12
        ).toFixed(2)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="two-worlds"
      className="relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <Reveal>
        <SectionHeader
          code="01"
          eyebrow="Coherent Dual Practice"
          title="TWO DISCIPLINES,"
          italicWord="ONE IDENTITY."
          description="I build digital experiences and connected systems, and I create visual stories that make ideas memorable."
        />
      </Reveal>

      {/* Environment Transition Marker */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border border-white/[0.07] bg-[#0C0C0E] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
        <span className="text-[#60A5FA]">01 // ENGINEERING SYSTEMS</span>
        <span className="hidden sm:inline text-zinc-600">
          ⇄ ONE PERSONAL BRAND
        </span>
        <span className="text-zinc-300">02 // CREATIVE STUDIO</span>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* A. ENGINEERING */}
        <div ref={labLayerRef} className="min-w-0 will-change-transform">
          <Reveal delayMs={60} className="h-full min-w-0">
            <InteractiveTiltCard accent="teal" maxTilt={3.5} className="h-full">
              <article className="group relative flex h-full min-w-0 flex-col justify-between border border-white/[0.09] bg-[#101012] p-6 sm:p-10 transition-colors hover:border-[#3B82F6]/50 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-lab-grid-fine opacity-45 transition-opacity duration-500 group-hover:opacity-75"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between border-b border-white/[0.07] pb-5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center border border-white/12 bg-[#090909] text-[#60A5FA]">
                        <Cpu className="h-4 w-4" />
                      </span>
                      <div>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                          Software · IoT · Cloud · ML
                        </span>
                        <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-medium tracking-tight text-zinc-100">
                          ENGINEERING
                        </h3>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#60A5FA]">
                      13 REPOS
                    </span>
                  </div>

                  <p className="mt-6 text-base leading-relaxed text-zinc-300">
                    From ESP32 firmware and MQTT brokers to ASP.NET Core,
                    Spring Boot, Azure cloud services, and statistical ML
                    pipelines in R.
                  </p>

                  <div className="mt-7">
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Core Categories
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {ENGINEERING_DOMAINS.map((item) => (
                        <li
                          key={item}
                          className="border border-white/[0.09] bg-[#090909]/90 px-3 py-1.5 font-mono text-[11px] text-zinc-300"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Featured Repositories */}
                  <div className="mt-8 border-t border-white/[0.07] pt-6">
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Featured Case Studies
                    </p>
                    <div className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
                      {featuredEngineering.map((proj) => (
                        <Link
                          key={proj.slug}
                          href={`/engineering/${proj.slug}`}
                          className="flex flex-col gap-1 py-3 text-sm text-zinc-300 transition-colors hover:text-[#60A5FA] sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="font-mono text-[10px] text-zinc-500 shrink-0">
                              {proj.indexCode}
                            </span>
                            <span className="font-medium truncate">
                              {proj.title}
                            </span>
                          </div>
                          <span className="font-mono text-[11px] text-zinc-500 sm:shrink-0">
                            {proj.mainStack.slice(0, 2).join(" · ")}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="relative z-10 mt-8 pt-4">
                  <Link
                    href="/engineering"
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#60A5FA] transition-colors hover:text-white"
                  >
                    <span>Explore All 13 Repositories</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </InteractiveTiltCard>
          </Reveal>
        </div>

        {/* B. CREATIVE STUDIO */}
        <div
          ref={studioLayerRef}
          className="min-w-0 will-change-transform"
        >
          <Reveal delayMs={140} className="h-full min-w-0">
            <InteractiveTiltCard accent="blue" maxTilt={3.5} className="h-full">
              <article className="group relative flex h-full min-w-0 flex-col justify-between border border-white/[0.09] bg-[#0D0D10] p-6 sm:p-10 transition-colors hover:border-[#3B82F6]/45 overflow-hidden">
                {/* Cinema crop guides */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-[14%] h-px border-t border-dashed border-white/[0.06]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 bottom-[14%] h-px border-t border-dashed border-white/[0.06]"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between border-b border-white/[0.07] pb-5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center border border-white/12 bg-[#090909] text-[#60A5FA]">
                        <Film className="h-4 w-4" />
                      </span>
                      <div>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                          Editing · Rhythm · Color · Sound
                        </span>
                        <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-medium tracking-tight text-zinc-100">
                          CREATIVE STUDIO
                        </h3>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                      {creativeVideos.length === 0
                        ? "COMING SOON"
                        : `${creativeVideos.length} CUTS`}
                    </span>
                  </div>

                  <p className="mt-6 text-base leading-relaxed text-zinc-300">
                    Translating ideas into visual narratives through pacing,
                    short-form cuts, podcast &amp; talking-head edits, color
                    grading, and intentional sound design.
                  </p>

                  <div className="mt-7">
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Production Focus
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {CREATIVE_DOMAINS.map((item) => (
                        <li
                          key={item}
                          className="border border-white/[0.09] bg-[#090909]/90 px-3 py-1.5 font-mono text-[11px] text-zinc-300"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Honest Coming-Soon Editorial Slate */}
                  <div className="mt-8 border border-dashed border-white/15 bg-[#090909]/90 p-6 card-media-parallax">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                        <span>SHOWREEL &amp; GALLERY</span>
                        <span className="text-[#60A5FA]">COMING SOON</span>
                      </div>
                      <p className="font-[family-name:var(--font-space-grotesk)] text-lg tracking-tight text-zinc-100">
                        Curating the first official video cuts.
                      </p>
                      <p className="text-xs leading-relaxed text-zinc-400">
                        Structured for future showreels, short-form edits,
                        podcast cuts, color grading, sound design, and
                        before-and-after comparisons — without fabricated work.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 mt-8 pt-4">
                  <Link
                    href="/creative"
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#60A5FA] transition-colors hover:text-white"
                  >
                    <span>Explore Creative Studio</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </InteractiveTiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
