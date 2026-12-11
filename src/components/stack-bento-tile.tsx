import { stackLayers } from "@/data/portfolio";
import { TechLogo } from "@/components/tech-logos";

export function StackBentoTile() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="bento-card scroll-mt-24 rounded-3xl p-6 sm:p-8"
    >
      <div>
        <span className="font-mono text-xs uppercase tracking-wider text-accent">
          Stack
        </span>
        <h2
          id="stack-heading"
          className="mt-1 text-xl font-semibold tracking-tight text-fg sm:text-2xl"
        >
          Technologies &amp; Tooling
        </h2>
      </div>

      <div className="mt-6 grid grid-cols-1 divide-y divide-subtle border-t border-subtle pt-6 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {stackLayers.map((layer) => (
          <div
            key={layer.id}
            className="py-5 first:pt-0 last:pb-0 lg:px-6 lg:py-0 lg:first:pl-0 lg:last:pr-0"
          >
            <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-fg">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-accent-vivid"
              />
              <span>{layer.label}</span>
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              {layer.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {layer.technologies.map((tech) => (
                <span
                  key={tech}
                  className="group inline-flex items-center gap-2 rounded-lg border border-subtle bg-canvas/60 px-2.5 py-1.5 text-xs font-medium text-fg transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-accent/45 hover:bg-accent-soft/40"
                >
                  <TechLogo
                    name={tech}
                    className="size-3.5 shrink-0 text-muted transition-transform duration-200 ease-out group-hover:scale-110 group-hover:-rotate-3 group-hover:text-accent"
                  />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
