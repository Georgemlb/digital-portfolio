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
      className="bento-card hero-enter flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7"
      style={{ animationDelay: "80ms" }}
    >
      {/* Top Row: Calm Inline Availability */}
      <div className="flex items-center gap-2 text-xs font-medium text-fg">
        <span
          aria-hidden="true"
          className={`size-2 shrink-0 rounded-full ${
            profile.availability.available ? "bg-status-live" : "bg-muted"
          }`}
        />
        <span>{profile.availability.label}</span>
      </div>

      {/* Center: Monogram / Avatar + Identity */}
      <div className="my-5 flex items-center gap-4">
        <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-subtle bg-card-elevated/60">
          {profile.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.avatarUrl}
              alt={`${profile.name} portrait`}
              className="size-full object-cover"
            />
          ) : (
            <BrandMark
              decorative={false}
              label={`${profile.name} Orbit GB monogram`}
              className="size-9 text-fg"
            />
          )}
        </div>

        <div className="min-w-0">
          <h2 className="truncate text-xl font-bold tracking-tight text-fg">
            {profile.name}
          </h2>
          <p className="mt-0.5 text-xs text-muted">{profile.role}</p>
          <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-muted">
            <MapPin className="size-3.5 shrink-0 text-muted" aria-hidden="true" />
            <span>{profile.location}</span>
          </div>
        </div>
      </div>

      {/* Borderless Inline Metadata Strip */}
      <div className="space-y-1.5 border-t border-subtle py-3.5 text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="text-muted">Education</span>
          <span className="font-medium text-fg">
            B.S. Computer Science · ADDU &apos;26
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-muted">Shipped</span>
          <span className="font-medium text-fg">
            {projects.length} Live Production Apps
          </span>
        </div>
      </div>

      {/* Bottom: Local Time + Direct Links */}
      <div className="space-y-4 border-t border-subtle pt-4">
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
                className="group inline-flex min-h-10 items-center justify-between rounded-xl border border-subtle bg-canvas/50 px-3 py-2 text-xs font-medium text-muted transition-colors hover:border-subtle-strong hover:text-fg"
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
