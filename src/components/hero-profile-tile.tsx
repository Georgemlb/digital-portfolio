"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { profile } from "@/data/portfolio";
import { BrandMark } from "@/components/brand-mark";

const SIGNAL_HEIGHTS = ["h-2.5", "h-4", "h-3", "h-5", "h-3.5"];
const SIGNAL_DELAYS = ["0ms", "180ms", "360ms", "120ms", "280ms"];

function IllustratedAvatarFallback() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="size-full"
      role="img"
      aria-label={`${profile.name} stylized developer avatar`}
    >
      <defs>
        <radialGradient id="kahel-avatar-bg" cx="50%" cy="38%" r="65%">
          <stop offset="0%" stopColor="var(--accent-vivid)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--card-elevated)" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="120" height="120" rx="28" fill="url(#kahel-avatar-bg)" />
      {/* Shoulders / hoodie */}
      <path
        d="M 22 120 C 24 91 40 80 60 80 C 80 80 96 91 98 120 Z"
        fill="var(--fg)"
        opacity="0.9"
      />
      {/* Kahel accent collar / badge */}
      <path
        d="M 46 82 L 60 95 L 74 82"
        fill="none"
        stroke="var(--accent-vivid)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Head */}
      <circle cx="60" cy="49" r="21" fill="var(--card)" stroke="var(--fg)" strokeWidth="2.5" />
      {/* Hair / cap silhouette */}
      <path
        d="M 38 47 C 39 30 51 22 64 24 C 75 25 82 34 82 47 C 76 39 67 36 56 37 C 48 38 42 42 38 47 Z"
        fill="var(--fg)"
      />
      {/* Minimalist glasses */}
      <rect
        x="45"
        y="45"
        width="12"
        height="8"
        rx="2.5"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
      />
      <rect
        x="63"
        y="45"
        width="12"
        height="8"
        rx="2.5"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
      />
      <line x1="57" y1="49" x2="63" y2="49" stroke="var(--accent)" strokeWidth="2" />
      {/* Subtle smile */}
      <path
        d="M 55 59 Q 60 63 65 59"
        fill="none"
        stroke="var(--fg)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HeroProfileTile() {
  const prefersReducedMotion = useReducedMotion();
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
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Profile and live availability"
      className="bento-card flex h-full flex-col justify-between rounded-3xl p-6"
    >
      {/* Top Row: Availability Badge */}
      <div className="flex items-center justify-between gap-2">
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

        <span
          className="inline-flex size-7 items-center justify-center rounded-lg border border-subtle bg-card-elevated/80 text-fg/90"
          aria-hidden="true"
        >
          <BrandMark className="size-[18px]" />
        </span>
      </div>

      {/* Center: Avatar Frame + Identity */}
      <div className="my-6 flex items-center gap-5">
        <motion.div
          whileHover={prefersReducedMotion ? undefined : { scale: 1.05, rotate: -2 }}
          transition={{ type: "spring", stiffness: 360, damping: 20 }}
          className="relative size-24 shrink-0 overflow-hidden rounded-[26px] border border-accent/40 bg-card-elevated p-1 shadow-sm"
        >
          {profile.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.avatarUrl}
              alt={`${profile.name} avatar`}
              className="size-full rounded-[20px] object-cover"
            />
          ) : (
            <IllustratedAvatarFallback />
          )}
        </motion.div>

        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
            Profile
          </p>
          <h2 className="mt-0.5 truncate text-xl font-bold tracking-tight text-fg">
            {profile.name}
          </h2>
          <p className="text-xs text-muted">{profile.role}</p>
          <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted">
            <MapPin className="size-3.5 text-accent" aria-hidden="true" />
            <span>{profile.location}</span>
          </div>
        </div>
      </div>

      {/* Bottom: Live Clock + Telemetry + Social Links */}
      <div className="space-y-4 border-t border-subtle pt-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
              Local Time · {profile.timezone}
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <Clock className="size-4 text-accent" aria-hidden="true" />
              <span className="font-mono text-2xl font-semibold tracking-tight text-fg tabular-nums">
                {timeString}
              </span>
            </div>
          </div>

          <div className="flex items-end gap-1 pb-1" aria-hidden="true">
            {SIGNAL_HEIGHTS.map((heightClass, index) => (
              <span
                key={index}
                style={{ animationDelay: SIGNAL_DELAYS[index] }}
                className={`signal-bar w-1 rounded-full bg-accent-vivid/80 ${heightClass}`}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {profile.socials.map((social) => {
            const isMailto = social.href.startsWith("mailto:");
            return (
              <a
                key={social.label}
                href={social.href}
                target={isMailto ? undefined : "_blank"}
                rel={isMailto ? undefined : "noopener noreferrer"}
                className="group flex items-center justify-between rounded-xl border border-subtle bg-card-elevated/60 px-2.5 py-2 text-xs font-medium text-muted transition-colors hover:border-accent/50 hover:text-fg"
              >
                <span className="truncate">{social.label}</span>
                <ArrowUpRight
                  className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
