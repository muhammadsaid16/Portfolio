"use client";

// MagneticButton — pointer:fine only, max 8px pull, spring return.
// Falls back to a plain styled link on touch / reduced motion.

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useRef, type ReactNode, type MouseEvent } from "react";
import { SPRING } from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "ghost";
  className?: string;
  ariaLabel?: string;
};

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "solid",
  className,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const reduce = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, SPRING.magnetic);
  const sy = useSpring(y, SPRING.magnetic);

  const onMove = (e: MouseEvent) => {
    if (reduce || !ref.current) return;
    // only fine pointers get magnetism
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-8, Math.min(8, dx * 0.25)));
    y.set(Math.max(-8, Math.min(8, dy * 0.25)));
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    "group inline-flex items-center gap-2.5 rounded-[var(--radius-btn)] px-5 py-3 text-sm font-medium tracking-tight transition-colors duration-200";
  const styles =
    variant === "solid"
      ? "bg-white text-black hover:bg-[#d9d9dc]"
      : "border border-[var(--color-line-strong)] text-text hover:border-white hover:bg-white/[0.03]";

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      className={cn(base, styles, className)}
      style={reduce ? undefined : { x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={reset}
      whileTap={reduce ? undefined : { scale: 0.97 }}
    >
      {children}
    </motion.a>
  );
}
