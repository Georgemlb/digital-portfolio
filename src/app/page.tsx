import { Briefcase } from "lucide-react";
import { profile, projects } from "@/data/portfolio";
import { HeroIdentityTile } from "@/components/hero-identity-tile";
import { HeroProfileTile } from "@/components/hero-profile-tile";
import { StackBentoTile } from "@/components/stack-bento-tile";
import { ProjectTrackCard } from "@/components/project-track-card";
import { ContactTile } from "@/components/contact-tile";
import { ExperienceAccordion } from "@/components/experience-accordion";
import { BrandMark } from "@/components/brand-mark";

export default function HomePage() {
  return (
    <div id="top" className="relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="hero-horizon-grid pointer-events-none absolute inset-x-0 top-0 h-[400px] opacity-70"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Row 1: Hero Identity + Profile & Availability Card */}
          <div className="lg:col-span-7">
            <HeroIdentityTile />
          </div>
          <div className="lg:col-span-5">
            <HeroProfileTile />
          </div>

          {/* Row 2: 01 // Featured Projects */}
          <section
            id="projects"
            aria-labelledby="projects-heading"
            className="scroll-mt-24 pt-6 lg:col-span-12"
          >
            <div className="mb-5 flex flex-wrap items-end justify-between gap-2 px-1">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-accent">
                  01 // Selected Engineering Work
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

            <div className="relative space-y-5 pl-6 sm:pl-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 bottom-4 left-1.5 w-[2px] rounded-full bg-gradient-to-b from-accent-vivid via-accent/60 to-subtle sm:left-2.5"
              />
              {projects.map((project, idx) => (
                <div key={project.slug} className="relative">
                  <span
                    aria-hidden="true"
                    className="timeline-bead-active pointer-events-none absolute top-7 -left-[23px] z-10 size-3 rounded-full border-2 border-accent-vivid bg-accent-vivid sm:-left-[31px]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[33px] -left-[11px] h-px w-3 bg-gradient-to-r from-accent/65 to-transparent sm:-left-[19px] sm:w-5"
                  />
                  <ProjectTrackCard project={project} index={idx} />
                </div>
              ))}
            </div>
          </section>

          {/* Row 3: 02 // Core Engineering Stack */}
          <div className="pt-2 lg:col-span-12">
            <StackBentoTile />
          </div>

          {/* Row 4: 03 // Background (Full-Width) */}
          <section
            id="experience"
            aria-labelledby="experience-heading"
            className="bento-card scroll-mt-24 rounded-3xl p-6 sm:p-7 lg:col-span-12"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-accent">
                  03 // Background
                </span>
                <h2
                  id="experience-heading"
                  className="mt-1 text-xl font-semibold tracking-tight text-fg sm:text-2xl"
                >
                  Experience &amp; Education
                </h2>
              </div>
              <Briefcase className="size-5 text-muted" aria-hidden="true" />
            </div>

            <ExperienceAccordion />
          </section>

          {/* Row 5: 04 // Contact (Full-Width) */}
          <div className="lg:col-span-12">
            <ContactTile />
          </div>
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
