import { useMemo, useState } from "react";
import { ArrowUpRight, Github, SlidersHorizontal } from "lucide-react";
import { PROJECT_CATEGORIES, PROJECTS } from "../data/portfolioData";
import ProjectDialog from "./ProjectDialog";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const categoryCounts = useMemo(() => {
    const counts = { All: PROJECTS.length };
    PROJECT_CATEGORIES.slice(1).forEach((category) => {
      counts[category] = PROJECTS.filter((project) =>
        project.categories.includes(category)
      ).length;
    });
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((project) =>
      project.categories.includes(activeCategory)
    );
  }, [activeCategory]);

  const handleCardPointerMove = (event) => {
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
        <div className="reveal max-w-2xl" data-reveal>
          <p className="font-mono text-xs text-ink-muted">
            <span className="text-accent">04</span> / Selected Projects
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-3xl">
            Systems built across backend architecture, DevOps, and applied AI.
          </h2>
        </div>

        {/* Category filter bar */}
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
                onClick={() => setActiveCategory(category)}
                className={`inline-flex min-h-[38px] items-center gap-2 rounded-md border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-accent bg-accent/10 text-ink-primary"
                    : "border-hairline bg-surface text-ink-secondary hover:border-hairline-strong hover:text-ink-primary"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive ? "text-accent" : "text-ink-muted"
                  }`}
                >
                  {categoryCounts[category]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {filteredProjects.map((project, index) => {
            const isFeaturedWide =
              activeCategory === "All" &&
              filteredProjects.length % 2 === 1 &&
              index === 0;

            return (
              <article
                key={project.id}
                onPointerMove={handleCardPointerMove}
                className={`spotlight-card flex h-full flex-col justify-between rounded-xl p-6 ${
                  isFeaturedWide ? "md:col-span-2" : ""
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline/80 pb-3.5">
                    <span className="font-mono text-[11px] text-accent">
                      {project.primaryCategory}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-ink-muted">
                      {project.period}
                    </span>
                  </div>

                  <div
                    className={
                      isFeaturedWide
                        ? "mt-4 grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-start"
                        : "mt-4"
                    }
                  >
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-ink-primary">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-ink-muted">
                        {project.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                        {project.summary}
                      </p>
                    </div>

                    <div className={isFeaturedWide ? "md:pt-1" : "mt-5"}>
                      {isFeaturedWide && (
                        <p className="mb-2.5 font-mono text-[11px] text-ink-muted">
                          Core Stack
                        </p>
                      )}
                      <ul className="flex flex-wrap gap-1.5">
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
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline/80 pt-4 text-xs">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect architecture for ${project.title}`}
                    className="group inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-hairline-strong bg-canvas px-3 py-1.5 font-medium text-ink-primary transition-colors hover:border-accent/60 hover:bg-surface-raised"
                  >
                    <SlidersHorizontal
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-accent"
                    />
                    <span>Architecture</span>
                  </button>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${
                      project.githubStatus === "placeholder"
                        ? "GitHub profile for"
                        : "Source code on GitHub for"
                    } ${project.title}`}
                    className="group inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs text-ink-secondary transition-colors hover:text-ink-primary"
                  >
                    <Github aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>
                      {project.githubStatus === "placeholder"
                        ? project.githubLabel || "GitHub (Private)"
                        : "GitHub"}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="arrow-shift arrow-shift-ne h-3.5 w-3.5 text-ink-muted group-hover:text-ink-primary"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
