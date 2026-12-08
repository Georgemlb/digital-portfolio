"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { stackLayers, type LayerId } from "@/data/portfolio";

interface NodeSpec {
  id: LayerId;
  index: string;
  title: string;
  subtitle: string;
  telemetry: string;
  y: number;
}

const NODES: NodeSpec[] = [
  {
    id: "frontend",
    index: "01",
    title: "FRONTEND",
    subtitle: "Next.js · UI · Motion",
    telemetry: "<12ms UI",
    y: 18,
  },
  {
    id: "api",
    index: "02",
    title: "API LAYER",
    subtitle: "Node · Auth · GraphQL",
    telemetry: "p95 38ms",
    y: 86,
  },
  {
    id: "data",
    index: "03",
    title: "DATA & INFRA",
    subtitle: "Postgres · Redis · Edge",
    telemetry: "Edge Cache",
    y: 154,
  },
];

export function HeroSignalTile() {
  const prefersReducedMotion = useReducedMotion();
  const [activeLayer, setActiveLayer] = useState<LayerId | "all">("all");
  const [hoveredLayer, setHoveredLayer] = useState<LayerId | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const focusedLayer = hoveredLayer ?? (activeLayer === "all" ? null : activeLayer);

  const selectedStack =
    activeLayer === "all"
      ? null
      : stackLayers.find((layer) => layer.id === activeLayer) ?? null;

  const isAnimating = !isPaused && !prefersReducedMotion;

  const handleSelectLayer = (layer: LayerId) => {
    setActiveLayer((prev) => (prev === layer ? "all" : layer));
  };

  return (
    <section
      aria-label="Interactive Full-Stack Signal Flow"
      className="bento-card bento-grid-bg relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-3xl p-5"
    >
      {/* Top HUD */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-subtle bg-card/90 px-3 py-1 font-mono text-[11px] font-medium text-muted backdrop-blur-sm">
          <span
            className="size-1.5 rounded-full bg-accent-vivid"
            aria-hidden="true"
          />
          Interactive · Signal Flow
        </span>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? "Play motion" : "Pause motion"}
          className="inline-flex items-center gap-1.5 rounded-full border border-subtle bg-card/90 px-2.5 py-1 font-mono text-[11px] font-medium text-muted backdrop-blur-sm transition-colors hover:border-subtle-strong hover:text-fg"
        >
          {isPaused ? (
            <>
              <Play className="size-3" aria-hidden="true" />
              <span>Play</span>
            </>
          ) : (
            <>
              <Pause className="size-3" aria-hidden="true" />
              <span>Pause</span>
            </>
          )}
        </button>
      </div>

      {/* Central Interactive SVG Motion Graphic */}
      <div className="relative my-2 flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 360 220"
          className="h-[218px] w-full max-w-[380px] select-none overflow-visible"
          role="img"
          aria-label="Full-stack architecture signal flow diagram with Frontend, API, and Data layers"
        >
          {/* Braun / Teenage Engineering corner registration crosshairs */}
          <g stroke="var(--subtle-strong)" strokeWidth="1" fill="none">
            <path d="M 6 14 L 6 6 L 14 6" />
            <path d="M 346 6 L 354 6 L 354 14" />
            <path d="M 6 206 L 6 214 L 14 214" />
            <path d="M 346 214 L 354 214 L 354 206" />
          </g>

          {/* Left Request Rail (Frontend -> API -> Data) */}
          <path
            d="M 72 42 L 42 42 Q 30 42 30 54 L 30 98 Q 30 110 42 110 L 72 110"
            fill="none"
            stroke="var(--subtle-strong)"
            strokeWidth="1.5"
          />
          <path
            d="M 72 110 L 42 110 Q 30 110 30 122 L 30 166 Q 30 178 42 178 L 72 178"
            fill="none"
            stroke="var(--subtle-strong)"
            strokeWidth="1.5"
          />

          {/* Right Response Rail (Data -> API -> Frontend) */}
          <path
            d="M 288 178 L 318 178 Q 330 178 330 166 L 330 122 Q 330 110 318 110 L 288 110"
            fill="none"
            stroke="var(--subtle-strong)"
            strokeWidth="1.5"
          />
          <path
            d="M 288 110 L 318 110 Q 330 110 330 98 L 330 54 Q 330 42 318 42 L 288 42"
            fill="none"
            stroke="var(--subtle-strong)"
            strokeWidth="1.5"
          />

          {/* Animated Kahel Signal Pulses on Rails */}
          {isAnimating && (
            <g fill="none" strokeLinecap="round">
              <motion.path
                d="M 72 42 L 42 42 Q 30 42 30 54 L 30 166 Q 30 178 42 178 L 72 178"
                stroke="var(--accent-vivid)"
                strokeWidth="2"
                strokeDasharray="24 176"
                initial={{ strokeDashoffset: 200 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
              <motion.path
                d="M 288 178 L 318 178 Q 330 178 330 166 L 330 54 Q 330 42 318 42 L 288 42"
                stroke="var(--accent-amber)"
                strokeWidth="2"
                strokeDasharray="24 176"
                initial={{ strokeDashoffset: 200 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{
                  duration: 2.8,
                  delay: 1.4,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            </g>
          )}

          {/* Central Vertical Spine Connectors */}
          <line
            x1="180"
            y1="66"
            x2="180"
            y2="86"
            stroke={
              focusedLayer === "frontend" || focusedLayer === "api"
                ? "var(--accent-vivid)"
                : "var(--subtle-strong)"
            }
            strokeWidth="1.5"
          />
          <line
            x1="180"
            y1="134"
            x2="180"
            y2="154"
            stroke={
              focusedLayer === "api" || focusedLayer === "data"
                ? "var(--accent-vivid)"
                : "var(--subtle-strong)"
            }
            strokeWidth="1.5"
          />

          {/* Animated Central Signal Dots */}
          {isAnimating && (
            <>
              <motion.circle
                cx="180"
                r="2.8"
                fill="var(--accent-vivid)"
                initial={{ cy: 66, opacity: 0 }}
                animate={{ cy: [66, 86], opacity: [0, 1, 0] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  repeatDelay: 0.8,
                  ease: "easeInOut",
                }}
              />
              <motion.circle
                cx="180"
                r="2.8"
                fill="var(--accent-vivid)"
                initial={{ cy: 134, opacity: 0 }}
                animate={{ cy: [134, 154], opacity: [0, 1, 0] }}
                transition={{
                  duration: 1.2,
                  delay: 0.6,
                  repeat: Infinity,
                  repeatDelay: 0.8,
                  ease: "easeInOut",
                }}
              />
            </>
          )}

          {/* Three Interactive Layer Nodes */}
          {NODES.map((node) => {
            const isSelected = focusedLayer === node.id;
            const isDimmed = focusedLayer !== null && !isSelected;

            return (
              <motion.g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${node.title} layer`}
                onClick={() => handleSelectLayer(node.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelectLayer(node.id);
                  }
                }}
                onMouseEnter={() => setHoveredLayer(node.id)}
                onMouseLeave={() => setHoveredLayer(null)}
                animate={{
                  opacity: isDimmed ? 0.5 : 1,
                  scale: isSelected ? 1.02 : 1,
                }}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                style={{ transformOrigin: `180px ${node.y + 24}px`, cursor: "pointer" }}
                className="focus:outline-none"
              >
                {/* Node Card */}
                <rect
                  x="72"
                  y={node.y}
                  width="216"
                  height="48"
                  rx="12"
                  fill={isSelected ? "var(--card-elevated)" : "var(--card)"}
                  stroke={isSelected ? "var(--accent-vivid)" : "var(--subtle-strong)"}
                  strokeWidth={isSelected ? "1.75" : "1"}
                />

                {/* Transit Station Dot */}
                <circle
                  cx="88"
                  cy={node.y + 24}
                  r="4"
                  fill={isSelected ? "var(--accent-vivid)" : "var(--card)"}
                  stroke={isSelected ? "var(--accent-vivid)" : "var(--muted)"}
                  strokeWidth="1.75"
                />

                {/* Layer Index */}
                <text
                  x="100"
                  y={node.y + 20}
                  fill="var(--accent)"
                  fontSize="9"
                  fontFamily="var(--font-mono)"
                  fontWeight="600"
                  letterSpacing="0.08em"
                >
                  {node.index} · {node.title}
                </text>

                {/* Layer Subtitle */}
                <text
                  x="100"
                  y={node.y + 35}
                  fill="var(--muted)"
                  fontSize="10"
                  fontFamily="var(--font-sans)"
                >
                  {node.subtitle}
                </text>

                {/* Telemetry Callout Pill */}
                <rect
                  x="220"
                  y={node.y + 15}
                  width="58"
                  height="18"
                  rx="6"
                  fill="var(--card-elevated)"
                  stroke="var(--subtle)"
                  strokeWidth="1"
                />
                <text
                  x="249"
                  y={node.y + 27}
                  textAnchor="middle"
                  fill={isSelected ? "var(--accent)" : "var(--muted)"}
                  fontSize="8.5"
                  fontFamily="var(--font-mono)"
                >
                  {node.telemetry}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Interactive Layer Selector + Readout */}
      <div className="relative z-10 space-y-2.5 rounded-2xl border border-subtle bg-card/90 p-3 backdrop-blur-md">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Architecture layer selector"
        >
          <button
            type="button"
            onClick={() => setActiveLayer("all")}
            className={`relative rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
              activeLayer === "all" ? "text-[#14110f]" : "text-muted hover:text-fg"
            }`}
          >
            {activeLayer === "all" && (
              <motion.span
                layoutId="hero-layer-pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-lg bg-accent-vivid"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">All</span>
          </button>

          {stackLayers.map((layer) => {
            const isSelected = activeLayer === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => handleSelectLayer(layer.id)}
                className={`relative rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                  isSelected ? "text-[#14110f]" : "text-muted hover:text-fg"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="hero-layer-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-accent-vivid"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{layer.shortLabel}</span>
              </button>
            );
          })}
        </div>

        <p className="text-xs leading-relaxed text-muted">
          {selectedStack ? (
            <>
              <span className="font-semibold text-fg">
                {selectedStack.label}:
              </span>{" "}
              {selectedStack.technologies.slice(0, 4).join(" · ")}
            </>
          ) : (
            "Hover or select a layer to trace the full-stack pipeline."
          )}
        </p>
      </div>
    </section>
  );
}
