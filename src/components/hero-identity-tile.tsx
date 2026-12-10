import Link from "next/link";
import { ArrowDownRight, FileDown } from "lucide-react";
import { profile } from "@/data/portfolio";
import { CopyEmailButton } from "@/components/copy-email-button";

export function HeroIdentityTile() {
  const headlineText = profile.headline.replace(/\.$/, "");

  return (
    <section
      aria-labelledby="hero-heading"
      className="bento-card flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-subtle bg-card-elevated px-3 py-1 font-mono text-xs text-muted">
            <span
              className="size-1.5 shrink-0 rounded-full bg-accent-vivid"
              aria-hidden="true"
            />
            <span>{profile.role}</span>
          </span>
        </div>

        <h1
          id="hero-heading"
          className="mt-6 text-3xl font-bold tracking-tight text-fg sm:text-4xl lg:text-[2.7rem] lg:leading-[1.12]"
        >
          {headlineText}
          <span
            aria-hidden="true"
            className="ml-1.5 inline-block size-2.5 align-baseline rounded-[2px] bg-accent-vivid"
          />
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {profile.bio}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
        <Link
          href="#projects"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent-vivid px-4 py-2.5 text-sm font-semibold text-[#14110f] transition-opacity hover:opacity-90"
        >
          <span>View Projects</span>
          <ArrowDownRight className="size-4" aria-hidden="true" />
        </Link>

        {profile.resumeUrl && (
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-subtle bg-card-elevated px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-subtle-strong"
          >
            <FileDown className="size-4" aria-hidden="true" />
            <span>Resume PDF</span>
          </a>
        )}

        <CopyEmailButton label={profile.email} variant="secondary" />
      </div>
    </section>
  );
}
