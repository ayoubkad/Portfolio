import { useEffect, useRef, useState } from "react";
import { APPROACH_TABS, EDUCATION, LANGUAGES } from "../data/portfolioData";

export default function About() {
  const [activeTabId, setActiveTabId] = useState(APPROACH_TABS[0].id);
  const tabRefs = useRef([]);
  const panelRefs = useRef([]);

  // Sync hidden="until-found" and listen for find-in-page beforematch events
  useEffect(() => {
    const cleanups = [];

    APPROACH_TABS.forEach((tab, index) => {
      const panel = panelRefs.current[index];
      if (!panel) return;

      if (tab.id === activeTabId) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "until-found");
      }

      const handleBeforeMatch = () => {
        setActiveTabId(tab.id);
      };

      panel.addEventListener("beforematch", handleBeforeMatch);
      cleanups.push(() =>
        panel.removeEventListener("beforematch", handleBeforeMatch)
      );
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [activeTabId]);

  const handleTabKeyDown = (event, index) => {
    const count = APPROACH_TABS.length;
    let nextIndex = null;

    if (event.key === "ArrowRight") nextIndex = (index + 1) % count;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + count) % count;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = count - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveTabId(APPROACH_TABS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-hairline py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <div className="reveal max-w-2xl" data-reveal>
          <p className="font-mono text-xs text-ink-muted">
            <span className="text-accent">01</span> / About &amp; Approach
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-3xl">
            Software engineering depth paired with delivery discipline.
          </h2>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.08fr] lg:items-start">
          {/* Narrative, Education & Languages */}
          <div className="reveal space-y-8" data-reveal>
            <div className="space-y-4 text-[0.95rem] leading-relaxed text-ink-secondary">
              <p>
                I am a Computer Engineering student (
                <span lang="fr">Élève-ingénieur d&apos;État</span>) at FST
                Errachidia working at the intersection of backend software
                engineering and DevOps automation. My work ranges from
                transactional Spring Boot and FastAPI services to a C in-memory
                database engine and Dockerized multi-service deployments.
              </p>
              <p>
                Whether modeling ledger idempotency, writing binary disk
                persistence in C, or wiring GitHub Actions with CodeQL and
                Qodana, I care about systems that stay understandable under
                load, recover cleanly from failure, and ship through repeatable
                pipelines.
              </p>
            </div>

            {/* Education timeline */}
            <div>
              <h3 className="font-mono text-xs font-medium text-ink-muted">
                Education
              </h3>
              <ul className="mt-3 divide-y divide-hairline rounded-xl border border-hairline bg-surface">
                {EDUCATION.map((item) => (
                  <li
                    key={item.degree}
                    className="flex flex-col gap-1 px-4 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <div>
                      <p className="text-sm font-medium text-ink-primary">
                        {item.degree}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-secondary">
                        {item.institution} · {item.note}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-ink-muted">
                      {item.period}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Languages */}
            <div>
              <h3 className="font-mono text-xs font-medium text-ink-muted">
                Languages
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {LANGUAGES.map((lang) => (
                  <li
                    key={lang.name}
                    className="inline-flex items-center gap-2 rounded-md border border-hairline bg-surface px-3 py-1.5 text-xs"
                  >
                    <span className="font-medium text-ink-primary">
                      {lang.name}
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {lang.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive System & Delivery Inspector */}
          <div
            className="reveal overflow-hidden rounded-xl border border-hairline bg-surface"
            data-reveal
            style={{ transitionDelay: "80ms" }}
          >
            <div className="flex items-center justify-between border-b border-hairline px-4 py-3">
              <h3 className="font-mono text-xs font-medium text-ink-muted">
                How I build &amp; ship
              </h3>
              <span className="font-mono text-[11px] text-ink-muted">
                interactive view
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Engineering workflow perspective"
              className="flex overflow-x-auto border-b border-hairline px-2"
            >
              {APPROACH_TABS.map((tab, index) => {
                const isSelected = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveTabId(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className="arch-tab shrink-0 px-3.5 py-3 text-sm font-medium"
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Grid stack keeps hidden=until-found panels in the same cell without phantom gaps */}
            <div className="grid">
              {APPROACH_TABS.map((tab, index) => {
                const isSelected = tab.id === activeTabId;
                return (
                  <div
                    key={tab.id}
                    ref={(el) => {
                      panelRefs.current[index] = el;
                    }}
                    role="tabpanel"
                    aria-labelledby={`tab-${tab.id}`}
                    tabIndex={isSelected ? 0 : undefined}
                    className="col-start-1 row-start-1"
                  >
                    <div className="p-5">
                      <div className="rounded-md border border-hairline bg-canvas px-3 py-2 font-mono text-xs text-ink-secondary">
                        <span className="select-none text-accent">$ </span>
                        {tab.command}
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                        {tab.summary}
                      </p>

                      <ol className="mt-5 space-y-4">
                        {tab.layers.map((layer) => (
                          <li
                            key={layer.title}
                            className="rounded-lg border border-hairline bg-canvas/60 p-4"
                          >
                            <div className="flex items-baseline gap-2.5">
                              <span className="font-mono text-xs tabular-nums text-accent">
                                {layer.stage}
                              </span>
                              <h4 className="text-sm font-semibold text-ink-primary">
                                {layer.title}
                              </h4>
                            </div>
                            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                              {layer.detail}
                            </p>
                            <ul className="mt-3 flex flex-wrap gap-1.5">
                              {layer.tools.map((tool) => (
                                <li
                                  key={tool}
                                  className="rounded border border-hairline bg-surface px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                                >
                                  {tool}
                                </li>
                              ))}
                            </ul>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
