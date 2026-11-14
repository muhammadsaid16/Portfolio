"use client";

// CertificateDialog — full-size reading view for one certificate.
// Modal with focus trap, Escape to close, scroll lock, focus restored to the
// control that opened it.

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Certificate } from "@/lib/data/certificates";
import { DUR, EASE } from "@/lib/motion-tokens";

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function CertificateDialog({
  certificate,
  restoreFocus,
  onClose,
}: {
  certificate: Certificate | null;
  restoreFocus?: HTMLElement | null;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!certificate) return;

    restoreRef.current = restoreFocus ?? (document.activeElement as HTMLElement | null);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const nodes = dialogRef.current?.querySelectorAll<HTMLElement>(
        FOCUSABLE
      );
      if (!nodes || nodes.length === 0) return;

      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;
      const inside = dialogRef.current?.contains(active) ?? false;

      if (event.shiftKey && (active === first || !inside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !inside)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      restoreRef.current?.focus();
    };
  }, [certificate, onClose, restoreFocus]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DUR.fast, ease: EASE.out }}
        >
          <div
            className="absolute inset-0 bg-black/85 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${certificate.title} certificate from ${certificate.issuer}`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: DUR.fast, ease: EASE.out }}
            className="relative z-10 flex max-h-full w-full max-w-4xl flex-col overflow-hidden rounded-[var(--radius-frame)] border border-[var(--color-line-strong)] bg-surface"
          >
            <div className="flex items-start justify-between gap-6 border-b border-[var(--color-line)] px-6 py-5">
              <div>
                <p className="label">{certificate.issuer}</p>
                <h3 className="font-display mt-2 text-xl tracking-tight text-white">
                  {certificate.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-faint">
                  {certificate.issuedOn}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close certificate view"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-tag)] border border-[var(--color-line-strong)] text-muted transition-colors hover:border-white hover:text-white"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M2 2l12 12M14 2L2 14" />
                </svg>
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-auto bg-[#f2f2ef] p-4 md:p-8">
              <Image
                src={certificate.image}
                alt={certificate.imageAlt}
                width={certificate.width}
                height={certificate.height}
                sizes="(max-width: 768px) 92vw, 64vw"
                className="mx-auto h-auto w-full rounded-[4px] bg-white"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-line)] px-6 py-4">
              <p className="text-xs text-muted">{certificate.detail}</p>
              <div className="flex flex-wrap items-center gap-6">
                {certificate.fileUrl && (
                  <a
                    href={certificate.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="u-slide inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-white"
                  >
                    {certificate.fileLabel}
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
                {certificate.verifyUrl && (
                  <a
                    href={certificate.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="u-slide inline-flex items-center gap-1.5 text-xs text-white"
                  >
                    {certificate.verifyLabel}
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
