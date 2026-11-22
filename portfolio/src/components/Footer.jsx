import { Github, Linkedin } from "lucide-react";
import { NAV_LINKS, SITE_META } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-canvas/90 py-10">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold tracking-tight text-ink-primary">
              {SITE_META.name}
            </p>
            <p className="mt-1 font-mono text-xs text-ink-muted">
              Software Engineering · DevOps · FST Errachidia
            </p>
          </div>

          <nav aria-label="Footer sections" className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink-secondary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-1 transition-colors hover:text-ink-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={SITE_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hairline bg-surface text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink-primary"
            >
              <Github aria-hidden="true" className="h-4 w-4" />
            </a>
            <a
              href={SITE_META.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hairline bg-surface text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink-primary"
            >
              <Linkedin aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-hairline/70 pt-6 font-mono text-[11px] text-ink-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE_META.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <a href="/privacy" className="transition-colors hover:text-ink-secondary">
              SmartTijara Privacy
            </a>
            <a href="/terms" className="transition-colors hover:text-ink-secondary">
              Terms
            </a>
            <a href="/data-deletion" className="transition-colors hover:text-ink-secondary">
              Data Deletion
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
