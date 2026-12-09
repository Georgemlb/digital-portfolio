"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import type { LayerId, Project } from "@/data/portfolio";
import { TiltCard } from "@/components/tilt-card";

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
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start 0.75"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.98, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.65, 1]);

  return (
    <motion.div
      ref={containerRef}
      style={prefersReducedMotion ? undefined : { y, scale, opacity }}
      className="relative"
    >
      <TiltCard className="p-6 sm:p-7">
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
            <span className="font-mono text-xs text-muted">
              {project.year}
            </span>
          </div>

          {/* Horizontal Milestone Track with Self-Drawing Lines */}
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
                  <motion.span
                    aria-hidden="true"
                    initial={prefersReducedMotion ? undefined : { scaleX: 0 }}
                    whileInView={prefersReducedMotion ? undefined : { scaleX: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.1 + mIdx * 0.15,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-px w-7 origin-left bg-accent/55"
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
              {project.metrics.map((metric, mIdx) => (
                <motion.div
                  key={metric.label}
                  initial={
                    prefersReducedMotion ? undefined : { opacity: 0, y: 8 }
                  }
                  whileInView={
                    prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                  }
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.3,
                    delay: 0.06 * mIdx,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="font-mono text-sm font-semibold text-fg">
                    {metric.value}
                  </div>
                  <div className="mt-0.5 truncate text-[11px] text-muted">
                    {metric.label}
                  </div>
                </motion.div>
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
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} GitHub repository`}
                    className="inline-flex size-8 items-center justify-center rounded-lg border border-subtle text-muted transition-colors hover:border-subtle-strong hover:text-fg"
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
    </motion.div>
  );
}
