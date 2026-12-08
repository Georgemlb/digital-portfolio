"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export function HeroParallaxGrid() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 520], [0, 72]);
  const opacity = useTransform(scrollY, [0, 520], [0.65, 0.12]);

  return (
    <motion.div
      aria-hidden="true"
      style={prefersReducedMotion ? undefined : { y, opacity }}
      className="hero-perspective-grid pointer-events-none absolute inset-x-0 top-0 h-[440px] opacity-65"
    />
  );
}
