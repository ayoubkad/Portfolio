import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";
import { PROJECT_CATEGORIES, PROJECTS } from "../data/portfolioData";
import ProjectDialog from "./ProjectDialog";
import ProjectSource from "./ProjectSource";

function countFor(category) {
  if (category === "All") return PROJECTS.length;
  return PROJECTS.filter((project) => project.categories.includes(category)).length;
}

const EASE = [0.22, 1, 0.36, 1];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [filterMessage, setFilterMessage] = useState("");
  const prefersReducedMotion = useReducedMotion();

  const categoryCounts = useMemo(() => {
    const counts = {};
    PROJECT_CATEGORIES.forEach((category) => {
      counts[category] = countFor(category);
    });
    return counts;
  }, []);

  const selectCategory = (category) => {
    setActiveCategory(category);
    const count = countFor(category);
    const noun = count === 1 ? "project" : "projects";
    setFilterMessage(
      category === "All"
        ? `Showing all ${count} projects.`
        : `Showing ${count} ${category} ${noun}.`
    );
  };

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((project) =>
      project.categories.includes(activeCategory)
    );
  }, [activeCategory]);

  const handleCardPointerMove = (event) => {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--mx",
      `${event.clientX - rect.left}px`
    );
    event.currentTarget.style.setProperty(
      "--my",
      `${event.clientY - rect.top}px`
    );
  };

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-hairline py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.48, ease: EASE }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs text-ink-muted">
            <span className="text-accent">04</span> / Selected Projects
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-3xl">
            Systems built across backend architecture, DevOps, and applied AI.
          </h2>
        </motion.div>

        {/* Category filter bar */}
        <p className="visually-hidden" aria-live="polite">
          {filterMessage}
        </p>
        <div
          role="group"
          aria-label="Filter projects by discipline"
          className="mt-7 flex flex-wrap gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                aria-controls="project-results"
                aria-label={`${category}, ${categoryCounts[category]} ${
                  categoryCounts[category] === 1 ? "project" : "projects"
                }`}
                onClick={() => selectCategory(category)}
                className={`relative inline-flex min-h-[38px] items-center gap-2 rounded-md border px-3.5 py-1.5 text-xs font-medium transition-colors duration-75 ${
                  isActive
                    ? "border-accent/70 text-ink-primary"
                    : "border-hairline bg-surface text-ink-secondary hover:border-hairline-strong hover:text-ink-primary"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-bg"
                    aria-hidden="true"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 34 }
                    }
                    className="absolute inset-0 z-0 rounded-[5px] bg-accent/15"
                  />
                )}
                <span className="relative z-10">{category}</span>
                <span
                  className={`relative z-10 font-mono text-[11px] tabular-nums ${
                    isActive ? "text-accent" : "text-ink-muted"
                  }`}
                >
                  {categoryCounts[category]}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div
          id="project-results"
          layout
          className="mt-8 grid gap-5 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isFeaturedWide =
                activeCategory === "All" &&
                filteredProjects.length % 2 === 1 &&
                index === 0;

              return (
                <motion.article
                  key={project.id}
                  layout={!prefersReducedMotion}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 12, scale: 0.985 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.97 }
                  }
                  transition={{ duration: 0.3, ease: EASE }}
                  onPointerMove={handleCardPointerMove}
                  className={`spotlight-card group flex h-full flex-col justify-between overflow-hidden rounded-xl ${
                    isFeaturedWide ? "md:col-span-2" : ""
                  }`}
                >
                  {isFeaturedWide ? (
                    <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline/80 pb-3.5">
                          <span className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] text-accent">
                              {project.primaryCategory} · Featured Case Study
                            </span>
                            {project.collaboration && (
                              <span className="rounded border border-hairline-strong bg-canvas px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-secondary">
                                {project.collaboration}
                              </span>
                            )}
                          </span>
                          <span className="font-mono text-xs tabular-nums text-ink-muted">
                            {project.period}
                          </span>
                        </div>

                        <div className="mt-5 grid gap-6 md:grid-cols-[1.02fr_0.98fr] md:items-center">
                          <div>
                            <h3 className="text-xl font-semibold tracking-tight text-ink-primary sm:text-2xl">
                              {project.title}
                            </h3>
                            <p className="mt-1 font-mono text-xs text-ink-muted">
                              {project.subtitle}
                            </p>
                            <p className="mt-3.5 text-sm leading-relaxed text-ink-secondary">
                              {project.summary}
                            </p>
                            <ul className="mt-5 flex flex-wrap gap-1.5">
                              {project.tags.map((tag) => (
                                <li
                                  key={tag}
                                  className="rounded border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                                >
                                  {tag}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            aria-label={`Open interactive architecture for ${project.title}`}
                            className="block w-full overflow-hidden rounded-lg border border-hairline bg-canvas text-left transition-colors hover:border-accent/60"
                          >
                            <div className="aspect-[16/9] w-full overflow-hidden">
                              <img
                                src={project.image}
                                alt={project.imageAlt}
                                width={project.imageWidth}
                                height={project.imageHeight}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                              />
                            </div>
                          </button>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline/80 pt-4 text-xs">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          aria-label={`Inspect architecture for ${project.title}`}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-hairline-strong bg-canvas px-3 py-1.5 font-medium text-ink-primary transition-colors duration-75 hover:border-accent/60 hover:bg-surface-raised"
                        >
                          <SlidersHorizontal
                            aria-hidden="true"
                            className="h-3.5 w-3.5 text-accent"
                          />
                          <span>Interactive Architecture</span>
                        </button>

                        <ProjectSource project={project} />
                      </div>
                    </div>
                  ) : (
                    <div className="relative z-10 flex h-full flex-col justify-between">
                      <div>
                        {/* 16:9 visual header with explicit dimensions (CLS = 0) */}
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          aria-label={`Open architecture details for ${project.title}`}
                          className="block w-full overflow-hidden border-b border-hairline bg-canvas text-left"
                        >
                          <div className="aspect-[16/9] w-full overflow-hidden">
                            <img
                              src={project.image}
                              alt={project.imageAlt}
                              width={project.imageWidth}
                              height={project.imageHeight}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                            />
                          </div>
                        </button>

                        <div className="p-5 sm:p-6">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[11px] text-accent">
                                {project.primaryCategory}
                              </span>
                              {project.collaboration && (
                                <span className="rounded border border-hairline-strong bg-canvas px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-secondary">
                                  {project.collaboration}
                                </span>
                              )}
                            </span>
                            <span className="font-mono text-xs tabular-nums text-ink-muted">
                              {project.period}
                            </span>
                          </div>

                          <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink-primary">
                            {project.title}
                          </h3>
                          <p className="mt-1 font-mono text-xs text-ink-muted">
                            {project.subtitle}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                            {project.summary}
                          </p>

                          <ul className="mt-4 flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => (
                              <li
                                key={tag}
                                className="rounded border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                              >
                                {tag}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline/80 px-5 py-4 text-xs sm:px-6">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          aria-label={`Inspect architecture for ${project.title}`}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-hairline-strong bg-canvas px-3 py-1.5 font-medium text-ink-primary transition-colors duration-75 hover:border-accent/60 hover:bg-surface-raised"
                        >
                          <SlidersHorizontal
                            aria-hidden="true"
                            className="h-3.5 w-3.5 text-accent"
                          />
                          <span>Architecture</span>
                        </button>

                        <ProjectSource project={project} />
                      </div>
                    </div>
                  )}
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
