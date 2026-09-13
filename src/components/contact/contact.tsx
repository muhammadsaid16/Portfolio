"use client";

// Contact — two large actions: phone (tel + copy) and GitHub.
// Terminal-adjacent mono styling. No form (nothing to fake).

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/ui/reveal";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { DUR, EASE } from "@/lib/motion-tokens";
import { profile } from "@/lib/data/profile";

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const reduce = useReducedMotion();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked (e.g. insecure context) — silent fallback
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Copied" : `Copy ${label}`}
      className="label rounded-[var(--radius-tag)] border border-[var(--color-line-strong)] px-3 py-1.5 transition-colors hover:border-white hover:text-white"
    >
      {copied ? "Copied ✓" : "Copy"}
    </button>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-line relative px-6 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <p className="label">Contact</p>
          <h2
            id="contact-heading"
            className="font-display mt-4 max-w-3xl text-[clamp(2.5rem,6vw,5rem)] italic leading-[1.02] tracking-tight text-white"
          >
            Have something worth building?
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          <Reveal delay={0.1}>
            <a
              href={profile.phone.tel}
              className="group flex h-full flex-col justify-between gap-8 rounded-[var(--radius-frame)] border border-[var(--color-line)] bg-surface p-8 transition-colors duration-300 hover:border-[var(--color-line-strong)]"
            >
              <div className="flex items-start justify-between">
                <span className="label">Phone</span>
                <CopyButton value={profile.phone.raw} label="phone number" />
              </div>
              <div>
                <p className="font-display text-2xl tracking-tight text-white md:text-3xl">
                  {profile.phone.display}
                </p>
                <p className="mt-2 text-sm text-muted">Tap to call on mobile</p>
              </div>
            </a>
          </Reveal>

          <Reveal delay={0.18}>
            <a
              href={profile.github.url}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full flex-col justify-between gap-8 rounded-[var(--radius-frame)] border border-[var(--color-line)] bg-surface p-8 transition-colors duration-300 hover:border-[var(--color-line-strong)]"
            >
              <span className="label">GitHub</span>
              <div>
                <p className="font-display text-2xl tracking-tight text-white md:text-3xl">
                  muhammadsaid16
                </p>
                <p className="mt-2 text-sm text-muted">
                  Code, issues, and everything in flight
                </p>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
