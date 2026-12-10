import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { profile, projects } from "@/data/portfolio";
import { BrandMark } from "@/components/brand-mark";
import { LiveManilaClock } from "@/components/live-manila-clock";

export function HeroProfileTile() {
  const quickLinks = [
    ...profile.socials,
    { label: "Email", href: `mailto:${profile.email}`, handle: profile.email },
  ];

  return (
    <section
      aria-label="Profile and availability"
      className="bento-card hero-enter relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6"
      style={{ animationDelay: "80ms" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-accent-vivid/40 to-transparent"
      />

      {/* Top Row: Availability Badge */}
      <div className="relative z-10 flex items-center justify-between gap-2">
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
      </div>

      {/* Center: Layered Orbit GB Monogram Crest + Identity */}
      <div className="relative z-10 my-5 flex items-center gap-4">
        <div
          className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-accent/35 bg-card-elevated p-1.5 shadow-sm"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 35%, color-mix(in srgb, var(--accent-vivid) 18%, transparent), transparent 72%)",
          }}
        >
          <div className="flex size-full items-center justify-center rounded-xl border border-subtle bg-card/85">
            {profile.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.avatarUrl}
                alt={`${profile.name} portrait`}
                className="size-full rounded-xl object-cover"
              />
            ) : (
              <BrandMark
                decorative={false}
                label={`${profile.name} Orbit GB monogram`}
                className="size-11 text-fg"
              />
            )}
          </div>
        </div>

        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
            Profile
          </p>
          <h2 className="mt-0.5 truncate text-xl font-bold tracking-tight text-fg">
            {profile.name}
          </h2>
          <p className="text-xs text-muted">{profile.role}</p>
          <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-muted">
            <MapPin className="size-3.5 shrink-0 text-accent" aria-hidden="true" />
            <span>{profile.location}</span>
          </div>
        </div>
      </div>

      {/* Engineering Snapshot Strip */}
      <div className="relative z-10 mb-4 grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-subtle bg-card-elevated/70 px-3 py-2">
          <div className="font-mono text-sm font-semibold text-fg">
            {projects.length} Live Systems
          </div>
          <div className="text-[11px] text-muted">Production Web Apps</div>
        </div>
        <div className="rounded-xl border border-subtle bg-card-elevated/70 px-3 py-2">
          <div className="font-mono text-sm font-semibold text-fg">
            CS &apos;26 · ADDU
          </div>
          <div className="text-[11px] text-muted">YOLOv8 &amp; EasyOCR</div>
        </div>
      </div>

      {/* Bottom: Local Time + Direct Links */}
      <div className="relative z-10 space-y-4 border-t border-subtle pt-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
            Local Time · {profile.timezone}
          </p>
          <LiveManilaClock />
        </div>

        <div className="grid grid-cols-2 gap-2">
          {quickLinks.map((link) => {
            const isMailto = link.href.startsWith("mailto:");
            return (
              <a
                key={link.label}
                href={link.href}
                target={isMailto ? undefined : "_blank"}
                rel={isMailto ? undefined : "noopener noreferrer"}
                className="group inline-flex min-h-10 items-center justify-between rounded-xl border border-subtle bg-card-elevated/60 px-3 py-2 text-xs font-medium text-muted transition-colors hover:border-accent/50 hover:text-fg"
              >
                <span className="truncate">{link.label}</span>
                {isMailto ? (
                  <Mail
                    className="size-3.5 shrink-0 transition-colors group-hover:text-accent"
                    aria-hidden="true"
                  />
                ) : (
                  <ArrowUpRight
                    className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
