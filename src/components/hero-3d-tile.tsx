"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Pause, Play } from "lucide-react";
import { stackLayers, type LayerId } from "@/data/portfolio";
import { useResolvedTheme } from "@/lib/theme";

const Hero3DCube = dynamic(
  () => import("@/components/hero-3d-cube").then((mod) => mod.Hero3DCube),
  {
    ssr: false,
    loading: () => <CubeStaticFallback />,
  }
);

function CubeStaticFallback() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 p-6">
      <div className="h-9 w-36 rounded-xl border border-accent-indigo/40 bg-accent-indigo/20 shadow-sm" />
      <div className="h-9 w-36 rounded-xl border border-accent-cyan/40 bg-accent-cyan/20 shadow-sm" />
      <div className="h-9 w-36 rounded-xl border border-accent-emerald/40 bg-accent-emerald/20 shadow-sm" />
    </div>
  );
}

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <CubeStaticFallback />;
    }
    return this.props.children;
  }
}

export function Hero3DTile() {
  const theme = useResolvedTheme();
  const [activeLayer, setActiveLayer] = useState<LayerId | "all">("all");
  const [isPaused, setIsPaused] = useState(false);

  const selectedStack =
    activeLayer === "all"
      ? null
      : stackLayers.find((layer) => layer.id === activeLayer) ?? null;

  const handleSelectLayer = (layer: LayerId) => {
    setActiveLayer((prev) => (prev === layer ? "all" : layer));
  };

  return (
    <section
      aria-label="Interactive 3D Full-Stack Architecture"
      className="bento-card bento-grid-bg relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-3xl p-5"
    >
      {/* Top HUD */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-subtle bg-card/90 px-3 py-1 font-mono text-[11px] font-medium text-muted backdrop-blur-sm">
          <span className="size-1.5 rounded-full bg-accent-cyan" aria-hidden="true" />
          Interactive 3D · Stack Layers
        </span>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? "Play 3D motion" : "Pause 3D motion"}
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

      {/* 3D Canvas */}
      <div className="relative my-1 h-[225px] w-full flex-1">
        <WebGLErrorBoundary>
          <Hero3DCube
            activeLayer={activeLayer}
            onSelectLayer={handleSelectLayer}
            isPaused={isPaused}
            theme={theme}
          />
        </WebGLErrorBoundary>
      </div>

      {/* Bottom Interactive Layer Selector + Readout */}
      <div className="relative z-10 space-y-2.5 rounded-2xl border border-subtle bg-card/90 p-3 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Architecture layer selector">
          <button
            type="button"
            onClick={() => setActiveLayer("all")}
            className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
              activeLayer === "all"
                ? "bg-fg text-canvas"
                : "text-muted hover:bg-card-elevated hover:text-fg"
            }`}
          >
            All
          </button>
          {stackLayers.map((layer) => {
            const isSelected = activeLayer === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => handleSelectLayer(layer.id)}
                className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                  isSelected
                    ? "bg-fg text-canvas"
                    : "text-muted hover:bg-card-elevated hover:text-fg"
                }`}
              >
                {layer.shortLabel}
              </button>
            );
          })}
        </div>

        <p className="text-xs leading-relaxed text-muted">
          {selectedStack ? (
            <>
              <span className="font-semibold text-fg">{selectedStack.label}:</span>{" "}
              {selectedStack.technologies.slice(0, 4).join(" · ")}
            </>
          ) : (
            "Hover or click any 3D slab to inspect Frontend, API, and Data layers."
          )}
        </p>
      </div>
    </section>
  );
}
