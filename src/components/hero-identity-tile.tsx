import Link from "next/link";
import { ArrowDownRight, FileDown } from "lucide-react";
import { profile } from "@/data/portfolio";
import { CopyEmailButton } from "@/components/copy-email-button";

export function HeroIdentityTile() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bento-card hero-enter flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8"
    >
      <div>
        <h1
          id="hero-heading"
          className="text-3xl font-bold tracking-tight text-fg sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
        >
          I build{" "}
          <span className="headline-accent-gradient">
            practical full-stack web apps
          </span>{" "}
          and computer vision systems.
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {profile.bio}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
        <Link
          href="#projects"
          className="group inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent-vivid px-4 py-2.5 text-sm font-semibold text-[#14110f] shadow-[0_6px_18px_-6px_rgba(249,115,22,0.45)] transition-all hover:opacity-95"
        >
          <span>View Projects</span>
          <ArrowDownRight
            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </Link>

        {profile.resumeUrl && (
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-subtle bg-card-elevated px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent/45"
          >
            <FileDown className="size-4" aria-hidden="true" />
            <span>Resume PDF</span>
          </a>
        )}

        <CopyEmailButton
          label={profile.email}
          variant="secondary"
          className="hover:border-accent/45"
        />
      </div>
    </section>
  );
}
