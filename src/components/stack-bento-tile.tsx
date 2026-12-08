"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { stackLayers, type LayerId } from "@/data/portfolio";

export function StackBentoTile() {
  const [filter, setFilter] = useState<LayerId | "all">("all");

  const visibleLayers =
    filter === "all"
      ? stackLayers
      : stackLayers.filter((layer) => layer.id === filter);

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="bento-card flex flex-col justify-between rounded-3xl p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="stack-heading" className="text-lg font-semibold tracking-tight text-fg">
            Core Engineering Stack
          </h2>
          <p className="text-xs text-muted">
            End-to-end tooling across UI, APIs, and infrastructure.
          </p>
        </div>

        <div
          className="inline-flex rounded-xl border border-subtle bg-card-elevated p-1"
          role="group"
          aria-label="Filter stack by layer"
        >
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`rounded-lg px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
              filter === "all"
                ? "bg-card text-fg shadow-xs"
                : "text-muted hover:text-fg"
            }`}
          >
            All
          </button>
          {stackLayers.map((layer) => (
            <button
              key={layer.id}
              type="button"
              onClick={() => setFilter(layer.id)}
              className={`rounded-lg px-2.5 py-1 font-mono text-xs font-medium transition-colors ${
                filter === layer.id
                  ? "bg-card text-fg shadow-xs"
                  : "text-muted hover:text-fg"
              }`}
            >
              {layer.shortLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {visibleLayers.map((layer) => (
          <motion.div
            key={layer.id}
            layout
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className={`rounded-2xl border border-subtle bg-card-elevated/60 p-4 ${
              filter !== "all" ? "sm:col-span-3" : ""
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className="size-2 rounded-full"
                style={{ backgroundColor: layer.accentHex }}
                aria-hidden="true"
              />
              <h3 className="text-sm font-semibold text-fg">{layer.label}</h3>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              {layer.summary}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {layer.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-subtle bg-card px-2 py-1 font-mono text-[11px] text-fg"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
