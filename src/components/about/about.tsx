// About — concise, developer-focused intro. Portrait slot left as an
// intentional placeholder (no invented representation of the user).

import { Reveal } from "@/components/ui/reveal";
import { profile } from "@/lib/data/profile";
import { certificates } from "@/lib/data/certificates";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-line relative px-6 py-24 md:px-10 md:py-36"
    >
      <div className="mx-auto grid max-w-[1440px] gap-12 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="label">About</p>
            <h2
              id="about-heading"
              className="font-display mt-4 text-display italic tracking-tight text-white"
            >
              Engineering
              <br />
              meets polish.
            </h2>
          </Reveal>
        </div>

        <div className="md:col-span-7 md:col-start-6 md:pt-24">
          <Reveal>
            <p className="text-lead leading-relaxed text-text">
              I&apos;m Hyro — a frontend-first full-stack developer. I care
              about the details users feel but never notice: a layout that
              holds, motion that lands, and interfaces that stay fast.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 leading-relaxed text-muted">
              My work centers on product UIs, developer tools, and
              web applications — typically Next.js and TypeScript, backed by
              state and data layers chosen for the problem, not the trend.
              I build in public: the projects on this page are in active
              development and evolve every week.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8">
              <div>
                <dt className="label">Focus</dt>
                <dd className="mt-2 text-sm text-text">
                  Product interfaces · developer tools · web apps
                </dd>
              </div>
              <div>
                <dt className="label">Approach</dt>
                <dd className="mt-2 text-sm text-text">
                  Local-first where it makes sense, fast by default, shipped early
                </dd>
              </div>
              <div>
                <dt className="label">Working in</dt>
                <dd className="mt-2 text-sm text-text">Next.js · TypeScript · Tailwind</dd>
              </div>
              <div>
                <dt className="label">Credentials</dt>
                <dd className="mt-2 text-sm text-text">
                  <a
                    href="#credentials"
                    className="u-slide inline-block text-white"
                  >
                    {certificates.length} certificates · University of Helsinki, NASA Space Apps,
                    IBM SkillsBuild, Damanhour University
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label">Elsewhere</dt>
                <dd className="mt-2 text-sm text-text">
                  <a
                    href={profile.github.url}
                    target="_blank"
                    rel="noreferrer"
                    className="u-slide inline-block break-all text-white"
                  >
                    github.com/muhammadsaid16
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
