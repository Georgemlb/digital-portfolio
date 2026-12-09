"use client";

import { useSyncExternalStore } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

const emptySubscribe = () => () => {};

function useNativeScrollTimelineSupport() {
  return useSyncExternalStore(
    emptySubscribe,
    () =>
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("animation-timeline", "scroll()"),
    () => false
  );
}

function JsScrollProgressFallback() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-accent-vivid"
    />
  );
}

export function ScrollProgress() {
  const prefersReducedMotion = useReducedMotion();
  const supportsNative = useNativeScrollTimelineSupport();

  if (prefersReducedMotion) {
    return null;
  }

  if (supportsNative) {
    return (
      <div
        aria-hidden="true"
        className="scroll-progress-native fixed inset-x-0 top-0 z-50 h-[2px] bg-accent-vivid"
      />
    );
  }

  return <JsScrollProgressFallback />;
}
