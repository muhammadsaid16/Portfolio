"use client";

// Credentials — asymmetric bento: one large lead sheet beside two stacked
// sheets, with additional credentials in a balanced row below. The paper is
// the only source of colour on the page, so it stays the brightest thing in
// the section.

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/ui/reveal";
import { CertificateDialog } from "@/components/certificates/certificate-dialog";
import { certificates, type Certificate } from "@/lib/data/certificates";
import { SPRING } from "@/lib/motion-tokens";
import { cn } from "@/lib/utils";

function Sheet({
  certificate,
  onOpen,
  fill = false,
  className,
}: {
  certificate: Certificate;
  onOpen: (trigger: HTMLButtonElement) => void;
  fill?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={(event) => onOpen(event.currentTarget)}
      aria-haspopup="dialog"
      aria-label={`Open the ${certificate.title} certificate from ${certificate.issuer} full size`}
      className={cn(
        "group/sheet relative block w-full cursor-pointer overflow-hidden rounded-[6px] bg-white p-2 md:p-3",
        "shadow-[0_20px_60px_-30px_rgba(0,0,0,0.95)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        "hover:shadow-[0_28px_70px_-28px_rgba(0,0,0,1)]",
        fill ? "flex flex-1 flex-col" : "",
        className
      )}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-[3px] bg-white",
          fill
            ? "aspect-[16/10] lg:aspect-auto lg:min-h-[240px] lg:flex-1"
            : "aspect-[16/10]"
        )}
      >
        <Image
          src={certificate.image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 44vw"
          className={cn(
            "object-contain transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/sheet:scale-[1.04]",
            fill ? "p-3 md:p-5" : ""
          )}
        />
      </div>
    </button>
  );
}

function Actions({
  certificate,
  onOpen,
  tone = "quiet",
}: {
  certificate: Certificate;
  onOpen: (trigger: HTMLButtonElement) => void;
  tone?: "quiet" | "bright";
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      {certificate.verifyUrl && (
        <a
          href={certificate.verifyUrl}
          target="_blank"
          rel="noreferrer"
          className={cn(
            "u-slide inline-flex items-center gap-1.5 text-xs transition-colors",
            tone === "bright"
              ? "text-white"
              : "text-muted hover:text-white"
          )}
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
        Open full size
      </button>
    </div>
  );
}

function Meta({
  certificate,
  onOpen,
  size,
}: {
  certificate: Certificate;
  onOpen: (trigger: HTMLButtonElement) => void;
  size: "feature" | "standard";
}) {
  const feature = size === "feature";

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between gap-4">
        <p className="label">{certificate.issuer}</p>
        <span className="font-mono text-[11px] text-faint">{certificate.index}</span>
      </div>

      <h3
        className={cn(
          "font-display tracking-tight text-white",
          feature ? "text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.05]" : "text-xl leading-tight"
        )}
      >
        {certificate.title}
      </h3>

      <p className={cn("text-muted", feature ? "text-[15px]" : "text-sm")}>
        {certificate.detail}
      </p>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-[var(--color-line)] pt-4">
        <span className="font-mono text-[11px] text-faint">
          {certificate.issuedOn}
        </span>
        <Actions certificate={certificate} onOpen={onOpen} />
      </div>
    </div>
  );
}

export function CredentialsSection() {
  const [open, setOpen] = useState<Certificate | null>(null);
  const [trigger, setTrigger] = useState<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const [lead, ...rest] = certificates;

  const openCertificate = (certificate: Certificate) => (source: HTMLElement) => {
    setTrigger(source);
    setOpen(certificate);
  };

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="section-line relative px-6 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="label">Credentials</p>
              <h2
                id="credentials-heading"
                className="font-display mt-4 text-display italic tracking-tight text-white"
              >
                Certified,
                <br />
                and verifiable.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Seven credentials from universities, NASA Space Apps, and IBM
              SkillsBuild — open any sheet full size or follow its verification
              link.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 md:mt-24 md:grid-cols-2 lg:grid-cols-6">
          <Reveal className="md:col-span-2 lg:col-span-4 lg:row-span-2">
            <motion.article
              whileHover={reduce ? undefined : { y: -4 }}
              transition={SPRING.gentle}
              className="group flex h-full flex-col gap-6 rounded-[var(--radius-frame)] border border-[var(--color-line)] bg-surface p-5 transition-colors duration-300 hover:border-[var(--color-line-strong)] md:p-8 lg:-rotate-[0.4deg] lg:hover:rotate-0"
            >
              <Sheet
                certificate={lead}
                onOpen={openCertificate(lead)}
                fill
              />
              <Meta
                certificate={lead}
                onOpen={openCertificate(lead)}
                size="feature"
              />
            </motion.article>
          </Reveal>

          {rest.map((certificate, i) => (
            <Reveal
              key={certificate.id}
              delay={0.07 * (i + 1)}
              className={i < 2 ? "lg:col-span-2" : "lg:col-span-3"}
            >
              <motion.article
                whileHover={reduce ? undefined : { y: -4 }}
                transition={SPRING.gentle}
                className="group flex h-full flex-col gap-5 rounded-[var(--radius-frame)] border border-[var(--color-line)] bg-surface p-5 transition-colors duration-300 hover:border-[var(--color-line-strong)] md:p-6"
              >
                <Sheet
                  certificate={certificate}
                  onOpen={openCertificate(certificate)}
                />
                <Meta
                  certificate={certificate}
                  onOpen={openCertificate(certificate)}
                  size="standard"
                />
              </motion.article>
            </Reveal>
          ))}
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
