"use client";

import { useEffect, useState } from "react";
import { Clock, MapPin } from "lucide-react";
import { profile } from "@/data/portfolio";

const SIGNAL_HEIGHTS = ["h-2.5", "h-4", "h-3", "h-5", "h-3.5"];
const SIGNAL_DELAYS = ["0ms", "180ms", "360ms", "120ms", "280ms"];

export function LiveClockTile() {
  const [timeString, setTimeString] = useState<string>("--:--");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: profile.timezone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const update = () => setTimeString(formatter.format(new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      aria-label="Availability and local time"
      className="bento-card flex h-full flex-col justify-between rounded-3xl p-6"
    >
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-subtle bg-card-elevated px-3 py-1.5 text-xs font-medium text-fg">
          <span className="relative flex size-2.5" aria-hidden="true">
            {profile.availability.available && (
              <span className="status-pulse absolute inline-flex h-full w-full rounded-full bg-status-live opacity-75" />
            )}
            <span
              className={`relative inline-flex size-2.5 rounded-full ${
                profile.availability.available ? "bg-status-live" : "bg-muted"
              }`}
            />
          </span>
          <span>{profile.availability.label}</span>
        </div>

        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Local Time
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <Clock className="size-4 text-accent" aria-hidden="true" />
              <span className="font-mono text-2xl font-semibold tracking-tight text-fg tabular-nums">
                {timeString}
              </span>
            </div>
          </div>

          <div
            className="flex items-end gap-1 pb-1"
            aria-hidden="true"
          >
            {SIGNAL_HEIGHTS.map((heightClass, index) => (
              <span
                key={index}
                style={{ animationDelay: SIGNAL_DELAYS[index] }}
                className={`signal-bar w-1 rounded-full bg-accent-vivid/80 ${heightClass}`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-subtle pt-4 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="size-3.5 text-accent" aria-hidden="true" />
          {profile.location}
        </span>
        <span className="font-mono">{profile.timezone}</span>
      </div>
    </section>
  );
}
