import Link from "next/link";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import type { LayerId, Project } from "@/data/portfolio";
import { ProjectArchitectureDiagram } from "@/components/project-architecture-diagram";
import { SpotlightCard } from "@/components/spotlight-card";

const accentDotMap: Record<LayerId, string> = {
  frontend: "bg-accent-vivid",
  api: "bg-accent-amber",
  data: "bg-accent-coral",
};

interface ProjectTrackCardProps {
  project: Project;
  index: number;
}

export function ProjectTrackCard({ project, index }: ProjectTrackCardProps) {
  return (
    <SpotlightCard as="article" className="p-6 sm:p-7">
      {/* Top Milestone Track Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-subtle pb-4">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-semibold text-accent">
            0{index + 1}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-subtle bg-card-elevated px-2.5 py-0.5 font-mono text-[11px] font-medium text-fg">
            <span
              className={`size-1.5 rounded-full ${accentDotMap[project.accent]}`}
              aria-hidden="true"
            />
            {project.status}
          </span>
          <span className="font-mono text-xs text-muted">{project.year}</span>
        </div>

        {/* Milestone Track (compact wrap on mobile, connected rail on sm+) */}
        <div
          aria-label="Project milestones"
          className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-2"
        >
          {project.milestones.map((milestone, mIdx) => (
            <div key={milestone.label} className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span
                  className={`size-2 rounded-full ${
                    mIdx === project.milestones.length - 1
                      ? "bg-accent-vivid"
                      : "border border-accent bg-card"
                  }`}
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] text-fg">
                  {milestone.label}
                </span>
                <span className="font-mono text-[10px] text-muted">
                  ({milestone.date})
                </span>
              </div>
              {mIdx < project.milestones.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden h-px w-5 bg-accent/50 sm:inline-block"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Editorial Body */}
      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <Link
            href={`/projects/${project.slug}`}
            className="group inline-block"
          >
            <h3 className="inline-flex items-center gap-2 text-xl font-semibold tracking-tight text-fg group-hover:underline sm:text-2xl">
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
                className="rounded-md border border-subtle bg-card-elevated px-2.5 py-1 font-mono text-[11px] text-fg/90"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-5">
          <ProjectArchitectureDiagram slug={project.slug} variant="compact" />

          <div className="grid grid-cols-3 gap-2">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-subtle bg-card-elevated/70 px-3 py-2.5"
              >
                <div className="font-mono text-sm font-semibold text-fg">
                  {metric.value}
                </div>
                <div className="mt-0.5 truncate text-[11px] text-muted">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3">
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

            <div className="flex items-center gap-2">
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  className="inline-flex size-10 items-center justify-center rounded-xl border border-subtle text-muted transition-colors hover:border-accent/50 hover:text-fg"
                >
                  <Code2 className="size-4" aria-hidden="true" />
                </a>
              )}
              {project.links.live && (
                <a
                  href={project.links.live}
                  target={
                    project.links.live.startsWith("/") ? undefined : "_blank"
                  }
                  rel={
                    project.links.live.startsWith("/")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  aria-label={`${project.title} live demo`}
                  className="inline-flex size-10 items-center justify-center rounded-xl border border-subtle text-muted transition-colors hover:border-accent/50 hover:text-fg"
                >
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
