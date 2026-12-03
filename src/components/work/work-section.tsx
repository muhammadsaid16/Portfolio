"use client";

// Work — live projects as editorial rows, alternating composition.
// Each: browser-framed real screenshot, honest WIP status, verified links.

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/ui/reveal";
import { DUR, EASE } from "@/lib/motion-tokens";
import { projects, type Project } from "@/lib/data/projects";
import { cn } from "@/lib/utils";

const COUNT_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const productCountLabel = COUNT_WORDS[projects.length] ?? String(projects.length);

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="currentColor" className={className}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A7.995 7.995 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

function StatusChip() {
  return (
    <span className="label inline-flex items-center gap-2 rounded-[var(--radius-tag)] border border-[var(--color-line-strong)] px-2.5 py-1.5 !text-[0.65rem]">
      <span className="status-dot inline-block h-1.5 w-1.5 rounded-full bg-white" />
      In active development
    </span>
  );
}

function BrowserFrame({
  src,
  alt,
  url,
  priority,
}: {
  src: string;
  alt: string;
  url: string;
  priority?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      whileHover={reduce ? undefined : { y: -2 }}
      transition={{ duration: DUR.micro, ease: EASE.out }}
      className="overflow-hidden rounded-[var(--radius-frame)] border border-[var(--color-line)] bg-surface transition-colors duration-150 group-hover:border-[var(--color-line-strong)]"
    >
      {/* chrome */}
      <div className="flex items-center gap-3 border-b border-[var(--color-line)] px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <span className="truncate font-mono text-[11px] text-faint">{url.replace("https://", "")}</span>
      </div>
      <div className="relative aspect-[1280/633]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top"
          priority={priority}
        />
      </div>
    </motion.div>
  );
}

function ProjectRow({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <article
      className="grid items-center gap-8 md:grid-cols-12 md:gap-12"
      aria-labelledby={`work-${project.id}`}
    >
      {/* screenshot */}
      <Reveal
        as="figure"
        y={32}
        className={cn(
          "md:col-span-7",
          flip ? "md:order-2 md:col-start-6" : "md:col-start-1"
        )}
      >
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.name} — open live site`}
          className="group card-link relative block"
        >
          <BrowserFrame
            src={project.screenshot}
            alt={`${project.name} interface`}
            url={project.liveUrl}
            priority={project.index === "01"}
          />
        </a>
      </Reveal>

      {/* copy */}
      <div
        className={cn(
          "md:col-span-5",
          flip ? "md:order-1 md:col-start-1" : "md:col-start-8"
        )}
      >
        <Reveal delay={0.08}>
          <div className="label flex items-center gap-3">
            <span className="text-faint">{project.index}</span>
            <span aria-hidden="true" className="h-px w-8 bg-[var(--color-line-strong)]" />
            <StatusChip />
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <h3
            id={`work-${project.id}`}
            className="font-display mt-5 text-title tracking-tight text-white"
          >
            {project.name}
          </h3>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-1.5 text-sm font-medium text-muted">{project.tagline}</p>
        </Reveal>

        <Reveal delay={0.26}>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            {project.description}
          </p>
        </Reveal>

        <Reveal delay={0.32}>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
            {project.stack.map((t) => (
              <li
                key={t}
                className="rounded-[var(--radius-tag)] border border-[var(--color-line)] bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-muted"
              >
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.38}>
          <div className="mt-8 flex items-center gap-6">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="group u-slide inline-flex items-center gap-2 text-sm font-medium text-white"
            >
              Live site
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">↗</span>
            </a>
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="u-slide inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-white"
              >
                <GitHubIcon />
                Source
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </article>
  );
}

export function WorkSection() {
  return (
    <section id="work" aria-labelledby="work-heading" className="section-line relative px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="label">Selected work</p>
              <h2
                id="work-heading"
                className="font-display mt-4 text-display italic tracking-tight text-white"
              >
                {productCountLabel} products,
                <br />
                in flight.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Not case studies with launch dates — these are living
              projects, shipped in public and evolving weekly.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-32">
          {projects.map((p, i) => (
            <ProjectRow key={p.id} project={p} flip={i % 2 === 1} />
          ))}
          <a
            href="https://github.com/muhammadsaid16"
            target="_blank"
            rel="noreferrer"
            className="label pt-2 transition-colors hover:text-white md:text-left"
          >
            More on GitHub → muhammadsaid16
          </a>
        </div>
      </div>
    </section>
  );
}
