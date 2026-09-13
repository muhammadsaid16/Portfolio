"use client";

// Reveal — scroll-triggered fade+rise. The one entrance primitive used everywhere.
// Reduced motion → no transform, instant opacity.

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { DUR, EASE, VIEWPORT } from "@/lib/motion-tokens";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "span" | "figure";
};

export function Reveal({ children, delay = 0, y = 24, className, as = "div" }: RevealProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as];

  const variants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: DUR.base, ease: EASE.out, delay },
    },
  };

  return (
    <Tag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {children}
    </Tag>
  );
}
