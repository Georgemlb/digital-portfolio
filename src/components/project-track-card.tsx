import Link from "next/link";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { ProjectArchitectureDiagram } from "@/components/project-architecture-diagram";
import { SpotlightCard } from "@/components/spotlight-card";

interface ProjectTrackCardProps {
  project: Project;
}

export function ProjectTrackCard({ project }: ProjectTrackCardProps) {
  const isLive = project.status.toLowerCase() === "live";

  return (
    <SpotlightCard as="article" className="p-6 sm:p-8">
      {/* Top Status + Links Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-subtle pb-4">
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-fg">
            <span
              className={`size-2 rounded-full ${
                isLive ? "bg-status-live" : "bg-muted"
              }`}
              aria-hidden="true"
            />
            {project.status}
          </span>
          <span className="text-muted" aria-hidden="true">
            ·
          </span>
          <span className="text-muted">{project.year}</span>
        </div>

        <div className="flex items-center gap-2">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="group inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-subtle bg-canvas/50 px-2.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent/45 hover:text-fg"
            >
              <Code2
                className="size-3.5 transition-colors group-hover:text-accent"
                aria-hidden="true"
              />
              <span>Code</span>
            </a>
          )}
          {project.links.live && (
            <a
              href={project.links.live}
              target={project.links.live.startsWith("/") ? undefined : "_blank"}
              rel={
                project.links.live.startsWith("/")
                  ? undefined
                  : "noopener noreferrer"
              }
              aria-label={`${project.title} live demo`}
              className="group inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-subtle bg-canvas/50 px-2.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent/45 hover:text-fg"
            >
              <span>Live</span>
              <ExternalLink
                className="size-3.5 transition-colors group-hover:text-accent"
                aria-hidden="true"
              />
            </a>
          )}
        </div>
      </div>

      {/* Main Editorial Body */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <Link
            href={`/projects/${project.slug}`}
            className="group inline-block"
          >
            <h3 className="inline-flex items-center gap-2 text-xl font-semibold tracking-tight text-fg transition-colors group-hover:text-accent sm:text-2xl">
              <span>{project.title}</span>
              <ArrowUpRight
                className="size-4 shrink-0 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </h3>
            <p className="mt-1 text-xs font-medium text-muted sm:text-sm">
              {project.tagline}
            </p>
          </Link>

          <p className="mt-3 text-sm leading-relaxed text-muted">
            {project.summary}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-subtle bg-canvas/60 px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-accent/35 hover:text-fg"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5">
            <Link
              href={`/projects/${project.slug}`}
              className="group inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-subtle bg-card-elevated px-3.5 py-2 text-xs font-semibold text-fg transition-colors hover:border-accent/50 hover:text-accent"
            >
              <span>Read Case Study</span>
              <ArrowUpRight
                className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <ProjectArchitectureDiagram slug={project.slug} variant="compact" />

          <div className="grid grid-cols-3 divide-x divide-subtle border-t border-subtle pt-4">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="px-3 first:pl-0 last:pr-0">
                <div className="font-mono text-sm font-semibold text-fg">
                  {metric.value}
                </div>
                <div className="mt-0.5 truncate text-[11px] text-muted">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
