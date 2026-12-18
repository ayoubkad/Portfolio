import { ArrowRight, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { PROJECTS, SITE_META } from "../data/portfolioData";

const heroSpecs = [
  {
    value: String(PROJECTS.length),
    label: "Projects",
    sublabel: "Backend, DevOps & AI",
  },
  {
    value: "PFA 2026",
    label: "Internship Track",
    sublabel: "SWE · Backend · DevOps",
  },
  {
    value: "FST Errachidia",
    label: "Ingénieur d'État",
    sublabel: "Computer Engineering · 2025–2028",
  },
  {
    value: "Morocco",
    label: "Oued Zem",
    sublabel: "Open to internships nationwide",
  },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative border-b border-hairline pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pt-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <div className="max-w-3xl">
          <p className="font-mono text-xs tracking-wide text-accent">
            Software Engineering · DevOps · Systems
          </p>

          <h1
            id="main-heading"
            tabIndex={-1}
            className="mt-5 text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink-primary outline-none sm:text-5xl lg:text-[3.35rem]"
          >
            Ayoub Kaddioui — Building reliable backend systems and automated
            delivery pipelines.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-[1.0625rem]">
            Computer Engineering student (
            <span lang="fr">Élève-ingénieur d&apos;État</span>) at FST
            Errachidia, seeking a PFA internship in Morocco across Software
            Engineering, Backend, and DevOps.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-md bg-ink-primary px-5 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-white"
            >
              <span>View Projects</span>
              <ArrowRight
                aria-hidden="true"
                className="arrow-shift arrow-shift-right h-4 w-4"
              />
            </a>

            <a
              href={SITE_META.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-md border border-hairline-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink-primary transition-colors hover:border-ink-muted hover:bg-surface-raised"
            >
              <span>View CV</span>
              <ArrowUpRight
                aria-hidden="true"
                className="arrow-shift arrow-shift-ne h-4 w-4 text-ink-secondary transition-colors group-hover:text-ink-primary"
              />
            </a>

            <div className="ml-0 flex items-center gap-1 sm:ml-2">
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md px-3 text-sm text-ink-secondary transition-colors hover:text-ink-primary"
              >
                <Github aria-hidden="true" className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md px-3 text-sm text-ink-secondary transition-colors hover:text-ink-primary"
              >
                <Linkedin aria-hidden="true" className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Architectural specification bar */}
        <dl className="mt-14 grid grid-cols-1 divide-y divide-hairline overflow-hidden rounded-xl border border-hairline bg-surface/90 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {heroSpecs.map((spec, index) => (
            <div
              key={spec.label}
              className={`px-5 py-4 ${
                index === 1 ? "sm:border-l sm:border-hairline lg:border-l-0" : ""
              } ${
                index >= 2 ? "sm:border-t sm:border-hairline lg:border-t-0" : ""
              } ${index === 3 ? "sm:border-l sm:border-hairline lg:border-l-0" : ""}`}
            >
              <dt className="font-mono text-[11px] text-ink-muted">
                {spec.label}
              </dt>
              <dd className="mt-1.5 font-mono text-lg font-medium tabular-nums tracking-tight text-ink-primary">
                {spec.value}
              </dd>
              <dd className="mt-1 text-xs text-ink-secondary">{spec.sublabel}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
