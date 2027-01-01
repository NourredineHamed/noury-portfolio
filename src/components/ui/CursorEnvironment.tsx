"use client";

import { useEffect, useRef } from "react";

export function CursorEnvironment() {
  const reticleRef = useRef<HTMLDivElement | null>(null);
  const lightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reduced) return;

    const root = document.documentElement;
    let rafId = 0;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.4;
    let currentX = targetX;
    let currentY = targetY;
    let hasMoved = false;
    let cursorMode: "default" | "interactive" | "card" | "stage" = "default";

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!hasMoved) {
        hasMoved = true;
        currentX = targetX;
        currentY = targetY;
        if (reticleRef.current) reticleRef.current.style.opacity = "1";
        if (lightRef.current) lightRef.current.style.opacity = "1";
      }

      const el = e.target as HTMLElement | null;
      if (el?.closest("a, button, [role='button'], input, select")) {
        cursorMode = "interactive";
      } else if (el?.closest("[data-cursor='card']")) {
        cursorMode = "card";
      } else if (el?.closest("[data-cursor='stage']")) {
        cursorMode = "stage";
      } else {
        cursorMode = "default";
      }
    };

    const onLeave = () => {
      if (reticleRef.current) reticleRef.current.style.opacity = "0";
      if (lightRef.current) lightRef.current.style.opacity = "0";
      hasMoved = false;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;

      const nx = currentX / Math.max(window.innerWidth, 1) - 0.5;
      const ny = currentY / Math.max(window.innerHeight, 1) - 0.5;

      root.style.setProperty("--cursor-nx", nx.toFixed(4));
      root.style.setProperty("--cursor-ny", ny.toFixed(4));

      if (reticleRef.current) {
        const scale =
          cursorMode === "interactive"
            ? 1.45
            : cursorMode === "card"
            ? 1.2
            : cursorMode === "stage"
            ? 1.1
            : 1;
        reticleRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) scale(${scale})`;
        reticleRef.current.style.borderColor =
          cursorMode === "interactive"
            ? "rgba(96, 165, 250, 0.72)"
            : cursorMode === "card"
            ? "rgba(59, 130, 246, 0.45)"
            : "rgba(255, 255, 255, 0.2)";
      }

      if (lightRef.current) {
        lightRef.current.style.background = `radial-gradient(640px circle at ${currentX}px ${currentY}px, rgba(59, 130, 246, 0.055), rgba(96, 165, 250, 0.02) 40%, transparent 72%)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
      root.style.removeProperty("--cursor-nx");
      root.style.removeProperty("--cursor-ny");
    };
  }, []);

  return (
    <>
      <div
        ref={lightRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none fixed inset-0 z-[5] transition-opacity duration-500 hidden lg:block"
      />
      <div
        ref={reticleRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none fixed top-0 left-0 z-[70] -ml-2.5 -mt-2.5 h-5 w-5 rounded-full border border-white/20 transition-[border-color,opacity] duration-200 will-change-transform hidden lg:block"
      >
        <span className="absolute left-1/2 top-1/2 h-0.5 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#60A5FA]/90" />
      </div>
    </>
  );
}
