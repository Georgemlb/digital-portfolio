import { experience } from "@/data/portfolio";

export function ExperienceAccordion() {
  return (
    <div className="mt-6 divide-y divide-subtle border-t border-subtle">
      {experience.map((item) => (
        <div
          key={`${item.role}-${item.period}`}
          className="-mx-2 grid grid-cols-1 gap-2 rounded-xl px-2 py-5 transition-colors first:pt-5 last:pb-0 hover:bg-card-elevated/35 md:grid-cols-12 md:gap-6"
        >
          <div className="md:col-span-3">
            <div className="font-mono text-xs font-medium text-accent">
              {item.period}
            </div>
            <div className="mt-0.5 text-xs text-muted">{item.location}</div>
          </div>

          <div className="md:col-span-9">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <h3 className="text-base font-semibold text-fg">{item.role}</h3>
              <span className="text-sm text-muted">@ {item.organization}</span>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-muted">
              {item.impact}
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {item.highlights.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-subtle bg-canvas/60 px-2.5 py-0.5 font-mono text-[11px] text-muted transition-colors hover:border-accent/35 hover:text-fg"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
