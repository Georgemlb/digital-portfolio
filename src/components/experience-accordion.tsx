"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { experience } from "@/data/portfolio";

export function ExperienceAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="relative mt-5 border-l-2 border-subtle pl-6">
      <div className="divide-y divide-subtle border-t border-subtle">
        {experience.map((item, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `exp-panel-${idx}`;

          return (
            <div
              key={`${item.role}-${item.period}`}
              className="relative py-4 first:pt-4 last:pb-0"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-5 -left-[31px] size-3 rounded-full border-2 transition-colors ${
                  isOpen
                    ? "border-accent-vivid bg-accent-vivid"
                    : "border-accent bg-card"
                }`}
              />

              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="group flex min-h-11 w-full items-start justify-between gap-3 text-left"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="font-mono text-[11px] text-accent">
                      0{idx + 1}
                    </span>
                    <h3 className="text-sm font-semibold text-fg transition-colors group-hover:text-accent sm:text-base">
                      {item.role}
                    </h3>
                    <span className="text-xs text-muted sm:text-sm">
                      @ {item.organization}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[11px] text-muted">
                    {item.period} · {item.location}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className={`mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-subtle bg-card-elevated text-muted transition-all duration-200 group-hover:border-accent/40 group-hover:text-fg ${
                    isOpen ? "rotate-45 border-accent/40 text-accent" : ""
                  }`}
                >
                  <Plus className="size-4" />
                </span>
              </button>

              <div
                id={panelId}
                className={`grid transition-[grid-template-rows,opacity] duration-200 motion-reduce:transition-none ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="pt-3 pr-2">
                    <p className="text-xs leading-relaxed text-muted sm:text-sm">
                      {item.impact}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {item.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-subtle bg-card-elevated px-2 py-0.5 font-mono text-[11px] text-fg/85"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
