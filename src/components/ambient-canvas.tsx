"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

export function AmbientCanvas() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const topOrbY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const topOrbX = useTransform(scrollYProgress, [0, 1], [0, -45]);

  const midOrbY = useTransform(scrollYProgress, [0, 1], [40, -110]);
  const midOrbX = useTransform(scrollYProgress, [0, 1], [0, 40]);

  const bottomOrbY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Full-page subtle architectural dot texture */}
      <div className="ambient-dot-canvas absolute inset-0 opacity-85" />

      {/* Top-right warm Kahel radial orb */}
      <motion.div
        style={
          prefersReducedMotion ? undefined : { x: topOrbX, y: topOrbY }
        }
        className="absolute -top-36 -right-32 h-[540px] w-[540px] rounded-full opacity-55 blur-3xl will-change-transform"
        initial={false}
      >
        <div
          className="size-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--accent-vivid) 16%, transparent) 0%, transparent 70%)",
          }}
        />
      </motion.div>

      {/* Mid-left soft amber radial orb */}
      <motion.div
        style={
          prefersReducedMotion ? undefined : { x: midOrbX, y: midOrbY }
        }
        className="absolute top-[38%] -left-40 h-[480px] w-[480px] rounded-full opacity-50 blur-3xl will-change-transform"
        initial={false}
      >
        <div
          className="size-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--accent-amber) 14%, transparent) 0%, transparent 72%)",
          }}
        />
      </motion.div>

      {/* Bottom-right warm coral horizon glow */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bottomOrbY }}
        className="absolute -right-24 -bottom-44 h-[460px] w-[520px] rounded-full opacity-45 blur-3xl will-change-transform"
        initial={false}
      >
        <div
          className="size-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--accent-coral) 13%, transparent) 0%, transparent 70%)",
          }}
        />
      </motion.div>
    </div>
  );
}
