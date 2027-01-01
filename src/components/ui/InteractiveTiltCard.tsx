"use client";

import { useEffect, useRef } from "react";

interface InteractiveTiltCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: "teal" | "blue";
  maxTilt?: number;
}

/**
 * 3D perspective tilt card with cursor-following surface lighting and layered depth.
 * Automatically disables tilt on touch devices and prefers-reduced-motion.
 */
export function InteractiveTiltCard({
  children,
  className = "",
  accent = "teal",
  maxTilt = 4.5,
}: InteractiveTiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({
    active: false,
    targetRx: 0,
    targetRy: 0,
    currentRx: 0,
    currentRy: 0,
    gx: 50,
    gy: 50,
    rafId: 0,
  });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!fine || reduced) return;

    const state = stateRef.current;

    const animate = () => {
      state.currentRx += (state.targetRx - state.currentRx) * 0.14;
      state.currentRy += (state.targetRy - state.currentRy) * 0.14;

      if (cardRef.current) {
        const lift = state.active ? -2 : 0;
        cardRef.current.style.transform = `perspective(1100px) rotateX(${state.currentRx.toFixed(
          3
        )}deg) rotateY(${state.currentRy.toFixed(3)}deg) translate3d(0, ${lift}px, 0)`;

        // Expose normalized local offset for inner image/visual parallax
        cardRef.current.style.setProperty(
          "--card-px",
          (state.currentRy / Math.max(maxTilt, 1)).toFixed(3)
        );
        cardRef.current.style.setProperty(
          "--card-py",
          (-state.currentRx / Math.max(maxTilt, 1)).toFixed(3)
        );
      }

      if (
        state.active ||
        Math.abs(state.currentRx) > 0.01 ||
        Math.abs(state.currentRy) > 0.01
      ) {
        state.rafId = requestAnimationFrame(animate);
      } else {
        state.rafId = 0;
        if (cardRef.current) {
          cardRef.current.style.transform = "";
        }
      }
    };

    const ensureLoop = () => {
      if (!state.rafId) {
        state.rafId = requestAnimationFrame(animate);
      }
    };

    const node = cardRef.current;
    if (!node) return;

    const onMove = (e: MouseEvent) => {
      const rect = node.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = x / Math.max(rect.width, 1) - 0.5;
      const py = y / Math.max(rect.height, 1) - 0.5;

      state.active = true;
      state.targetRy = px * maxTilt * 2;
      state.targetRx = -py * maxTilt * 2;

      if (glowRef.current) {
        const rgb = accent === "teal" ? "59, 130, 246" : "96, 165, 250";
        glowRef.current.style.opacity = "1";
        glowRef.current.style.background = `radial-gradient(460px circle at ${x}px ${y}px, rgba(${rgb}, 0.085), transparent 65%)`;
      }

      ensureLoop();
    };

    const onLeave = () => {
      state.active = false;
      state.targetRx = 0;
      state.targetRy = 0;
      if (glowRef.current) {
        glowRef.current.style.opacity = "0";
      }
      ensureLoop();
    };

    node.addEventListener("mousemove", onMove, { passive: true });
    node.addEventListener("mouseleave", onLeave);

    return () => {
      node.removeEventListener("mousemove", onMove);
      node.removeEventListener("mouseleave", onLeave);
      if (state.rafId) cancelAnimationFrame(state.rafId);
    };
  }, [accent, maxTilt]);

  return (
    <div
      ref={cardRef}
      data-cursor="card"
      className={`relative min-w-0 will-change-transform transition-shadow duration-300 hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.95)] ${className}`}
    >
      {/* Dynamic cursor lighting sheen */}
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
      />
      {children}
    </div>
  );
}
