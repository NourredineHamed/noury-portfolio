"use client";

import { useState } from "react";

type LensMode = "convergence" | "engineering" | "cinema";

/**
 * Refined architectural visual element combining digital systems engineering
 * (telemetry wave, node grid, coordinate matrix) with cinematic framing
 * (aspect ratio crop guides, timeline ruler, SMPTE-style markers).
 */
export function SignalFrameVisual() {
  const [mode, setMode] = useState<LensMode>("convergence");
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setOffset({ x: nx * 10, y: ny * 10 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const showEngineering = mode === "convergence" || mode === "engineering";
  const showCinema = mode === "convergence" || mode === "cinema";

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full border border-white/[0.1] bg-[#0C0C0E] p-4 sm:p-5 select-none overflow-hidden"
      aria-label="Interactive visual study combining engineering signal telemetry and cinematic frame guides"
    >
      {/* Top calibration bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 bg-[#3B82F6]" />
          <span className="text-zinc-300">CALIBRATION // NOURY</span>
        </div>

        <div className="flex items-center gap-1" role="tablist" aria-label="Visual lens mode">
          {(
            [
              { id: "convergence", label: "Dual" },
              { id: "engineering", label: "Systems" },
              { id: "cinema", label: "Frame" },
            ] as const
          ).map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(tab.id)}
                className={`px-2 py-1 text-[10px] tracking-[0.16em] transition-colors ${
                  active
                    ? "bg-white/[0.08] text-[#60A5FA] border border-white/15"
                    : "text-zinc-500 hover:text-zinc-300 border border-transparent"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Viewport Canvas */}
      <div className="relative mt-4 aspect-[16/11] w-full border border-white/[0.07] bg-[#090909] bg-lab-grid-fine overflow-hidden">
        {/* Corner crop marks */}
        <span className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-white/30" />
        <span className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-white/30" />
        <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-white/30" />
        <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-white/30" />

        {/* Subtle vertical scan line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-transparent via-[#14F1D9]/[0.04] to-transparent animate-scan-sweep"
        />

        {/* Cinema Aspect Guide Overlay (2.39:1 & 9:16 inner safe frame) */}
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
            showCinema ? "opacity-100" : "opacity-15"
          }`}
        >
          {/* 2.39:1 Letterbox guide lines */}
          <div className="absolute inset-x-6 top-[16%] h-px border-t border-dashed border-white/15" />
          <div className="absolute inset-x-6 bottom-[16%] h-px border-t border-dashed border-white/15" />
          {/* 9:16 Vertical center slice guide */}
          <div className="absolute inset-y-4 left-1/2 w-[31%] -translate-x-1/2 border border-white/[0.09]" />
          <span className="absolute top-[17.5%] right-7 font-mono text-[9px] tracking-[0.18em] text-zinc-500">
            2.39:1 // 9:16
          </span>
        </div>

        {/* Precision Engineering & Cinema SVG */}
        <svg
          viewBox="0 0 400 275"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* Subtle coordinate axes */}
          <line
            x1="200"
            y1="12"
            x2="200"
            y2="263"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
          <line
            x1="16"
            y1="137.5"
            x2="384"
            y2="137.5"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />

          {/* Engineering Signal Waveform & IoT Topology */}
          <g
            className="transition-opacity duration-500"
            style={{ opacity: showEngineering ? 1 : 0.12 }}
          >
            <path
              d="M 24 137.5 C 58 137.5, 68 88, 102 88 C 136 88, 148 184, 182 184 C 216 184, 224 102, 260 102 C 296 102, 312 162, 344 137.5 L 376 137.5"
              fill="none"
              stroke="#3B82F6"
              strokeOpacity="0.75"
              strokeWidth="1.25"
            />
            <path
              d="M 24 137.5 C 64 137.5, 86 164, 122 164 C 158 164, 178 106, 214 106 C 250 106, 274 156, 312 146 L 376 137.5"
              fill="none"
              stroke="#93C5FD"
              strokeOpacity="0.4"
              strokeWidth="1"
              strokeDasharray="3 4"
            />

            {/* Topology nodes */}
            {[
              { x: 102, y: 88 },
              { x: 182, y: 184 },
              { x: 260, y: 102 },
              { x: 344, y: 137.5 },
            ].map((node, i) => (
              <g key={i}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="3.2"
                  fill="#090909"
                  stroke="#60A5FA"
                  strokeWidth="1.25"
                />
                <circle cx={node.x} cy={node.y} r="1" fill="#60A5FA" />
              </g>
            ))}
          </g>

          {/* Parallax Optical Reticle */}
          <g
            style={{
              transform: `translate(${offset.x}px, ${offset.y}px)`,
              transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <circle
              cx="200"
              cy="137.5"
              r="52"
              fill="none"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="0.9"
            />
            <circle
              cx="200"
              cy="137.5"
              r="22"
              fill="none"
              stroke="#3B82F6"
              strokeOpacity="0.5"
              strokeWidth="0.9"
              strokeDasharray="2 3"
            />
            <line
              x1="191"
              y1="137.5"
              x2="209"
              y2="137.5"
              stroke="#F4F4F5"
              strokeOpacity="0.7"
              strokeWidth="0.9"
            />
            <line
              x1="200"
              y1="128.5"
              x2="200"
              y2="146.5"
              stroke="#F4F4F5"
              strokeOpacity="0.7"
              strokeWidth="0.9"
            />
          </g>
        </svg>

        {/* Bottom HUD metadata strip */}
        <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-500">
          <span>SYS.ARCH // IOT.LINK</span>
          <span className="text-zinc-400">24 FPS · TIMELINE READY</span>
        </div>
      </div>

      {/* Bottom Timeline Ruler */}
      <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-zinc-500">
        <div className="flex items-center gap-1.5">
          {Array.from({ length: 14 }).map((_, idx) => (
            <span
              key={idx}
              className={`block w-px ${
                idx % 4 === 0 ? "h-2.5 bg-zinc-400/70" : "h-1.5 bg-zinc-700"
              }`}
            />
          ))}
          <span className="ml-2 tracking-[0.14em] uppercase text-zinc-400">
            00:00:00:00
          </span>
        </div>
        <span className="tracking-[0.16em] uppercase text-zinc-500">
          {mode === "convergence"
            ? "LAB × STUDIO"
            : mode === "engineering"
            ? "SIGNAL LAYER"
            : "OPTICAL FRAME"}
        </span>
      </div>
    </div>
  );
}
