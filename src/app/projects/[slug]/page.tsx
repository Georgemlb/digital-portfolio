import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Layers,
} from "lucide-react";
import { projects } from "@/data/portfolio";
import { ProjectArchitectureDiagram } from "@/components/project-architecture-diagram";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) {
    notFound();
  }

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Link
        href="/"
        className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-subtle bg-card px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:border-subtle-strong hover:text-fg"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        <span>Back to Portfolio</span>
      </Link>

      {/* Header Bento */}
      <header className="bento-card relative mt-6 overflow-hidden rounded-3xl p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-accent-vivid/60 via-accent-vivid/20 to-transparent"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-subtle bg-card-elevated px-3 py-1 font-mono text-xs font-medium text-fg">
              {project.status}
            </span>
            <span className="font-mono text-xs text-muted">{project.year}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-subtle bg-card-elevated px-3.5 py-2 text-xs font-medium text-fg transition-colors hover:border-subtle-strong"
              >
                <Code2 className="size-3.5" aria-hidden="true" />
                <span>Source Code</span>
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
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-fg px-3.5 py-2 text-xs font-medium text-canvas transition-opacity hover:opacity-90"
              >
                <ExternalLink className="size-3.5" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>

        <h1 className="mt-5 text-3xl font-bold tracking-tight text-fg sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-2 text-base font-medium text-muted sm:text-lg">
          {project.tagline}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-subtle bg-card-elevated px-2.5 py-1 font-mono text-xs text-fg"
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      {/* Key Metrics */}
      <section
        aria-label="Project metrics"
        className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        {project.metrics.map((metric) => (
          <div
            key={metric.label}
            className="bento-card relative overflow-hidden rounded-2xl p-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-accent-vivid/40 via-transparent to-transparent"
            />
            <div className="font-mono text-2xl font-bold text-fg">
              {metric.value}
            </div>
            <div className="mt-1 text-xs text-muted">{metric.label}</div>
          </div>
        ))}
      </section>

      {/* Case Study Sections */}
      <div className="relative mt-6 space-y-5 pl-6 sm:pl-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 bottom-4 left-1.5 w-[2px] rounded-full bg-gradient-to-b from-accent-vivid via-accent/60 to-subtle sm:left-2.5"
        />
        <section className="bento-card relative rounded-3xl p-6 sm:p-8">
          <span
            aria-hidden="true"
            className="timeline-bead-active pointer-events-none absolute top-7 -left-[23px] z-10 size-3 rounded-full border-2 border-accent-vivid bg-accent-vivid sm:-left-[31px]"
          />
          <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
            01 // Context
          </span>
          <h2 className="mt-1 text-lg font-semibold tracking-tight text-fg">
            Problem Statement
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {project.caseStudy.problem}
          </p>
        </section>

        <section className="bento-card relative rounded-3xl p-6 sm:p-8">
          <span
            aria-hidden="true"
            className="timeline-bead-active pointer-events-none absolute top-7 -left-[23px] z-10 size-3 rounded-full border-2 border-accent-vivid bg-accent-vivid sm:-left-[31px]"
          />
          <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
            02 // Implementation
          </span>
          <div className="mt-1 flex items-center gap-2">
            <Layers className="size-4 text-accent" aria-hidden="true" />
            <h2 className="text-lg font-semibold tracking-tight text-fg">
              System Architecture
            </h2>
          </div>

          <div className="mt-4">
            <ProjectArchitectureDiagram
              slug={project.slug}
              variant="detailed"
            />
          </div>

          <ul className="mt-5 space-y-3">
            {project.caseStudy.architecture.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
              >
                <CheckCircle2
                  className="mt-0.5 size-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bento-card relative rounded-3xl p-6 sm:p-8">
          <span
            aria-hidden="true"
            className="timeline-bead-active pointer-events-none absolute top-7 -left-[23px] z-10 size-3 rounded-full border-2 border-accent-vivid bg-accent-vivid sm:-left-[31px]"
          />
          <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
            03 // Trade-offs
          </span>
          <h2 className="mt-1 text-lg font-semibold tracking-tight text-fg">
            Key Engineering Decisions
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {project.caseStudy.decisions.map((decision) => (
              <div
                key={decision.title}
                className="rounded-2xl border border-subtle bg-card-elevated/60 p-4"
              >
                <h3 className="text-sm font-semibold text-fg">
                  {decision.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                  {decision.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bento-card relative rounded-3xl p-6 sm:p-8">
          <span
            aria-hidden="true"
            className="timeline-bead-active pointer-events-none absolute top-7 -left-[23px] z-10 size-3 rounded-full border-2 border-accent-vivid bg-accent-vivid sm:-left-[31px]"
          />
          <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
            04 // Impact
          </span>
          <h2 className="mt-1 text-lg font-semibold tracking-tight text-fg">
            Outcome
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {project.caseStudy.outcome}
          </p>
        </section>
      </div>

      {/* Next Project */}
      <div className="mt-8">
        <Link
          href={`/projects/${nextProject.slug}`}
          className="bento-card group flex items-center justify-between rounded-3xl p-6 transition-colors"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-muted">
              Next Case Study
            </span>
            <div className="mt-1 text-lg font-semibold text-fg group-hover:underline">
              {nextProject.title}
            </div>
            <p className="text-xs text-muted">{nextProject.tagline}</p>
          </div>
          <ArrowRight
            className="size-5 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-fg"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
