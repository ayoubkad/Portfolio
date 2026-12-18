import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { FileText, Menu, X } from "lucide-react";
import { SITE_META } from "../data/portfolioData";
import CvPreviewPopover from "./CvPreviewPopover";

export default function Navbar({ links }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const pinnedSection = useRef("");
  const pinSection = useRef(() => {});
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sectionIds = links.map((link) => link.href.replace("#", ""));
    let frame = 0;
    let pinTimer = 0;

    // Anchor targets rest at scroll-padding + scroll-margin, not under the nav.
    const activationLine = () => {
      const padding =
        parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const sample = document.getElementById(sectionIds[0]);
      const margin = sample ? parseFloat(getComputedStyle(sample).scrollMarginTop) || 0 : 0;
      return padding + margin + 24;
    };

    const sectionFromScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;
      if (nearBottom) return sectionIds[sectionIds.length - 1] || "";

      const line = activationLine();
      let current = "";
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= line) current = id;
      }
      return current;
    };

    const updateFromScroll = () => {
      frame = 0;
      const pinned = pinnedSection.current;
      if (pinned) {
        const target = document.getElementById(pinned);
        const arrived = target && target.getBoundingClientRect().top <= activationLine();
        if (!arrived) {
          setActiveSection(pinned);
          return;
        }
        pinnedSection.current = "";
        window.clearTimeout(pinTimer);
      }
      setActiveSection(sectionFromScroll());
    };

    const requestUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("scrollend", requestUpdate);
    window.addEventListener("hashchange", requestUpdate);
    window.addEventListener("resize", requestUpdate);

    pinSection.current = (id) => {
      pinnedSection.current = id;
      setActiveSection(id);
      window.clearTimeout(pinTimer);
      pinTimer = window.setTimeout(() => {
        pinnedSection.current = "";
        requestUpdate();
      }, 2500);
    };

    return () => {
      pinSection.current = () => {};
      if (frame) window.cancelAnimationFrame(frame);
      window.clearTimeout(pinTimer);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("scrollend", requestUpdate);
      window.removeEventListener("hashchange", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [links]);

  const selectSection = (id) => {
    pinSection.current(id);
    setActiveSection(id);
    setMenuOpen(false);
  };

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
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
            onClick={() => selectSection("")}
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
                    onClick={() => selectSection(id)}
                    className={`relative inline-flex items-center rounded-md px-3 py-2 text-sm transition-colors duration-75 ${
                      isActive
                        ? "font-medium text-ink-primary"
                        : "text-ink-secondary hover:text-ink-primary"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-rail"
                        aria-hidden="true"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                        className="absolute inset-x-3 -bottom-[14px] h-[2px] rounded-full bg-accent"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setCvOpen((prev) => !prev);
              }}
              aria-expanded={cvOpen}
              aria-haspopup="dialog"
              className={`group inline-flex min-h-[38px] items-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-medium transition-colors duration-75 ${
                cvOpen
                  ? "border-accent/70 bg-accent/10 text-ink-primary"
                  : "border-hairline-strong bg-surface text-ink-primary hover:border-ink-muted hover:bg-surface-raised"
              }`}
            >
              <FileText
                aria-hidden="true"
                className="h-3.5 w-3.5 text-accent"
              />
              <span>View CV</span>
              <span className="hidden font-mono text-[10px] text-ink-muted sm:inline">
                EN/FR
              </span>
            </button>

            <button
              type="button"
              className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-md border border-hairline bg-surface text-ink-secondary transition-colors duration-75 hover:border-hairline-strong hover:text-ink-primary md:hidden"
              onClick={() => {
                setCvOpen(false);
                setMenuOpen((prev) => !prev);
              }}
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

        {/* Discreet GPU-scaled reading progress indicator */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: prefersReducedMotion ? scrollYProgress : progressScale }}
          className="h-[2px] w-full origin-left bg-gradient-to-r from-accent via-accent-signal to-success/80"
        />

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-navigation"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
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
                        onClick={() => selectSection(id)}
                        className={`flex min-h-[44px] items-center justify-between rounded-md px-3 text-sm transition-colors duration-75 ${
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
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <CvPreviewPopover open={cvOpen} onClose={() => setCvOpen(false)} />
    </>
  );
}
