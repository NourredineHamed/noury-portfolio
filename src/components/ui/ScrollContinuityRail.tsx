"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "hero-stage", code: "00", label: "Stage" },
  { id: "two-worlds", code: "01", label: "Worlds" },
  { id: "featured-work", code: "02", label: "Featured" },
  { id: "trajectory-bridge", code: "03", label: "Bridge" },
];

/**
 * Ultra-minimal desktop scroll continuity rail.
 * Shows current spatial depth without hijacking scroll.
 */
export function ScrollContinuityRail() {
  const [activeId, setActiveId] = useState("hero-stage");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? window.scrollY / docHeight : 0;
      setProgress(Math.max(0, Math.min(1, ratio)));

      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= window.innerHeight * 0.45) {
            setActiveId(SECTIONS[i].id);
            break;
          }
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <aside
      aria-label="Page section continuity"
      className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-4"
    >
      <div className="relative h-24 w-px bg-white/10 mr-1.5">
        <span
          className="absolute top-0 left-0 w-px bg-[#3B82F6] transition-[height] duration-150"
          style={{ height: `${Math.round(progress * 100)}%` }}
        />
      </div>

      <nav className="flex flex-col items-end gap-2">
        {SECTIONS.map((sec) => {
          const active = activeId === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className={`inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                active ? "text-[#60A5FA]" : "text-zinc-600 hover:text-zinc-300"
              }`}
            >
              <span>{sec.label}</span>
              <span
                className={`h-1.5 w-1.5 transition-colors ${
                  active ? "bg-[#3B82F6]" : "bg-zinc-700"
                }`}
              />
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
