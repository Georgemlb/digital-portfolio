import { ArrowUpRight, FileDown, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import { CopyEmailButton } from "@/components/copy-email-button";

export function ContactTile() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bento-card relative scroll-mt-24 overflow-hidden rounded-3xl p-6 sm:p-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-accent-vivid/50 via-accent-vivid/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 size-64 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--accent-vivid) 18%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <span className="font-mono text-xs uppercase tracking-wider text-accent">
            04 // Let&apos;s Connect
          </span>
          <h2
            id="contact-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-fg sm:text-3xl"
          >
            Ready to build something reliable together?
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
            Open to junior full-stack engineering roles, internships, and
            practical web or computer vision collaborations.
          </p>
        </div>

        <div className="flex flex-col gap-3 lg:col-span-5">
          <div className="flex flex-wrap gap-2.5">
            <CopyEmailButton
              label="Copy Email"
              variant="primary"
              className="flex-1 shadow-[0_6px_20px_-6px_rgba(249,115,22,0.5)]"
            />

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-subtle bg-card-elevated px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-subtle-strong"
            >
              <Mail className="size-4" aria-hidden="true" />
              <span>Email</span>
            </a>

            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-subtle bg-card-elevated px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-subtle-strong"
              >
                <FileDown className="size-4" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            )}
          </div>

          {profile.socials.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {profile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-10 flex-1 items-center justify-between rounded-xl border border-subtle bg-card-elevated/60 px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:border-accent/50 hover:text-fg"
                >
                  <span className="truncate">
                    {social.label} · {social.handle}
                  </span>
                  <ArrowUpRight
                    className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
