import { TECH_STACK } from "../data/portfolioData";

export default function TechStack() {
  return (
    <section
      id="stack"
      className="scroll-mt-20 border-b border-hairline py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <div className="reveal max-w-2xl" data-reveal>
          <p className="font-mono text-xs text-ink-muted">
            <span className="text-accent">03</span> / Tech Stack
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-3xl">
            Balanced tooling across backend code, delivery pipelines, and data.
          </h2>
        </div>

        <div
          className="reveal mt-10 grid grid-cols-1 divide-y divide-hairline overflow-hidden rounded-xl border border-hairline bg-surface lg:grid-cols-3 lg:divide-x lg:divide-y-0"
          data-reveal
        >
          {TECH_STACK.map((column) => (
            <div key={column.category} className="flex flex-col p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold tracking-tight text-ink-primary">
                  {column.category}
                </h3>
                <span className="font-mono text-xs tabular-nums text-ink-muted">
                  {column.index}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                {column.focus}
              </p>

              <ul className="mt-5 divide-y divide-hairline/70 border-t border-hairline">
                {column.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-baseline justify-between gap-2 py-2.5"
                  >
                    <span className="shrink-0 font-mono text-xs font-medium text-ink-primary">
                      {item.name}
                    </span>
                    <span className="truncate text-right text-[11px] text-ink-muted">
                      {item.note}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
