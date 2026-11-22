import { useCallback, useEffect, useId, useRef } from "react";
import { ArrowUpRight, Github, Layers, Scale, X } from "lucide-react";

let cachedDisplayTransitionSupport;

// Reliably probe discrete display transition support (handles Firefox 129+ bug 1882408)
function canTransitionDisplay() {
  if (cachedDisplayTransitionSupport !== undefined) {
    return cachedDisplayTransitionSupport;
  }
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }

  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  window.getComputedStyle(probe).display;
  probe.style.display = "none";
  cachedDisplayTransitionSupport =
    window.getComputedStyle(probe).display === "block";
  probe.remove();
  return cachedDisplayTransitionSupport;
}

function supportsTopLayerExit() {
  return (
    typeof window !== "undefined" &&
    Boolean(window.CSS?.supports?.("overlay", "auto")) &&
    canTransitionDisplay()
  );
}

export default function ProjectDialog({ project, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const isClosingRef = useRef(false);

  const closeWithTransition = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open || isClosingRef.current) return;

    if (!supportsTopLayerExit()) {
      isClosingRef.current = true;
      dialog.setAttribute("data-closing", "");
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((animation) => animation.finished)),
          new Promise((resolve) => window.setTimeout(resolve, 400)),
        ]);
      }
      if (!dialog.hasAttribute("data-closing")) {
        isClosingRef.current = false;
        return;
      }
      dialog.removeAttribute("data-closing");
      isClosingRef.current = false;
    }

    dialog.close();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.removeAttribute("data-closing");
      isClosingRef.current = false;
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => {
      dialog.returnValue = "";
      dialog.removeAttribute("data-closing");
      isClosingRef.current = false;
      onClose();
    };

    // Route native close requests (Esc, closedby light dismiss) through exit helper
    const handleCancel = (event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        closeWithTransition();
      }
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("cancel", handleCancel);

    // Fallback light-dismiss for browsers without HTMLDialogElement.prototype.closedBy (e.g. Safari)
    let cleanupBackdropFallback;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (event) => {
        const rect = dialog.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };

      let pressedOutside = false;
      const onPointerDown = (event) => {
        pressedOutside = isOutside(event);
      };
      const onPointerUp = (event) => {
        if (pressedOutside && isOutside(event)) {
          closeWithTransition();
        }
        pressedOutside = false;
      };

      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      cleanupBackdropFallback = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("cancel", handleCancel);
      if (cleanupBackdropFallback) cleanupBackdropFallback();
    };
  }, [closeWithTransition, onClose]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      className="project-dialog"
    >
      {project ? (
        <>
          <div className="flex items-start justify-between gap-4 border-b border-hairline px-6 py-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
                <span className="text-accent">{project.primaryCategory}</span>
                <span aria-hidden="true">/</span>
                <span className="tabular-nums">{project.period}</span>
              </div>
              <h2
                id={titleId}
                className="mt-1.5 text-xl font-semibold tracking-tight text-ink-primary sm:text-2xl"
              >
                {project.title}
              </h2>
              <p className="mt-0.5 text-sm text-ink-secondary">
                {project.subtitle}
              </p>
            </div>

            <button
              type="button"
              autoFocus
              onClick={closeWithTransition}
              aria-label="Close project details"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-hairline bg-canvas text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink-primary"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-4">
            <p className="text-sm leading-relaxed text-ink-secondary">
              {project.summary}
            </p>

            <div>
              <h3 className="flex items-center gap-2 font-mono text-xs font-medium text-ink-primary">
                <Layers aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
                Architecture Highlights
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-ink-secondary">
                {project.architectureHighlights.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="flex items-center gap-2 font-mono text-xs font-medium text-ink-primary">
                <Scale aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
                Key Engineering Trade-offs
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-ink-secondary">
                {project.engineeringTradeoffs.map((point) => (
                  <li
                    key={point}
                    className="rounded-lg border border-hairline bg-canvas/70 px-3.5 py-2.5 text-sm leading-relaxed text-ink-secondary"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-medium text-ink-muted">
                Stack &amp; Tooling
              </h3>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-canvas/50 px-6 py-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[40px] items-center gap-2 rounded-md bg-ink-primary px-4 py-2 text-sm font-medium text-canvas transition-colors hover:bg-white"
            >
              <Github aria-hidden="true" className="h-4 w-4" />
              <span>
                {project.githubStatus === "placeholder"
                  ? project.githubLabel || "GitHub Profile (Private Repo)"
                  : "View Source on GitHub"}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="arrow-shift arrow-shift-ne h-4 w-4"
              />
            </a>

            <button
              type="button"
              onClick={closeWithTransition}
              className="inline-flex min-h-[40px] items-center rounded-md border border-hairline-strong bg-surface px-4 py-2 text-sm font-medium text-ink-secondary transition-colors hover:border-ink-muted hover:text-ink-primary"
            >
              Close
            </button>
          </div>
        </>
      ) : null}
    </dialog>
  );
}
