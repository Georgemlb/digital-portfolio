"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { stackLayers, type LayerId } from "@/data/portfolio";
import { TechLogo } from "@/components/tech-logos";

export function StackBentoTile() {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<LayerId | "all">("all");

  const visibleLayers =
    filter === "all"
      ? stackLayers
      : stackLayers.filter((layer) => layer.id === filter);

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="bento-card flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-accent">
            02 // Core Engineering Stack
          </span>
          <h2
            id="stack-heading"
            className="mt-1 text-xl font-semibold tracking-tight text-fg sm:text-2xl"
          >
            Technologies &amp; Tooling
          </h2>
        </div>

        <div
          className="inline-flex rounded-xl border border-subtle bg-card-elevated p-1"
          role="group"
          aria-label="Filter stack by layer"
        >
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`relative rounded-lg px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
              filter === "all" ? "text-[#14110f]" : "text-muted hover:text-fg"
            }`}
          >
            {filter === "all" && (
              <motion.span
                layoutId="stack-filter-pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-lg bg-accent-vivid"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">All</span>
          </button>

          {stackLayers.map((layer) => {
            const isSelected = filter === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setFilter(layer.id)}
                className={`relative rounded-lg px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
                  isSelected ? "text-[#14110f]" : "text-muted hover:text-fg"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="stack-filter-pill"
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
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        {visibleLayers.map((layer, index) => (
          <motion.div
            key={layer.id}
            layout
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className={`relative overflow-hidden rounded-2xl border border-subtle bg-card-elevated/55 p-4 ${
              filter !== "all" ? "lg:col-span-3" : ""
            }`}
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px]"
              style={{ backgroundColor: layer.accentHex }}
            />

            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-fg">
                <span className="mr-1.5 font-mono text-xs text-accent">
                  0{index + 1} /
                </span>
                {layer.label}
              </h3>
              <span
                className="size-2 rounded-full"
                style={{ backgroundColor: layer.accentHex }}
                aria-hidden="true"
              />
            </div>

            <p className="mt-1 text-xs leading-relaxed text-muted">
              {layer.summary}
            </p>

            <div
              className={`mt-3.5 grid gap-2 ${
                filter !== "all"
                  ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
                  : "grid-cols-2"
              }`}
            >
              {layer.technologies.map((tech) => (
                <motion.div
                  key={tech}
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="group flex flex-col items-start gap-2 rounded-xl border border-subtle bg-card p-3 transition-colors hover:border-accent/50"
                >
                  <TechLogo
                    name={tech}
                    className="size-5 text-muted transition-colors group-hover:text-accent-vivid"
                  />
                  <span className="w-full truncate font-mono text-[11px] font-medium text-fg">
                    {tech}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
