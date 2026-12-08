import Link from "next/link";
import { ArrowUpRight, Briefcase, Code2, ExternalLink } from "lucide-react";
import { experience, profile, projects, type LayerId } from "@/data/portfolio";
import { HeroIdentityTile } from "@/components/hero-identity-tile";
import { HeroSignalTile } from "@/components/hero-signal-tile";
import { LiveClockTile } from "@/components/live-clock-tile";
import { StackBentoTile } from "@/components/stack-bento-tile";
import { TiltCard } from "@/components/tilt-card";
import { ContactTile } from "@/components/contact-tile";
import { BentoReveal } from "@/components/bento-reveal";

const accentDotMap: Record<LayerId, string> = {
  frontend: "bg-accent-vivid",
  api: "bg-accent-amber",
  data: "bg-accent-coral",
};

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Row 1: Hero Identity + Interactive Signal Flow */}
        <div className="lg:col-span-7">
          <HeroIdentityTile />
        </div>
        <BentoReveal delay={0.05} className="lg:col-span-5">
          <HeroSignalTile />
        </BentoReveal>

        {/* Row 2: Live Status & Clock + Interactive Stack Grid */}
        <BentoReveal delay={0.08} className="lg:col-span-4">
          <LiveClockTile />
        </BentoReveal>
        <BentoReveal delay={0.12} className="lg:col-span-8">
          <StackBentoTile />
        </BentoReveal>

        {/* Row 3: Featured Projects */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="lg:col-span-12 pt-4"
        >
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2 px-1">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-muted">
                Selected Engineering Work
              </span>
              <h2
                id="projects-heading"
                className="mt-1 text-2xl font-semibold tracking-tight text-fg"
              >
                Featured Projects
              </h2>
            </div>
            <p className="text-xs text-muted">
              Click any project for architecture notes &amp; engineering decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
            {projects.map((project, idx) => (
              <BentoReveal key={project.slug} delay={0.05 * idx} className="flex">
              <TiltCard className="flex flex-1 flex-col">
                <div className="flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-subtle bg-card-elevated px-2.5 py-1 font-mono text-[11px] font-medium text-fg">
                        <span
                          className={`size-1.5 rounded-full ${accentDotMap[project.accent]}`}
                          aria-hidden="true"
                        />
                        {project.status}
                      </span>
                      <span className="font-mono text-xs text-muted">
                        {project.year}
                      </span>
                    </div>

                    <Link
                      href={`/projects/${project.slug}`}
                      className="group mt-4 block"
                    >
                      <h3 className="inline-flex items-center gap-1.5 text-xl font-semibold tracking-tight text-fg group-hover:underline">
                        <span>{project.title}</span>
                        <ArrowUpRight
                          className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                          aria-hidden="true"
                        />
                      </h3>
                      <p className="mt-1 text-xs font-medium text-muted">
                        {project.tagline}
                      </p>
                    </Link>

                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {project.summary}
                    </p>

                    <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-subtle bg-card-elevated/60 p-2.5">
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <div className="font-mono text-xs font-semibold text-fg">
                            {metric.value}
                          </div>
                          <div className="truncate text-[10px] text-muted">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-subtle bg-card-elevated px-2 py-0.5 font-mono text-[11px] text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between border-t border-subtle pt-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-fg hover:underline"
                      >
                        <span>Read Case Study</span>
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </Link>

                      <div className="flex items-center gap-2">
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="inline-flex size-7 items-center justify-center rounded-lg border border-subtle text-muted transition-colors hover:border-subtle-strong hover:text-fg"
                        >
                          <Code2 className="size-3.5" aria-hidden="true" />
                        </a>
                        {project.links.live && (
                          <a
                            href={project.links.live}
                            target={
                              project.links.live.startsWith("/")
                                ? undefined
                                : "_blank"
                            }
                            rel={
                              project.links.live.startsWith("/")
                                ? undefined
                                : "noopener noreferrer"
                            }
                            aria-label={`${project.title} live demo`}
                            className="inline-flex size-7 items-center justify-center rounded-lg border border-subtle text-muted transition-colors hover:border-subtle-strong hover:text-fg"
                          >
                            <ExternalLink className="size-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>
              </BentoReveal>
            ))}
          </div>
        </section>

        {/* Row 4: Experience Timeline + Contact Tile */}
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="bento-card rounded-3xl p-6 lg:col-span-7"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-muted">
                Background
              </span>
              <h2
                id="experience-heading"
                className="mt-1 text-xl font-semibold tracking-tight text-fg"
              >
                Experience &amp; Education
              </h2>
            </div>
            <Briefcase className="size-5 text-muted" aria-hidden="true" />
          </div>

          <ol className="mt-6 space-y-5 border-l border-subtle pl-5">
            {experience.map((item) => (
              <li key={`${item.role}-${item.period}`} className="relative">
                <span
                  className="absolute -left-[25px] top-1.5 size-2.5 rounded-full border-2 border-card bg-accent-vivid"
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-fg">
                    {item.role} ·{" "}
                    <span className="font-medium text-muted">
                      {item.organization}
                    </span>
                  </h3>
                  <span className="font-mono text-xs text-muted">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                  {item.impact}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {item.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-subtle bg-card-elevated px-2 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="lg:col-span-5">
          <ContactTile />
        </div>
      </div>

      <footer className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-subtle pt-6 text-xs text-muted sm:flex-row">
        <p>
          © 2026 {profile.name}. Built with Next.js, Motion &amp; Tailwind CSS.
        </p>
        <p className="font-mono">
          Edit content in <code className="text-fg">src/data/portfolio.ts</code>
        </p>
      </footer>
    </div>
  );
}
