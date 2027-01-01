"use client";

import { useState } from "react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Before / Raw",
  afterLabel = "After / Graded",
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="space-y-3">
      <div className="relative aspect-video w-full overflow-hidden border border-white/15 bg-[#090909] select-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={afterImage}
          alt={afterLabel}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={beforeImage}
            alt={beforeLabel}
            className="h-full w-full object-cover"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-px bg-[#3B82F6]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center border border-[#3B82F6] bg-[#090909] font-mono text-[9px] text-[#60A5FA]">
            ↔
          </div>
        </div>

        <span className="pointer-events-none absolute top-3 left-3 border border-white/15 bg-[#090909]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-300">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-3 right-3 border border-[#3B82F6]/50 bg-[#090909]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#60A5FA]">
          {afterLabel}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
          Split
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Before and after comparison slider"
          className="w-full accent-[#3B82F6] cursor-ew-resize"
        />
        <span className="font-mono text-[10px] text-zinc-400 w-9 text-right">
          {position}%
        </span>
      </div>
    </div>
  );
}
