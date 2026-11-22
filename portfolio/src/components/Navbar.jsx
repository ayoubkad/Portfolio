import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SITE_META } from "../data/portfolioData";

export default function Navbar({ links }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sectionIds = links.map((link) => link.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [links]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/85 backdrop-blur-md">
      <a
        href="#main-heading"
        className="visually-hidden fixed left-4 top-3 z-50 rounded-md bg-ink-primary px-3 py-2 text-sm font-medium text-canvas"
      >
        Skip to main content
      </a>

      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-6"
      >
        <a
          href="#top"
          className="inline-flex items-center gap-3 rounded-md py-1 text-ink-primary transition-colors hover:text-white"
        >
          <img
            src="/brand-mark.svg"
            alt="Ayoub Kaddioui"
            width="32"
            height="32"
            className="h-8 w-8 shrink-0 rounded-md"
          />
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight text-ink-primary">
              {SITE_META.name}
            </span>
            <span className="mt-1 font-mono text-[11px] text-ink-muted">
              {SITE_META.domain}
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative inline-flex items-center rounded-md px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? "font-medium text-ink-primary"
                      : "text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-[14px] h-[2px] bg-accent"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={SITE_META.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-hairline-strong bg-surface px-3.5 py-2 text-xs font-medium text-ink-primary transition-colors hover:border-ink-muted hover:bg-surface-raised"
          >
            <span>View CV</span>
            <ArrowUpRight
              aria-hidden="true"
              className="arrow-shift arrow-shift-ne h-3.5 w-3.5 text-ink-secondary transition-colors group-hover:text-ink-primary"
            />
          </a>

          <button
            type="button"
            className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-md border border-hairline bg-surface text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink-primary md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label="Navigation menu"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Menu aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-hairline bg-canvas/95 px-5 py-3 backdrop-blur-md md:hidden"
        >
          <ul className="mx-auto flex max-w-5xl flex-col gap-1">
            {links.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-md px-3 text-sm transition-colors ${
                      isActive
                        ? "bg-surface font-medium text-ink-primary"
                        : "text-ink-secondary hover:bg-surface/60 hover:text-ink-primary"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="font-mono text-[11px] text-accent">
                        active
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
