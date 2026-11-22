import { EXPERIENCE } from "../data/portfolioData";

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-hairline py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <div className="reveal max-w-2xl" data-reveal>
          <p className="font-mono text-xs text-ink-muted">
            <span className="text-accent">02</span> / Experience &amp; Leadership
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-3xl">
            Production internship work and technical community leadership.
          </h2>
        </div>

        <ol className="mt-10 space-y-5">
          {EXPERIENCE.map((item, index) => (
            <li
              key={`${item.org}-${item.role}`}
              className="reveal rounded-xl border border-hairline bg-surface p-6 transition-colors hover:border-hairline-strong sm:p-7"
              data-reveal
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="grid gap-6 md:grid-cols-[200px_1fr]">
                {/* Left metadata rail */}
                <div className="space-y-1">
                  <p className="font-mono text-xs font-medium tabular-nums text-ink-primary">
                    {item.period}
                  </p>
                  <p className="font-mono text-xs text-accent">
                    {item.duration}
                  </p>
                  <p className="font-mono text-xs text-ink-muted">
                    {item.location}
                  </p>
                </div>

                {/* Right detail body */}
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-ink-primary">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-ink-secondary">
                    {item.org}
                  </p>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-hairline-strong"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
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
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
