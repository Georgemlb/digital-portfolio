"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

const SPRING_CONFIG = { stiffness: 280, damping: 24, mass: 0.5 };

export function TiltCard({ children, className = "" }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, SPRING_CONFIG);
  const rotateY = useSpring(rawRotateY, SPRING_CONFIG);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== "mouse") return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const px = Math.max(0, Math.min(100, relX * 100));
    const py = Math.max(0, Math.min(100, relY * 100));

    rawRotateY.set((relX - 0.5) * 4);
    rawRotateX.set((0.5 - relY) * 4);

    if (glowRef.current) {
      glowRef.current.style.setProperty("--glow-x", `${px.toFixed(1)}%`);
      glowRef.current.style.setProperty("--glow-y", `${py.toFixed(1)}%`);
      glowRef.current.style.setProperty("--glow-o", "1");
    }
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    if (glowRef.current) {
      glowRef.current.style.setProperty("--glow-o", "0");
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        prefersReducedMotion
          ? undefined
          : {
              transformPerspective: 900,
              rotateX,
              rotateY,
            }
      }
      className={`bento-card relative overflow-hidden rounded-3xl transition-colors duration-200 will-change-transform ${
        prefersReducedMotion ? "" : "hover:-translate-y-0.5"
      } hover:border-accent/40 ${className}`}
    >
      {!prefersReducedMotion && (
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: "var(--glow-o, 0)",
            background:
              "radial-gradient(340px circle at var(--glow-x, 50%) var(--glow-y, 50%), color-mix(in srgb, var(--accent-vivid) 13%, transparent), transparent 65%)",
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
