import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/portfolio";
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
      </div>

      {/* Center: Orbit GB Monogram Frame + Identity */}
      <div className="my-6 flex items-center gap-5">
        <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-accent/35 bg-card-elevated p-2 shadow-sm">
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
              className="size-12 text-fg"
            />
          )}
        </div>

        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
            Profile
          </p>
          <h2 className="mt-0.5 truncate text-xl font-bold tracking-tight text-fg">
            {profile.name}
          </h2>
          <p className="text-xs text-muted">{profile.role}</p>
          <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted">
            <MapPin className="size-3.5 shrink-0 text-accent" aria-hidden="true" />
            <span>{profile.location}</span>
          </div>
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
