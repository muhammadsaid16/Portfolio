"use client";

// Hero — identity in one viewport: scramble-decoded HYRO wordmark,
// factual positioning, two CTAs, the H mark as monumental graphic device.

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ScrambleText } from "@/components/ui/scramble-text";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { DUR, EASE, STAGGER } from "@/lib/motion-tokens";
import { profile } from "@/lib/data/profile";
import { certificates } from "@/lib/data/certificates";

export function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();

  // subtle parallax: the oversized H drifts at 0.9x scroll, fades by 60vh
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const markY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const markOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 28 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: DUR.base,
        ease: EASE.out,
        delay: 0.15 + i * STAGGER.loose,
      },
    }),
  };

  return (
    <section
      ref={ref}
      id="top"
      aria-label="Hyro — introduction"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden px-6 pb-24 pt-[calc(var(--nav-h)+48px)] md:px-10"
    >
      {/* dot-grid texture, masked to the hero */}
      <div
        aria-hidden="true"
        className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black,transparent)]"
      />

      {/* monumental H — cropped by the right edge */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y: markY, opacity: markOpacity }}
        className="pointer-events-none absolute -right-[8vw] top-1/2 hidden -translate-y-1/2 select-none md:block"
      >
        <span
          className="font-display block text-[38vw] italic leading-[0.8] text-white/[0.045]"
        >
          H
        </span>
      </motion.div>

      <div className="relative mx-auto w-full max-w-[1440px]">
        <motion.p
          variants={item}
          custom={0}
          initial="hidden"
          animate="show"
          className="label mb-8"
        >
          Frontend-first full-stack developer
        </motion.p>

        <motion.h1
          variants={item}
          custom={1}
          initial="hidden"
          animate="show"
          className="font-display text-hero italic leading-[0.95] tracking-[-0.03em] text-text"
        >
          <ScrambleText text="Hyro" className="text-white" duration={900} />
        </motion.h1>

        <motion.p
          variants={item}
          custom={2}
          initial="hidden"
          animate="show"
          className="mt-8 max-w-xl text-lead text-muted"
        >
          I build polished products, developer tools, and web
          applications — with a bias for interfaces that feel engineered,
          not decorated.
        </motion.p>

        <motion.div
          variants={item}
          custom={3}
          initial="hidden"
          animate="show"
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <MagneticButton href="#work">
            View work
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">↓</span>
          </MagneticButton>
          <MagneticButton href="#credentials" variant="ghost">
            Credentials
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">↓</span>
          </MagneticButton>
          <MagneticButton href={profile.github.url} variant="ghost">
            <svg aria-hidden="true" viewBox="0 0 16 16" width="15" height="15" fill="currentColor">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A7.995 7.995 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
            </svg>
            GitHub
          </MagneticButton>
        </motion.div>

        {/* mono index line: the three stack domains */}
        <motion.div
          variants={item}
          custom={4}
          initial="hidden"
          animate="show"
          className="mt-16 hidden max-w-xl items-center gap-6 font-mono text-xs text-faint md:flex"
        >
          <span>4 projects in flight</span>
          <span aria-hidden="true" className="h-px flex-1 bg-[var(--color-line)]" />
          <span>NEXT.JS / REACT / TS</span>
          <span aria-hidden="true" className="h-px w-4 bg-[var(--color-line)]" />
          <span>{certificates.length} CERTIFICATES</span>
        </motion.div>
      </div>
    </section>
  );
}
