import type { Metadata } from "next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CreativeStudioClient } from "@/components/creative/CreativeStudioClient";

export const metadata: Metadata = {
  title: "Creative Studio",
  description:
    "Video editing and visual storytelling environment by NOURY — structured for showreels, short-form edits, podcast & talking-head cuts, storytelling & pacing, color grading, sound design, and before/after comparisons.",
};

export default function CreativeStudioPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-24 space-y-12">
      <SectionHeader
        code="02"
        eyebrow="Video Editing & Visual Direction"
        title="CREATIVE"
        italicWord="STUDIO."
        description="A cinematic editorial space dedicated to pacing, narrative rhythm, color grading, and sound design — structured so real video productions drop in effortlessly as they are completed."
        rightSlot={
          <div className="border border-white/[0.08] bg-[#101012] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
            Tools:{" "}
            <span className="text-[#60A5FA]">Premiere Pro · CapCut · Lightroom</span>
          </div>
        }
      />

      <CreativeStudioClient />
    </div>
  );
}
