"use client";

import { motion, useReducedMotion } from "motion/react";

interface BentoRevealProps {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  once?: boolean;
  className?: string;
}

export function BentoReveal({
  children,
  delay = 0,
  yOffset = 14,
  once = true,
  className = "",
}: BentoRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.12 }}
      transition={{
        duration: 0.42,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
