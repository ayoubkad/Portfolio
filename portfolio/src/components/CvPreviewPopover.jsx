import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail, X } from "lucide-react";
import { CV_PREVIEWS } from "../data/portfolioData";

export default function CvPreviewPopover({ open, onClose }) {
  const panelRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    const handlePointerDown = (event) => {
      if (panelRef.current && !panelRef.current.contains(event.target)) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-label="Resume previews (English and French)"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-4 top-[72px] z-50 w-[min(420px,calc(100vw-2rem))] rounded-xl border border-hairline-strong bg-surface/95 p-4 shadow-dialog backdrop-blur-xl sm:right-6"
        >
          <div className="mb-3 flex items-center justify-between gap-2 border-b border-hairline pb-2.5">
            <div>
              <p className="font-mono text-[11px] font-medium text-accent">
                Curriculum Vitae
              </p>
              <p className="text-xs text-ink-secondary">
                Choose English or French PDF resume
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-hairline bg-canvas text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink-primary"
            >
              <X aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {CV_PREVIEWS.map((cv) => (
              <a
                key={cv.id}
                href={cv.href}
                target={cv.external ? "_blank" : undefined}
                rel={cv.external ? "noopener noreferrer" : undefined}
                onClick={onClose}
                className="group flex flex-col overflow-hidden rounded-lg border border-hairline bg-canvas transition-colors hover:border-accent/60"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-hairline bg-canvas">
                  <img
                    src={cv.preview}
                    alt={cv.alt}
                    width={cv.width}
                    height={cv.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-2.5">
                  <div>
                    <p className="text-xs font-semibold text-ink-primary">
                      {cv.label}
                    </p>
                    <p className="font-mono text-[10px] text-ink-muted">
                      {cv.format}
                    </p>
                  </div>
                  <span className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-accent">
                    <span>{cv.cta}</span>
                    {cv.external ? (
                      <ArrowUpRight
                        aria-hidden="true"
                        className="arrow-shift arrow-shift-ne h-3 w-3"
                      />
                    ) : (
                      <Mail aria-hidden="true" className="h-3 w-3" />
                    )}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
