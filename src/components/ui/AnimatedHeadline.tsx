"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedHeadlineProps {
  text: string;
  italicPart?: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  italicClassName?: string;
  trigger?: "mount" | "view";
  staggerMs?: number;
  splitCharactersOnItalic?: boolean;
}

/**
 * Staggered typographic reveal with subtle 3D perspective lift.
 * Preserves full screen-reader accessibility via aria-label and aria-hidden spans.
 */
export function AnimatedHeadline({
  text,
  italicPart,
  as = "h2",
  className = "",
  italicClassName = "",
  trigger = "view",
  staggerMs = 45,
  splitCharactersOnItalic = false,
}: AnimatedHeadlineProps) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    if (trigger === "mount") {
      const id = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [trigger]);

  const primaryWords = text.split(" ");
  const fullLabel = italicPart ? `${text} ${italicPart}` : text;
  const Tag = as;

  const renderWord = (word: string, index: number, extraClass = "") => (
    <span
      key={`${word}-${index}`}
      aria-hidden="true"
      className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0"
    >
      <span
        style={{ transitionDelay: `${index * staggerMs}ms` }}
        className={`typo-token inline-block ${
          revealed ? "typo-token-visible" : ""
        } ${extraClass}`}
      >
        {word}
      </span>
    </span>
  );

  const renderItalic = () => {
    if (!italicPart) return null;
    const baseIndex = primaryWords.length;

    if (splitCharactersOnItalic) {
      const chars = Array.from(italicPart);
      return (
        <span aria-hidden="true" className={`inline-block ${italicClassName}`}>
          {chars.map((char, idx) => (
            <span
              key={`ch-${idx}`}
              className="inline-block overflow-hidden align-bottom"
            >
              <span
                style={{
                  transitionDelay: `${(baseIndex + idx * 0.45) * staggerMs}ms`,
                }}
                className={`typo-token inline-block ${
                  revealed ? "typo-token-visible" : ""
                }`}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            </span>
          ))}
        </span>
      );
    }

    return italicPart
      .split(" ")
      .map((word, idx) =>
        renderWord(word, baseIndex + idx, italicClassName)
      );
  };

  return (
    <Tag ref={ref} aria-label={fullLabel} className={className}>
      {primaryWords.map((word, idx) => renderWord(word, idx))}
      {italicPart ? (
        <>
          {" "}
          {renderItalic()}
        </>
      ) : null}
    </Tag>
  );
}
