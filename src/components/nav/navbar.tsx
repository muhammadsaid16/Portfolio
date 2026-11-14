"use client";

// Navbar — fixed, one line. Collapses to compact glass on scroll.
// Mobile: full-screen overlay with staggered large type.

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation"; // suppresses prerender lint
import Link from "next/link";
import { DUR, EASE, SPRING, STAGGER } from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#stack", label: "Stack" },
  { href: "#credentials", label: "Credentials" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;

function Mark({ className }: { className?: string }) {
  return (
    // the brand H: italic, chiseled — drawn as text-adjacent glyph system
    <span
      aria-hidden="true"
      className={cn(
        "font-display flex h-7 w-7 select-none items-center justify-center rounded-[6px] border border-white/15 bg-[#0c0c0c] text-[15px] italic leading-none text-white",
        className
      )}
    >
      H
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock scroll while overlay open
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  // close overlay on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={reduce ? { duration: 0 } : { duration: DUR.fast, ease: EASE.out, delay: 0.1 }}
        className={cn(
          "fixed inset-x-0 top-0 z-50",
          "border-b transition-[background,border-color,padding] duration-300",
          scrolled
            ? "border-[var(--color-line)] bg-[#0a0a0bcc] backdrop-blur-md"
            : "border-transparent bg-transparent"
        )}
      >
        <nav
          aria-label="Primary"
          className={cn(
            "mx-auto flex max-w-[1440px] items-center justify-between px-6 transition-all duration-300 md:px-10",
            scrolled ? "h-14" : "h-[64px]"
        )}
        >
          <Link
            href="#top"
            className="flex items-center gap-3 text-sm font-medium tracking-tight"
          >
            <Mark />
            <span className="font-display text-[15px] italic tracking-tight">Hyro</span>
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="u-slide text-sm text-muted transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="https://github.com/muhammadsaid16"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[var(--radius-tag)] border border-[var(--color-line-strong)] px-3 py-1.5 text-xs font-mono text-muted transition-colors hover:border-white hover:text-white"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  width="14"
                  height="14"
                  fill="currentColor"
                >
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A7.995 7.995 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
                </svg>
                GitHub
              </a>
            </li>
          </ul>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="relative z-[60] flex h-10 w-10 items-center justify-center md:hidden"
          >
            <span className="relative block h-3 w-5">
              <span
                className={cn(
                  "absolute left-0 top-0 h-px w-full bg-white transition-transform duration-300",
                  open && "translate-y-[6px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-px w-full bg-white transition-transform duration-300",
                  open && "-translate-y-[6px] -rotate-45"
                )}
              />
            </span>
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.fast }}
            className="fixed inset-0 z-[55] flex flex-col bg-[#0a0a0bf2] px-6 pb-10 pt-[76px] backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-1 flex-col justify-center gap-2">
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { ...SPRING.gentle, delay: 0.05 + i * STAGGER.base }
                  }
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-display block py-2 text-[clamp(2.5rem,10vw,4rem)] italic leading-[1.05] tracking-tight text-white"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.a
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              href="https://github.com/muhammadsaid16"
              target="_blank"
              rel="noreferrer"
              className="label mt-6 inline-flex w-fit items-center gap-2 border-t border-[var(--color-line)] pt-5"
            >
              GitHub → muhammadsaid16
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
