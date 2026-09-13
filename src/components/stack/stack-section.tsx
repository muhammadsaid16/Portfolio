"use client";

// Stack — typographic ledger. Hover a tool → its real role in the stack.
// Mobile: accordion groups (tap to open). No logo wall.

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/ui/reveal";
import { DUR, EASE } from "@/lib/motion-tokens";
import { stackGroups } from "@/lib/data/stack";
import { cn } from "@/lib/utils";

function ToolRow({ name, role }: { name: string; role: string }) {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);

  return (
    <button
      type="button"
      className="group flex w-full items-baseline justify-between gap-4 border-b border-[var(--color-line)] py-4 text-left md:py-5"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      aria-label={`${name} — ${role}`}
    >
      <span
        className={cn(
          "font-display text-xl tracking-tight transition-colors duration-200 md:text-2xl",
          hover ? "text-white" : "text-text"
        )}
      >
        {name}
      </span>
      <span
        className={cn(
          "max-w-[55%] text-right text-xs leading-relaxed transition-opacity duration-200 md:text-[13px]",
          hover ? "opacity-100 text-muted" : "opacity-40"
        )}
      >
        {role}
      </span>
    </button>
  );
}

function AccordionGroup({
  id,
  label,
  note,
  tools,
  open,
  onToggle,
}: {
  id: string;
  label: string;
  note: string;
  tools: { name: string; role: string }[];
  open: boolean;
  onToggle: () => void;
}) {
  const reduce = useReducedMotion();
  return (
    <div className="border-b border-[var(--color-line)]">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`stack-panel-${id}`}
        onClick={onToggle}
        className="flex w-full items-center justify-between py-5 text-left"
      >
        <span className="font-display text-2xl tracking-tight text-white">{label}</span>
        <span className="label flex items-center gap-4">
          <span className="hidden text-faint sm:inline">{note}</span>
          <span className="text-lg" aria-hidden="true">{open ? "−" : "+"}</span>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`stack-panel-${id}`}
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: DUR.fast, ease: EASE.inOut }}
            className="overflow-hidden"
          >
            <ul className="pb-5">
              {tools.map((t) => (
                <li key={t.name} className="flex items-baseline justify-between gap-4 py-2.5">
                  <span className="text-[15px] text-text">{t.name}</span>
                  <span className="max-w-[60%] text-right text-xs text-faint">{t.role}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function StackSection() {
  const [openGroup, setOpenGroup] = useState<string | null>("frontend");

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="section-line relative px-6 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="label">Stack</p>
              <h2
                id="stack-heading"
                className="font-display mt-4 text-display italic tracking-tight text-white"
              >
                Tools, chosen
                <br />
                deliberately.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Every line earns its place — hover a tool to see where it
              actually ships.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-16 md:mt-24">
          {/* Desktop ledger */}
          <div className="hidden gap-16 md:grid md:grid-cols-2">
            {stackGroups.map((g) => (
              <div key={g.id}>
                <div className="label mb-2 flex items-center justify-between border-b border-[var(--color-line-strong)] pb-3">
                  <span>{g.label}</span>
                  <span className="text-faint normal-case tracking-normal">{g.note}</span>
                </div>
                {g.tools.map((t) => (
                  <ToolRow key={t.name} {...t} />
                ))}
              </div>
            ))}
          </div>

          {/* Mobile accordion */}
          <div className="md:hidden">
            {stackGroups.map((g) => (
              <AccordionGroup
                key={g.id}
                {...g}
                open={openGroup === g.id}
                onToggle={() => setOpenGroup(openGroup === g.id ? null : g.id)}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
