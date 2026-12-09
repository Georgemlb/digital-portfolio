"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";

interface ScrollTimelineSpineProps {
  children: React.ReactNode;
  className?: string;
  compact?: boolean;
}

export function ScrollTimelineSpine({
  children,
  className = "",
  compact = false,
}: ScrollTimelineSpineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.78", "end 0.55"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div
      ref={containerRef}
      className={`relative ${compact ? "pl-6" : "pl-7 sm:pl-11"} ${className}`}
    >
      {/* Background Rail */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-4 bottom-4 w-[2px] rounded-full bg-subtle ${
          compact ? "left-2" : "left-2.5 sm:left-3.5"
        }`}
      >
        {/* Scroll-Drawn Kahel Progress Rail */}
        <motion.div
          style={
            prefersReducedMotion
              ? { scaleY: 1 }
              : { scaleY: smoothProgress }
          }
          className="h-full w-full origin-top rounded-full bg-gradient-to-b from-accent-vivid via-accent to-accent-amber shadow-[0_0_12px_color-mix(in_srgb,var(--accent-vivid)_55%,transparent)]"
        />
      </div>

      {children}
    </div>
  );
}

interface TimelineItemProps {
  children: React.ReactNode;
  compact?: boolean;
  active?: boolean;
  className?: string;
}

export function TimelineItem({
  children,
  compact = false,
  active = false,
  className = "",
}: TimelineItemProps) {
  const prefersReducedMotion = useReducedMotion();

  if (compact) {
    return (
      <div className={`relative ${className}`}>
        <motion.span
          aria-hidden="true"
          initial={prefersReducedMotion ? undefined : { scale: 0.75, opacity: 0.5 }}
          whileInView={prefersReducedMotion ? undefined : { scale: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.35 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-none absolute top-5 -left-[20px] z-10 size-2.5 rounded-full border-2 transition-colors duration-200 ${
            active
              ? "timeline-node-glow border-accent-vivid bg-accent-vivid"
              : "border-accent/70 bg-card"
          }`}
        />
        {children}
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {/* Timeline Node Bead */}
      <motion.span
        aria-hidden="true"
        initial={
          prefersReducedMotion
            ? undefined
            : { scale: 0.72, opacity: 0.5 }
        }
        whileInView={
          prefersReducedMotion
            ? undefined
            : { scale: 1, opacity: 1 }
        }
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="timeline-node-glow pointer-events-none absolute top-7 -left-[23px] z-10 size-3 rounded-full border-2 border-accent-vivid bg-accent-vivid sm:-left-[35px]"
      />
      {/* Horizontal Connector Tick */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[33px] -left-[11px] h-px w-2.5 bg-gradient-to-r from-accent/65 to-transparent sm:-left-[23px] sm:w-5"
      />
      {children}
    </div>
  );
}
