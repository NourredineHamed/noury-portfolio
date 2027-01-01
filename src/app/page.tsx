import Link from "next/link";
import { ArrowUpRight, Award, Download, Layers, Terminal } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { HeroStage } from "@/components/hero/HeroStage";
import { TwoWorldsSection } from "@/components/home/TwoWorldsSection";
import { FeaturedWorkShowcase } from "@/components/home/FeaturedWorkShowcase";
import { ScrollContinuityRail } from "@/components/ui/ScrollContinuityRail";
import { AnimatedHeadline } from "@/components/ui/AnimatedHeadline";
import { siteConfig } from "@/data/site";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <ScrollContinuityRail />

      <HeroStage />

      <TwoWorldsSection />

      <FeaturedWorkShowcase />

      {/* Identity & Credentials Bridge */}
      <section
        id="trajectory-bridge"
        className="border-t border-white/[0.08] bg-[#0C0C0E]"
      >
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal>
            <div className="grid gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-8 space-y-4">
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                  <Terminal className="h-3.5 w-3.5 text-[#60A5FA]" />
                  <span>Credibility &amp; Trajectory</span>
                </div>

                <AnimatedHeadline
                  as="h2"
                  text="Software engineering depth, IoT & Azure systems, and visual craft."
                  trigger="view"
                  staggerMs={35}
                  className="font-[family-name:var(--font-space-grotesk)] text-2xl font-medium tracking-tight text-zinc-100 sm:text-3xl"
                />

                <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {siteConfig.brand.coreMessage}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-[11px] text-zinc-400">
                  <span className="inline-flex items-center gap-2 border border-white/[0.09] bg-[#090909] px-3 py-1.5">
                    <Award className="h-3.5 w-3.5 text-[#60A5FA]" />
                    <span>Winner · Novation CITY 2023 (Sdrive)</span>
                  </span>
                  <span className="border border-white/[0.09] bg-[#090909] px-3 py-1.5">
                    Scrum Fundamentals Certified
                  </span>
                </div>
              </div>

              <div className="md:col-span-4 flex flex-col gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center justify-between border border-white/15 bg-[#090909] px-5 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-zinc-200 transition-colors hover:border-[#3B82F6]/60 hover:text-[#60A5FA]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Layers className="h-3.5 w-3.5" />
                    About &amp; Experience
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                {siteConfig.cv.filePath && (
                  <a
                    href={siteConfig.cv.filePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    download="Nourredine_Hamed_CV.pdf"
                    className="inline-flex items-center justify-between border border-[#3B82F6]/50 bg-[#3B82F6]/10 px-5 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-zinc-100 transition-colors hover:bg-[#3B82F6] hover:text-white"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Download className="h-3.5 w-3.5" />
                      Download CV (PDF)
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
