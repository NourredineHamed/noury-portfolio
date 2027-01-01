"use client";

import { useMemo, useState } from "react";
import { Clapperboard, Film, Play, SlidersHorizontal, Volume2 } from "lucide-react";
import {
  CREATIVE_CATEGORIES,
  creativeDisciplineSlots,
  creativeVideos,
  type CreativeCategory,
  type CreativeVideoEntry,
} from "@/data/creativeVideos";
import { CreativeModal } from "@/components/creative/CreativeModal";
import { InteractiveTiltCard } from "@/components/ui/InteractiveTiltCard";

type CreativeFilter = "All" | CreativeCategory;

export function CreativeStudioClient() {
  const [activeFilter, setActiveFilter] = useState<CreativeFilter>("All");
  const [selectedEntry, setSelectedEntry] = useState<CreativeVideoEntry | null>(
    null
  );

  const filterTabs: CreativeFilter[] = ["All", ...CREATIVE_CATEGORIES];
  const hasPublishedVideos = creativeVideos.length > 0;

  const visibleVideos = useMemo(() => {
    if (activeFilter === "All") return creativeVideos;
    return creativeVideos.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const visibleSlots = useMemo(() => {
    if (activeFilter === "All") return creativeDisciplineSlots;
    return creativeDisciplineSlots.filter(
      (slot) => slot.category === activeFilter
    );
  }, [activeFilter]);

  const showreelSlot = creativeDisciplineSlots[0];

  return (
    <div className="space-y-14">
      {/* Category Filter Bar */}
      <div className="flex flex-col gap-4 border-y border-white/[0.08] py-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter creative studio disciplines"
        >
          {filterTabs.map((tab) => {
            const active = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(tab)}
                className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.13em] transition-colors border ${
                  active
                    ? "border-[#3B82F6]/80 bg-[#3B82F6]/15 text-[#60A5FA]"
                    : "border-white/[0.09] bg-[#101012] text-zinc-400 hover:border-white/25 hover:text-zinc-200"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 shrink-0">
          {hasPublishedVideos
            ? `${visibleVideos.length} / ${creativeVideos.length} Projects`
            : "Showreel & Gallery · Coming soon"}
        </p>
      </div>

      {/* Published Video Gallery (Auto-renders when entries are added) */}
      {hasPublishedVideos ? (
        visibleVideos.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-start">
            {visibleVideos.map((entry) => (
              <InteractiveTiltCard key={entry.id} accent="blue" maxTilt={4}>
                <button
                  type="button"
                  onClick={() => setSelectedEntry(entry)}
                  className="group text-left border border-white/[0.09] bg-[#101012] transition-colors hover:border-[#3B82F6]/60 w-full"
                >
                  <div
                    className={`relative w-full overflow-hidden border-b border-white/[0.08] bg-[#090909] ${
                      entry.format === "9:16"
                        ? "aspect-[9/16] max-h-[460px]"
                        : "aspect-video"
                    }`}
                  >
                    {entry.thumbnailSrc ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={entry.thumbnailSrc}
                        alt={entry.title}
                        className="h-full w-full object-cover card-media-parallax transition-transform duration-500 group-hover:scale-[1.05]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-lab-grid-fine card-media-parallax">
                        <Film className="h-7 w-7 text-[#60A5FA]/70" />
                      </div>
                    )}

                    <div className="absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="flex h-12 w-12 items-center justify-center border border-[#3B82F6]/80 bg-[#090909]/90 text-[#60A5FA]">
                        <Play className="h-4 w-4 ml-0.5" />
                      </span>
                    </div>

                    <div className="absolute top-3 left-3 border border-white/15 bg-[#090909]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-200">
                      {entry.format}
                    </div>
                    <div className="absolute bottom-3 right-3 border border-white/15 bg-[#090909]/85 px-2 py-0.5 font-mono text-[10px] text-zinc-300">
                      {entry.duration}
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                      <span className="text-[#60A5FA]">{entry.code}</span>
                      <span>{entry.category}</span>
                    </div>
                    <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-medium text-zinc-100 group-hover:text-white">
                      {entry.title}
                    </h2>
                    <p className="text-xs leading-relaxed text-zinc-400">
                      {entry.summary}
                    </p>
                  </div>
                </button>
              </InteractiveTiltCard>
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-white/15 bg-[#101012] p-12 text-center space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#60A5FA]">
              Coming soon
            </p>
            <p className="text-sm text-zinc-400">
              No projects currently filed under {activeFilter}.
            </p>
          </div>
        )
      ) : (
        /* Editorial Showreel & Discipline Gallery (Coming Soon — Zero Fabricated Work) */
        <div className="space-y-12">
          {/* Future Showreel Centerpiece */}
          {(activeFilter === "All" || activeFilter === "Showreel") && (
            <div className="relative border border-white/[0.12] bg-[#0B0B0D] overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-7 relative min-h-[260px] sm:aspect-video bg-[#08080A] bg-lab-grid-fine border-b lg:border-b-0 lg:border-r border-white/[0.08] flex flex-col justify-between p-5 sm:p-8">
                  <span className="pointer-events-none absolute top-4 left-4 h-3 w-3 border-t border-l border-white/30" />
                  <span className="pointer-events-none absolute top-4 right-4 h-3 w-3 border-t border-r border-white/30" />
                  <span className="pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b border-l border-white/30" />
                  <span className="pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b border-r border-white/30" />

                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    <span className="text-[#60A5FA]">{showreelSlot.code}</span>
                    <span>{showreelSlot.aspectNote}</span>
                  </div>

                  <div className="flex flex-col items-center justify-center text-center gap-3 py-6">
                    <span className="flex h-14 w-14 items-center justify-center border border-white/15 bg-[#101012] text-[#60A5FA]">
                      <Clapperboard className="h-5 w-5" />
                    </span>
                    <span className="border border-[#3B82F6]/45 bg-[#3B82F6]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#60A5FA]">
                      {showreelSlot.statusLabel}
                    </span>
                    <p className="font-[family-name:var(--font-space-grotesk)] text-xl sm:text-2xl text-zinc-100">
                      {showreelSlot.title}
                    </p>
                  </div>

                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">
                    <span>00:00:00:00</span>
                    <span>REC.709 // 24P</span>
                  </div>
                </div>

                <div className="min-w-0 lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#60A5FA]">
                      Creative Direction · Video Editing
                    </span>
                    <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-medium tracking-tight text-zinc-100">
                      Cinema-grade craft, structured honestly.
                    </h2>
                    <p className="text-sm leading-relaxed text-zinc-400">
                      With hands-on experience in video editing (CapCut, Adobe
                      Premiere Pro) and photography / color correction (Adobe
                      Lightroom), I am curating my first public showreel and
                      sample cuts. No fabricated client projects or placeholder
                      metrics are displayed — every frame added here will be
                      real work.
                    </p>
                  </div>

                  <div className="border-t border-white/[0.08] pt-5 font-mono text-[11px] text-zinc-500">
                    Add real cuts, YouTube/Vimeo embeds, or before/after frames
                    in{" "}
                    <code className="text-[#60A5FA]">
                      src/data/creativeVideos.ts
                    </code>
                    .
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Discipline Gallery Grid */}
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
                Video Editing Disciplines ({visibleSlots.length})
              </p>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
                Data-driven gallery ready
              </span>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-start">
              {visibleSlots.map((slot) => (
                <InteractiveTiltCard key={slot.code} accent="blue" maxTilt={3.5}>
                  <div className="group border border-dashed border-white/[0.14] bg-[#101012]/80 transition-colors hover:border-[#3B82F6]/50">
                    <div
                      className={`relative flex w-full flex-col justify-between border-b border-dashed border-white/[0.1] bg-[#090909] bg-lab-grid-fine p-5 ${
                        slot.format === "9:16"
                          ? "min-h-[240px] sm:aspect-[9/12] sm:max-h-[340px]"
                          : "min-h-[190px] sm:aspect-video"
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                        <span className="text-[#60A5FA]">{slot.code}</span>
                        <span className="border border-white/10 bg-[#101012] px-2 py-0.5 text-zinc-300">
                          {slot.statusLabel}
                        </span>
                      </div>

                      <div className="flex flex-col items-center justify-center text-center gap-2 py-4 card-media-parallax">
                        {slot.category === "Before & After" ? (
                          <SlidersHorizontal className="h-5 w-5 text-zinc-500 group-hover:text-[#60A5FA] transition-colors" />
                        ) : slot.category === "Sound Design" ? (
                          <Volume2 className="h-5 w-5 text-zinc-500 group-hover:text-[#60A5FA] transition-colors" />
                        ) : (
                          <Film className="h-5 w-5 text-zinc-500 group-hover:text-[#60A5FA] transition-colors" />
                        )}
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                          {slot.aspectNote}
                        </span>
                      </div>

                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-600">
                        {slot.format} CONTAINER READY
                      </span>
                    </div>

                    <div className="p-6 space-y-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#60A5FA]">
                        {slot.category}
                      </span>
                      <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-medium text-zinc-100">
                        {slot.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-zinc-400">
                        {slot.description}
                      </p>
                    </div>
                  </div>
                </InteractiveTiltCard>
              ))}
            </div>
          </div>
        </div>
      )}

      <CreativeModal
        entry={selectedEntry}
        onClose={() => setSelectedEntry(null)}
      />
    </div>
  );
}
