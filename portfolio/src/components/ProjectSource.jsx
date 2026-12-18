import { ArrowUpRight, Github, Lock } from "lucide-react";

export function isPrivateRepo(project) {
  return (
    project.githubStatus === "private" ||
    project.githubStatus === "placeholder" ||
    !project.github
  );
}

export default function ProjectSource({ project, variant = "inline", onPrivateClick }) {
  const isPrivate = isPrivateRepo(project);
  const label = isPrivate
    ? project.githubLabel || "Private repo (on request)"
    : variant === "button"
      ? "View Source on GitHub"
      : "GitHub";
  const iconClass = variant === "button" ? "h-4 w-4" : "h-3.5 w-3.5";
  const className =
    variant === "button"
      ? "group inline-flex min-h-[40px] items-center gap-2 rounded-md bg-ink-primary px-4 py-2 text-sm font-medium text-canvas transition-colors duration-75 hover:bg-white"
      : "group inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs text-ink-secondary transition-colors duration-75 hover:text-ink-primary";

  if (isPrivate) {
    return (
      <a
        href="#contact"
        onClick={onPrivateClick}
        aria-label={`${label} for ${project.title}. Opens the contact section.`}
        className={className}
      >
        <Lock aria-hidden="true" className={iconClass} />
        <span>{label}</span>
      </a>
    );
  }

  const teamSuffix = project.collaboration ? `, ${project.collaboration}` : "";

  return (
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Source code on GitHub for ${project.title}${teamSuffix}`}
      className={className}
    >
      <Github aria-hidden="true" className={iconClass} />
      <span>{label}</span>
      <ArrowUpRight
        aria-hidden="true"
        className={`arrow-shift arrow-shift-ne ${iconClass} text-ink-muted group-hover:text-ink-primary`}
      />
    </a>
  );
}
