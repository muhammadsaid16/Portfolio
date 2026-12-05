"use client";

// Credentials — single-row horizontal rail. On desktop with motion enabled,
// vertical scroll translates the rail smoothly left from first to last in place;
// on mobile or reduced motion, falls back to a native horizontal snap track.

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { Reveal } from "@/components/ui/reveal";
import { CertificateDialog } from "@/components/certificates/certificate-dialog";
import { certificates, type Certificate } from "@/lib/data/certificates";
import { cn } from "@/lib/utils";

function CertificateCard({
  certificate,
  onOpen,
}: {
  certificate: Certificate;
  onOpen: (trigger: HTMLButtonElement) => void;
}) {
  return (
    <article className="snap-start flex w-[288px] shrink-0 flex-col rounded-[16px] border border-[var(--color-line)] bg-surface p-3 transition-[border-color,background-color] duration-150 hover:border-[var(--color-line-strong)] hover:bg-[#141417] md:w-[320px] xl:w-[344px]">
      <button
        type="button"
        onClick={(event) => onOpen(event.currentTarget)}
        aria-haspopup="dialog"
        aria-label={`Open the ${certificate.title} certificate from ${certificate.issuer} full size`}
        className="group/sheet relative block w-full cursor-pointer overflow-hidden rounded-[4px] bg-white p-2 focus-visible:outline-offset-2"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-white">
          <Image
            src={certificate.image}
            alt=""
            fill
            sizes="(max-width: 768px) 288px, 344px"
            className="object-contain"
          />
        </div>
      </button>

      <div className="flex flex-1 flex-col gap-3 px-1 pb-1 pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="label truncate">{certificate.issuer}</p>
          <span className="font-mono text-[11px] tabular-nums text-faint">
            {certificate.index}
          </span>
        </div>

        <h3 className="font-display min-h-12 text-lg leading-snug tracking-tight text-white">
          {certificate.title}
        </h3>

        <p className="truncate text-xs text-muted">{certificate.detail}</p>

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-[var(--color-line)] pt-3">
          <span className="font-mono text-[11px] tabular-nums text-faint">
            {certificate.issuedOn}
          </span>
          <div className="flex items-center gap-4">
            {certificate.verifyUrl && (
              <a
                href={certificate.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="u-slide inline-flex items-center gap-1 text-xs text-muted transition-colors duration-150 hover:text-white"
              >
                Verify
                <span aria-hidden="true">↗</span>
              </a>
            )}
            <button
              type="button"
              onClick={(event) => onOpen(event.currentTarget)}
              aria-haspopup="dialog"
              className="u-slide cursor-pointer text-xs text-white"
            >
              Open
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function CredentialsSection() {
  const [open, setOpen] = useState<Certificate | null>(null);
  const [trigger, setTrigger] = useState<HTMLElement | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [maxTranslate, setMaxTranslate] = useState(0);
  const [viewportH, setViewportH] = useState(800);
  const [activeIndex, setActiveIndex] = useState(1);

  const reduce = useReducedMotion();
  const stickyActive = isDesktop && !reduce && maxTranslate > 0;

  const runwayRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => {
      setIsDesktop(mq.matches);
      setViewportH(window.innerHeight);
    };
    sync();
    mq.addEventListener("change", sync);
    window.addEventListener("resize", sync, { passive: true });
    return () => {
      mq.removeEventListener("change", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      const overflow = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxTranslate(overflow);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    ro.observe(track);
    return () => ro.disconnect();
  }, [isDesktop]);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const trackProgress = useTransform(scrollYProgress, [0.08, 0.92], [0, 1]);
  const x = useTransform(trackProgress, [0, 1], [0, -maxTranslate]);

  useMotionValueEvent(trackProgress, "change", (latest) => {
    if (!stickyActive) return;
    const idx = Math.min(
      certificates.length,
      Math.max(1, Math.round(latest * (certificates.length - 1)) + 1)
    );
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  });

  // Keep counter synced on mobile / reduced-motion horizontal scroll
  useEffect(() => {
    if (stickyActive) return;
    const viewport = viewportRef.current;
    if (!viewport) return;
    const onScroll = () => {
      const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
      const ratio = viewport.scrollLeft / maxScroll;
      const idx = Math.min(
        certificates.length,
        Math.max(1, Math.round(ratio * (certificates.length - 1)) + 1)
      );
      setActiveIndex(idx);
    };
    viewport.addEventListener("scroll", onScroll, { passive: true });
    return () => viewport.removeEventListener("scroll", onScroll);
  }, [stickyActive]);

  const stepTrack = (dir: -1 | 1) => {
    const stepPx = 360;
    if (stickyActive) {
      window.scrollBy({ top: dir * stepPx, behavior: "smooth" });
      return;
    }
    viewportRef.current?.scrollBy({ left: dir * stepPx, behavior: "smooth" });
  };

  const openCertificate = (certificate: Certificate) => (source: HTMLElement) => {
    setTrigger(source);
    setOpen(certificate);
  };

  const progressRatio =
    certificates.length > 1 ? activeIndex / certificates.length : 1;

  return (
    <section
      ref={runwayRef}
      id="credentials"
      aria-labelledby="credentials-heading"
      style={
        isDesktop && !reduce && maxTranslate > 0
          ? { height: `${viewportH + maxTranslate}px` }
          : undefined
      }
      className="section-line relative"
    >
      <div
        className={cn(
          "py-20 md:py-0",
          isDesktop &&
            !reduce &&
            "md:sticky md:top-0 md:flex md:h-svh md:flex-col md:justify-center md:pt-[var(--nav-h)]"
        )}
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="label">Credentials</p>
                <h2
                  id="credentials-heading"
                  className="font-display mt-3 text-display italic tracking-tight text-white"
                >
                  Certified,
                  <br />
                  and verifiable.
                </h2>
              </div>

              <div className="flex max-w-sm flex-col gap-4">
                <p className="text-sm leading-relaxed text-muted">
                  {certificates.length} credentials from universities, NASA Space
                  Apps, and IBM SkillsBuild. Scroll through the rail or open any
                  sheet.
                </p>

                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs tabular-nums text-muted">
                    {String(activeIndex).padStart(2, "0")} /{" "}
                    {String(certificates.length).padStart(2, "0")}
                  </span>

                  <div
                    aria-hidden="true"
                    className="relative h-px flex-1 overflow-hidden bg-[var(--color-line-strong)]"
                  >
                    {stickyActive ? (
                      <motion.span
                        className="absolute inset-0 origin-left bg-white"
                        style={{ scaleX: trackProgress }}
                      />
                    ) : (
                      <span
                        className="absolute inset-0 origin-left bg-white transition-transform duration-150"
                        style={{ transform: `scaleX(${progressRatio})` }}
                      />
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepTrack(-1)}
                      aria-label="Previous certificates"
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[6px] border border-[var(--color-line-strong)] text-xs text-muted transition-colors duration-150 hover:border-white hover:text-white md:h-8 md:w-8"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => stepTrack(1)}
                      aria-label="Next certificates"
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[6px] border border-[var(--color-line-strong)] text-xs text-muted transition-colors duration-150 hover:border-white hover:text-white md:h-8 md:w-8"
                    >
                      →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div
          ref={viewportRef}
          className={cn(
            "mt-8 w-full md:mt-10",
            stickyActive
              ? "overflow-hidden"
              : "snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          )}
        >
          <motion.div
            ref={trackRef}
            style={{
              ...(stickyActive ? { x } : {}),
              paddingInline: isDesktop
                ? "max(2.5rem, calc((100vw - 1440px) / 2 + 2.5rem))"
                : "1.5rem",
            }}
            className="flex w-max items-stretch gap-5 pb-2"
          >
            {certificates.map((certificate) => (
              <CertificateCard
                key={certificate.id}
                certificate={certificate}
                onOpen={openCertificate(certificate)}
              />
            ))}
          </motion.div>
        </div>
      </div>

      <CertificateDialog
        certificate={open}
        restoreFocus={trigger}
        onClose={() => setOpen(null)}
      />
    </section>
  );
}
