"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Flame, GitCommitHorizontal } from "lucide-react";
import type {
  ContributionDay,
  GitHubContributionsData,
} from "@/lib/github-contributions";

const WEEKDAY_LABELS = [
  { row: 1, label: "Mon" },
  { row: 3, label: "Wed" },
  { row: 5, label: "Fri" },
];

const LEVEL_STYLES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "var(--contrib-0)",
  1: "var(--contrib-1)",
  2: "var(--contrib-2)",
  3: "var(--contrib-3)",
  4: "var(--contrib-4)",
};

function formatContributionDate(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function GitHubContributionsCard({
  data,
}: {
  data: GitHubContributionsData;
}) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [selectedDay, setSelectedDay] = useState<ContributionDay | null>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.requestAnimationFrame(() => setRevealed(true));
      return () => window.cancelAnimationFrame(id);
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      const id = window.requestAnimationFrame(() => setRevealed(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const profileUrl = `https://github.com/${data.username}`;

  const readoutText = selectedDay
    ? `${selectedDay.count} ${selectedDay.count === 1 ? "contribution" : "contributions"} on ${formatContributionDate(selectedDay.date)}`
    : data.isFallback
      ? "Showing fallback calendar while GitHub feed refreshes"
      : "Hover or tap any square to inspect daily commits";

  return (
    <section
      id="github"
      aria-labelledby="github-activity-heading"
      className="bento-card rounded-3xl p-6 sm:p-8"
    >
      {/* Header Bar */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-accent">
            GitHub Activity · @{data.username}
          </span>
          <h2
            id="github-activity-heading"
            className="mt-1 text-xl font-semibold tracking-tight text-fg sm:text-2xl"
          >
            Contribution Graph
          </h2>
          <p className="mt-1 text-xs text-muted sm:text-sm">
            {data.isFallback
              ? "Live contribution feed temporarily unavailable"
              : `${data.totalContributions.toLocaleString()} contributions in the last year`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {!data.isFallback && (
            <div className="flex items-center divide-x divide-subtle">
              <div className="pr-4">
                <div className="font-mono text-sm font-semibold text-fg">
                  {data.totalContributions.toLocaleString()}
                </div>
                <div className="text-[10px] text-muted">Last 12m</div>
              </div>

              <div className="px-4">
                <div className="flex items-center gap-1 font-mono text-sm font-semibold text-fg">
                  <Flame className="size-3.5 text-accent" aria-hidden="true" />
                  <span>{data.longestStreak}d</span>
                </div>
                <div className="text-[10px] text-muted">Longest Streak</div>
              </div>

              <div className="pl-4">
                <div className="font-mono text-sm font-semibold text-fg">
                  {data.currentStreak > 0
                    ? `${data.currentStreak}d`
                    : `${data.activeDays}d`}
                </div>
                <div className="text-[10px] text-muted">
                  {data.currentStreak > 0 ? "Current Streak" : "Active Days"}
                </div>
              </div>
            </div>
          )}

          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-subtle bg-canvas/50 px-3.5 py-2 text-xs font-medium text-fg transition-colors hover:border-accent/45"
          >
            <span>View on GitHub</span>
            <ArrowUpRight
              className="size-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* Heatmap Matrix */}
      <div
        ref={gridRef}
        className="mt-5 rounded-2xl border border-subtle bg-card-elevated/40 p-4"
      >
        <div className="overflow-x-auto pb-1">
          <div className="inline-block min-w-max">
            {/* Month Labels */}
            <div className="relative mb-1.5 ml-8 h-4">
              {data.monthLabels.map((month) => (
                <span
                  key={`${month.label}-${month.weekIndex}`}
                  style={{ left: `${month.weekIndex * 15}px` }}
                  className="absolute top-0 font-mono text-[10px] text-muted"
                >
                  {month.label}
                </span>
              ))}
            </div>

            <div className="flex items-start gap-2">
              {/* Weekday Labels */}
              <div
                aria-hidden="true"
                className="grid w-6 grid-rows-7 gap-[3px] font-mono text-[10px] text-muted"
              >
                {Array.from({ length: 7 }).map((_, rowIdx) => {
                  const found = WEEKDAY_LABELS.find((w) => w.row === rowIdx);
                  return (
                    <span
                      key={rowIdx}
                      className="flex h-[12px] items-center leading-none"
                    >
                      {found ? found.label : ""}
                    </span>
                  );
                })}
              </div>

              {/* 52-Week Columns with Staggered Wave Reveal */}
              <div
                role="grid"
                aria-label={`GitHub contributions for ${data.username}`}
                className="flex gap-[3px]"
                onMouseLeave={() => setSelectedDay(null)}
              >
                {data.weeks.map((week, weekIdx) => (
                  <div
                    key={weekIdx}
                    style={{
                      transitionDelay: `${Math.min(weekIdx * 10, 480)}ms`,
                    }}
                    className={`contrib-week-col grid grid-rows-7 gap-[3px] ${
                      revealed ? "contrib-week-visible" : ""
                    }`}
                  >
                    {week.days.map((day, dayIdx) => {
                      if (!day) {
                        return (
                          <span
                            key={`empty-${weekIdx}-${dayIdx}`}
                            aria-hidden="true"
                            className="size-[12px]"
                          />
                        );
                      }

                      const label = `${day.count} ${day.count === 1 ? "contribution" : "contributions"} on ${formatContributionDate(day.date)}`;

                      return (
                        <button
                          key={day.date}
                          type="button"
                          aria-label={label}
                          title={label}
                          onMouseEnter={() => setSelectedDay(day)}
                          onFocus={() => setSelectedDay(day)}
                          onClick={() => setSelectedDay(day)}
                          style={{ backgroundColor: LEVEL_STYLES[day.level] }}
                          className="size-[12px] rounded-[3px] transition-transform duration-150 hover:scale-125 hover:ring-1 hover:ring-fg/60 focus-visible:scale-125 focus-visible:ring-2 focus-visible:ring-fg/75 focus-visible:outline-none"
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Readout + Legend */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-subtle pt-3">
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted">
            <GitCommitHorizontal
              className="size-3.5 shrink-0 text-accent"
              aria-hidden="true"
            />
            <span className="text-fg/90">{readoutText}</span>
          </div>

          <div
            className="flex items-center gap-1.5 font-mono text-[10px] text-muted"
            aria-label="Contribution intensity legend"
          >
            <span>Less</span>
            {([0, 1, 2, 3, 4] as const).map((level) => (
              <span
                key={level}
                aria-hidden="true"
                style={{ backgroundColor: LEVEL_STYLES[level] }}
                className="size-[11px] rounded-[3px]"
              />
            ))}
            <span>More</span>
          </div>
        </div>
      </div>
    </section>
  );
}
