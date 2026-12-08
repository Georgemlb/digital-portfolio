"use client";

import { motion } from "motion/react";

interface BentoRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function BentoReveal({
  children,
  delay = 0,
  className = "",
}: BentoRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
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
