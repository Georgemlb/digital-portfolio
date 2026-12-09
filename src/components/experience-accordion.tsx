"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { experience } from "@/data/portfolio";
import {
  ScrollTimelineSpine,
  TimelineItem,
} from "@/components/scroll-timeline-spine";

export function ExperienceAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <ScrollTimelineSpine compact className="mt-5">
      <div className="divide-y divide-subtle border-t border-subtle">
        {experience.map((item, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `exp-panel-${idx}`;

          return (
            <TimelineItem
              key={`${item.role}-${item.period}`}
              compact
              active={isOpen}
              className="py-3.5 first:pt-4 last:pb-0"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="group flex w-full items-start justify-between gap-3 text-left"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="font-mono text-[11px] text-accent">
                      0{idx + 1}
                    </span>
                    <h3 className="text-sm font-semibold text-fg transition-colors group-hover:text-accent">
                      {item.role}
                    </h3>
                    <span className="text-xs text-muted">
                      @ {item.organization}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[11px] text-muted">
                    {item.period} · {item.location}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className={`mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-lg border border-subtle bg-card-elevated text-muted transition-all duration-200 group-hover:border-accent/40 group-hover:text-fg ${
                    isOpen ? "rotate-45 border-accent/40 text-accent" : ""
                  }`}
                >
                  <Plus className="size-3.5" />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pt-3 pl-5">
                      <p className="text-xs leading-relaxed text-muted sm:text-sm">
                        {item.impact}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {item.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-subtle bg-card-elevated px-2 py-0.5 font-mono text-[11px] text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </TimelineItem>
          );
        })}
      </div>
    </ScrollTimelineSpine>
  );
}
