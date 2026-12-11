"use client";

import { useEffect, useRef } from "react";

export function AmbientBackdrop() {
  const dotsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = dotsRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const offset = Math.min(window.scrollY * 0.18, 90);
      el.style.setProperty("--hero-parallax-y", `${offset.toFixed(1)}px`);
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle architectural dot field behind hero with gentle scroll parallax */}
      <div
        ref={dotsRef}
        className="hero-parallax-dots absolute inset-x-0 top-0 h-[460px] opacity-65 will-change-transform"
      />

      {/* Top-right breathing warm Kahel orb */}
      <div
        className="ambient-orb-a absolute -top-36 -right-32 h-[480px] w-[480px] rounded-full opacity-70 blur-3xl will-change-transform"
        style={{
          background:
            "radial-gradient(circle, var(--glow-primary) 0%, transparent 70%)",
        }}
      />

      {/* Mid-left breathing warm amber orb */}
      <div
        className="ambient-orb-b absolute top-[42%] -left-40 h-[420px] w-[420px] rounded-full opacity-60 blur-3xl will-change-transform"
        style={{
          background:
            "radial-gradient(circle, var(--glow-secondary) 0%, transparent 72%)",
        }}
      />
    </div>
  );
}
