"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ProjectMetric } from "@/data/portfolio";
import { BentoReveal } from "@/components/bento-reveal";
import {
  ScrollTimelineSpine,
  TimelineItem,
} from "@/components/scroll-timeline-spine";

export function CaseStudyHeaderReveal({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function CaseStudyMetricsGrid({
  metrics,
}: {
  metrics: ProjectMetric[];
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Project metrics"
      className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3"
    >
      {metrics.map((metric, idx) => (
        <motion.div
          key={metric.label}
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.34,
            delay: 0.06 * idx,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="bento-card rounded-2xl p-5"
        >
          <div className="font-mono text-2xl font-bold text-fg">
            {metric.value}
          </div>
          <div className="mt-1 text-xs text-muted">{metric.label}</div>
        </motion.div>
      ))}
    </section>
  );
}

export function CaseStudySpineSection({
  children,
}: {
  children: React.ReactNode[];
}) {
  return (
    <ScrollTimelineSpine className="mt-6">
      <div className="space-y-5">
        {children.map((section, idx) => (
          <TimelineItem key={idx}>
            <BentoReveal delay={0.04 * idx}>{section}</BentoReveal>
          </TimelineItem>
        ))}
      </div>
    </ScrollTimelineSpine>
  );
}

export function CaseStudyNextReveal({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <BentoReveal delay={0.08} className="mt-8">
      {children}
    </BentoReveal>
  );
}
