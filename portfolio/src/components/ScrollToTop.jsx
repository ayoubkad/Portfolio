import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => {
        const prefersReduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        window.scrollTo({
          top: 0,
          behavior: prefersReduced ? "auto" : "smooth",
        });
      }}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-30 inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline-strong bg-surface/95 text-ink-secondary backdrop-blur-md transition-colors hover:border-accent/60 hover:text-ink-primary"
    >
      <ArrowUp aria-hidden="true" className="h-4 w-4" />
    </button>
  );
}
