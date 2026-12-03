// lib/motion-tokens.ts — single source of timing truth for the whole site.
// No inline magic numbers anywhere else. Reduced-motion is handled at the
// component level via useReducedMotion(); these are the FULL-motion defaults.

export const EASE = {
  out: [0.16, 1, 0.3, 1] as const,      // standard deceleration (entrances)
  inOut: [0.65, 0, 0.35, 1] as const,    // symmetric (moves, wipes)
  linear: [0, 0, 0, 1] as const,
} as const;

export const DUR = {
  micro: 0.18,   // hovers, underline slides
  fast: 0.32,    // button feedback, chips
  base: 0.55,    // standard section reveals
  slow: 0.85,    // wordmark wipe, hairline draws
  hero: 1.1,    // full hero sequence
} as const;

export const SPRING = {
  gentle: { type: "spring", stiffness: 180, damping: 22 },
  snap: { type: "spring", stiffness: 320, damping: 30 },
  magnetic: { type: "spring", stiffness: 160, damping: 16, mass: 0.4 },
} as const;

// stagger between sibling elements in one reveal group
export const STAGGER = {
  tight: 0.04,
  base: 0.07,
  loose: 0.12,
} as const;

// viewport config for whileInView triggers
export const VIEWPORT = { once: true, amount: "some", margin: "0px 0px -60px 0px" } as const;
