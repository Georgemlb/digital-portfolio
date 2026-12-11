"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { profile } from "@/data/portfolio";

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: profile.timezone,
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export function LiveManilaClock({ inline = false }: { inline?: boolean }) {
  const [timeString, setTimeString] = useState<string>("--:--");

  useEffect(() => {
    const update = () => setTimeString(formatter.format(new Date()));
    update();
    const timer = window.setInterval(update, 15000);
    return () => window.clearInterval(timer);
  }, []);

  if (inline) {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted tabular-nums">
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full bg-accent-vivid"
        />
        <span>{timeString} PHT</span>
      </span>
    );
  }

  return (
    <div className="mt-1 flex items-baseline gap-2">
      <Clock className="size-4 text-accent" aria-hidden="true" />
      <span className="font-mono text-xl font-semibold tracking-tight text-fg tabular-nums">
        {timeString}
      </span>
    </div>
  );
}
