"use client";

// ScrambleText — glyph-decode entrance for the wordmark.
// aria-label carries the final string for AT; the animated glyphs are
// presentation-only and hidden from the a11y tree.

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ■□/\\|<>{}[]#@%&";

export function ScrambleText({
  text,
  className,
  duration = 900,
  as: Tag = "span",
}: {
  text: string;
  className?: string;
  duration?: number;
  as?: "span" | "div";
}) {
  const [display, setDisplay] = useState(text);
  const reduce = useReducedMotion();
  const raf = useRef<number | null>(null);

  useEffect(() => {
    if (reduce) return; // static, no scramble
    const chars = text.split("");
    const start = performance.now();
    const total = duration;
    const settled = new Set<number>();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / total);
      const settledCount = Math.floor(t * chars.length);
      for (let i = 0; i < settledCount; i++) settled.add(i);

      const next = chars
        .map((c, i) => {
          if (c === " ") return " ";
          if (settled.has(i)) return c;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");
      setDisplay(next);

      if (t < 1) raf.current = requestAnimationFrame(tick);
    };

    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [text, duration, reduce]);

  return (
    <Tag
      className={cn("font-display", className)}
      aria-label={text}
      aria-hidden={undefined}
    >
      <span aria-hidden="true">{display}</span>
    </Tag>
  );
}
