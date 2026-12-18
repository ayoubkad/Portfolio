import { motion, useReducedMotion } from "framer-motion";
import { Database, Server, Workflow } from "lucide-react";
import { TECH_STACK } from "../data/portfolioData";

const EASE = [0.22, 1, 0.36, 1];
const ICONS = {
  "01": Server,
  "02": Workflow,
  "03": Database,
};

export default function TechStack() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="stack"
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
            <span className="text-accent">03</span> / Tech Stack
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-3xl">
            Balanced tooling across backend code, delivery pipelines, and data.
          </h2>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mt-10 grid grid-cols-1 divide-y divide-hairline overflow-hidden rounded-xl border border-hairline bg-surface lg:grid-cols-3 lg:divide-x lg:divide-y-0"
        >
          {TECH_STACK.map((column) => {
            const Icon = ICONS[column.index] || Server;
            return (
              <div key={column.category} className="flex flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-hairline bg-canvas text-accent">
                      <Icon aria-hidden="true" className="h-4 w-4" />
                    </span>
                    <h3 className="text-base font-semibold tracking-tight text-ink-primary">
                      {column.category}
                    </h3>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-ink-muted">
                    {column.index}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">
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
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
