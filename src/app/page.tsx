import { Suspense } from "react";
import { profile, projects } from "@/data/portfolio";
import { HeroIdentityTile } from "@/components/hero-identity-tile";
import { HeroProfileTile } from "@/components/hero-profile-tile";
import { StackBentoTile } from "@/components/stack-bento-tile";
import { ProjectTrackCard } from "@/components/project-track-card";
import { ContactTile } from "@/components/contact-tile";
import { ExperienceAccordion } from "@/components/experience-accordion";
import { BrandMark } from "@/components/brand-mark";
import { Reveal } from "@/components/reveal";
import {
  GitHubContributions,
  GitHubContributionsSkeleton,
} from "@/components/github-contributions";

export default function HomePage() {
  return (
    <div id="top" className="relative overflow-x-clip">
      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Row 1: Hero Identity + Profile & Location Card */}
          <div className="lg:col-span-7">
            <HeroIdentityTile />
          </div>
          <div className="lg:col-span-5">
            <HeroProfileTile />
          </div>

          {/* Row 2: Featured Projects */}
          <section
            id="projects"
            aria-labelledby="projects-heading"
            className="scroll-mt-24 pt-6 lg:col-span-12"
          >
            <div className="mb-5 flex flex-wrap items-end justify-between gap-2 px-1">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-accent">
                  Selected Work
                </span>
                <h2
                  id="projects-heading"
                  className="mt-1 text-2xl font-semibold tracking-tight text-fg sm:text-3xl"
                >
                  Featured Projects
                </h2>
              </div>
              <p className="text-xs text-muted">
                Open any case study for architecture notes &amp; trade-offs.
              </p>
            </div>

            <div className="space-y-5">
              {projects.map((project, idx) => (
                <Reveal key={project.slug} delayMs={idx * 70}>
                  <ProjectTrackCard project={project} />
                </Reveal>
              ))}
            </div>
          </section>

          {/* Row 3: Core Engineering Stack */}
          <Reveal delayMs={40} className="pt-2 lg:col-span-12">
            <StackBentoTile />
          </Reveal>

          {/* Row 4: Live GitHub Contribution Graph */}
          <Reveal delayMs={50} className="lg:col-span-12">
            <Suspense fallback={<GitHubContributionsSkeleton />}>
              <GitHubContributions />
            </Suspense>
          </Reveal>

          {/* Row 5: Background (Full-Width) */}
          <Reveal delayMs={60} className="lg:col-span-12">
            <section
              id="experience"
              aria-labelledby="experience-heading"
              className="bento-card scroll-mt-24 rounded-3xl p-6 sm:p-8"
            >
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-accent">
                  Background
                </span>
                <h2
                  id="experience-heading"
                  className="mt-1 text-xl font-semibold tracking-tight text-fg sm:text-2xl"
                >
                  Experience &amp; Education
                </h2>
              </div>

              <ExperienceAccordion />
            </section>
          </Reveal>

          {/* Row 6: Contact (Full-Width) */}
          <Reveal delayMs={70} className="lg:col-span-12">
            <ContactTile />
          </Reveal>
        </div>

        <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-subtle pt-6 text-xs text-muted sm:flex-row">
          <div className="flex items-center gap-2">
            <BrandMark className="size-4 shrink-0 text-fg/80" />
            <p>
              © 2026 {profile.name}. Built with Next.js &amp; Tailwind CSS.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1 font-mono">
            {profile.socials.map((social) => (
              <span key={social.label} className="inline-flex items-center gap-1">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center px-2 transition-colors hover:text-accent"
                >
                  {social.label}
                </a>
                <span aria-hidden="true" className="text-subtle-strong">
                  ·
                </span>
              </span>
            ))}
            {profile.resumeUrl && (
              <span className="inline-flex items-center gap-1">
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center px-2 transition-colors hover:text-accent"
                >
                  Resume
                </a>
                <span aria-hidden="true" className="text-subtle-strong">
                  ·
                </span>
              </span>
            )}
            <a
              href="#top"
              className="inline-flex min-h-9 items-center px-2 transition-colors hover:text-accent"
            >
              Top ↑
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
