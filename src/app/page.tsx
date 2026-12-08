import Link from "next/link";
import { ArrowUpRight, Briefcase, Code2, ExternalLink } from "lucide-react";
import { profile, projects, type LayerId } from "@/data/portfolio";
import { HeroIdentityTile } from "@/components/hero-identity-tile";
import { HeroSignalTile } from "@/components/hero-signal-tile";
import { LiveClockTile } from "@/components/live-clock-tile";
import { StackBentoTile } from "@/components/stack-bento-tile";
import { TiltCard } from "@/components/tilt-card";
import { ContactTile } from "@/components/contact-tile";
import { BentoReveal } from "@/components/bento-reveal";
import { ExperienceAccordion } from "@/components/experience-accordion";

const accentDotMap: Record<LayerId, string> = {
  frontend: "bg-accent-vivid",
  api: "bg-accent-amber",
  data: "bg-accent-coral",
};

export default function HomePage() {
  return (
    <div className="relative overflow-x-clip">
      {/* Subtle receding perspective grid behind the hero (lokkeestudios-inspired) */}
      <div
        aria-hidden="true"
        className="hero-perspective-grid pointer-events-none absolute inset-x-0 top-0 h-[440px] opacity-65"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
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

          {/* Row 3: Editorial Track Featured Projects (wassim.dev-inspired) */}
          <section
            id="projects"
            aria-labelledby="projects-heading"
            className="pt-6 lg:col-span-12"
          >
            <div className="mb-5 flex flex-wrap items-end justify-between gap-2 px-1">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-accent">
                  01 // Selected Engineering Work
                </span>
                <h2
                  id="projects-heading"
                  className="mt-1 text-2xl font-semibold tracking-tight text-fg sm:text-3xl"
                >
                  Featured Projects
                </h2>
              </div>
              <p className="text-xs text-muted">
                Click any project for architecture notes &amp; engineering decisions.
              </p>
            </div>

            <div className="space-y-4">
              {projects.map((project, idx) => (
                <BentoReveal key={project.slug} delay={0.05 * idx}>
                  <TiltCard className="p-6 sm:p-7">
                    {/* Top Milestone Track Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-subtle pb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-semibold text-accent">
                          0{idx + 1}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-subtle bg-card-elevated px-2.5 py-0.5 font-mono text-[11px] font-medium text-fg">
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

                      {/* Horizontal Milestone Track */}
                      <div
                        aria-label="Project milestone track"
                        className="hidden items-center gap-2 sm:flex"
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
                                className="h-px w-6 bg-subtle-strong"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Main Editorial Body */}
                    <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                      <div className="lg:col-span-7">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="group inline-block"
                        >
                          <h3 className="inline-flex items-center gap-2 text-xl font-semibold tracking-tight text-fg group-hover:underline sm:text-2xl">
                            <span>{project.title}</span>
                            <ArrowUpRight
                              className="size-4 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
                              className="rounded-md border border-subtle bg-card-elevated px-2.5 py-1 font-mono text-[11px] text-muted"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                        <div className="grid grid-cols-3 gap-2.5 rounded-2xl border border-subtle bg-card-elevated/60 p-3.5">
                          {project.metrics.map((metric) => (
                            <div key={metric.label}>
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
                            className="inline-flex items-center gap-1.5 rounded-xl bg-card-elevated px-3.5 py-2 text-xs font-semibold text-fg transition-colors hover:border-accent/50 hover:text-accent"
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
                              className="inline-flex size-8 items-center justify-center rounded-lg border border-subtle text-muted transition-colors hover:border-subtle-strong hover:text-fg"
                            >
                              <Code2 className="size-4" aria-hidden="true" />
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
                                className="inline-flex size-8 items-center justify-center rounded-lg border border-subtle text-muted transition-colors hover:border-subtle-strong hover:text-fg"
                              >
                                <ExternalLink className="size-4" aria-hidden="true" />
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

          {/* Row 4: Expandable Experience Accordions + Contact Tile */}
          <section
            id="experience"
            aria-labelledby="experience-heading"
            className="bento-card rounded-3xl p-6 lg:col-span-7"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-accent">
                  03 // Background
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

            <ExperienceAccordion />
          </section>

          <div className="lg:col-span-5">
            <ContactTile />
          </div>
        </div>

        <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-subtle pt-6 text-xs text-muted sm:flex-row">
          <p>
            © 2026 {profile.name}. Built with Next.js, Motion &amp; Tailwind CSS.
          </p>
          <div className="flex flex-wrap items-center gap-3 font-mono">
            <a href="/llms.txt" className="transition-colors hover:text-accent">
              llms.txt
            </a>
            <span aria-hidden="true" className="text-subtle-strong">
              ·
            </span>
            <a href="/portfolio.json" className="transition-colors hover:text-accent">
              portfolio.json
            </a>
            <span aria-hidden="true" className="text-subtle-strong">
              ·
            </span>
            <span>
              Edit <code className="text-fg">src/data/portfolio.ts</code>
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
