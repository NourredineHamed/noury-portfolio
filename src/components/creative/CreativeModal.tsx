"use client";

import { useEffect } from "react";
import { X, Film } from "lucide-react";
import type { CreativeVideoEntry } from "@/data/creativeVideos";
import { BeforeAfterSlider } from "@/components/creative/BeforeAfterSlider";

interface CreativeModalProps {
  entry: CreativeVideoEntry | null;
  onClose: () => void;
}

function isEmbedUrl(url: string): boolean {
  return (
    url.includes("youtube.com/embed") ||
    url.includes("player.vimeo.com")
  );
}

export function CreativeModal({ entry, onClose }: CreativeModalProps) {
  useEffect(() => {
    if (!entry) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [entry, onClose]);

  if (!entry) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={entry.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090909]/92 p-4 sm:p-8 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl border border-white/15 bg-[#101012] p-5 sm:p-8 space-y-6 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#60A5FA]">
              <span>{entry.code}</span>
              <span>·</span>
              <span>{entry.format}</span>
              <span>·</span>
              <span>{entry.category}</span>
              <span>·</span>
              <span>{entry.duration}</span>
            </div>
            <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-medium text-zinc-100">
              {entry.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close media viewer"
            className="flex h-9 w-9 items-center justify-center border border-white/15 bg-[#090909] text-zinc-300 hover:border-[#3B82F6]/60 hover:text-[#60A5FA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {entry.videoSrc && (
          <div
            className={`mx-auto w-full border border-white/10 bg-black overflow-hidden ${
              entry.format === "9:16" ? "max-w-sm aspect-[9/16]" : "aspect-video"
            }`}
          >
            {isEmbedUrl(entry.videoSrc) ? (
              <iframe
                src={entry.videoSrc}
                title={entry.title}
                className="h-full w-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                src={entry.videoSrc}
                poster={entry.thumbnailSrc ?? undefined}
                controls
                playsInline
                className="h-full w-full object-contain"
              />
            )}
          </div>
        )}

        {entry.comparison && (
          <BeforeAfterSlider
            beforeImage={entry.comparison.beforeImage}
            afterImage={entry.comparison.afterImage}
            beforeLabel={entry.comparison.beforeLabel}
            afterLabel={entry.comparison.afterLabel}
          />
        )}

        {!entry.videoSrc && !entry.comparison && (
          <div className="flex aspect-video w-full flex-col items-center justify-center border border-dashed border-white/15 bg-[#090909] p-8 text-center">
            <Film className="h-6 w-6 text-[#60A5FA] mb-3" />
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
              Coming soon — add media path in src/data/creativeVideos.ts
            </p>
          </div>
        )}

        <div className="grid gap-6 border-t border-white/[0.08] pt-5 md:grid-cols-12">
          <div className="md:col-span-7 space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              Direction &amp; Summary — {entry.role}
            </p>
            <p className="text-sm leading-relaxed text-zinc-300">
              {entry.summary}
            </p>
          </div>

          <div className="md:col-span-5 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              Tools
            </p>
            <div className="flex flex-wrap gap-1.5">
              {entry.tools.map((tool) => (
                <span
                  key={tool}
                  className="border border-white/10 bg-[#090909] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                >
                  {tool}
                </span>
              ))}
            </div>

            {entry.breakdownNotes && entry.breakdownNotes.length > 0 && (
              <div className="pt-2 space-y-1.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#60A5FA]">
                  Editing Breakdown
                </p>
                <ul className="space-y-1 text-xs text-zinc-400">
                  {entry.breakdownNotes.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 bg-[#3B82F6]" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
