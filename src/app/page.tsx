import { Briefcase } from "lucide-react";
import { profile, projects } from "@/data/portfolio";
import { HeroIdentityTile } from "@/components/hero-identity-tile";
import { HeroProfileTile } from "@/components/hero-profile-tile";
import { HeroParallaxGrid } from "@/components/hero-parallax-grid";
import { StackBentoTile } from "@/components/stack-bento-tile";
import { ProjectTrackCard } from "@/components/project-track-card";
import { ContactTile } from "@/components/contact-tile";
import { BentoReveal } from "@/components/bento-reveal";
import { ExperienceAccordion } from "@/components/experience-accordion";
import { BrandMark } from "@/components/brand-mark";

export default function HomePage() {
  return (
    <div className="relative overflow-x-clip">
      <HeroParallaxGrid />

      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Row 1: Hero Identity + Profile & Live Status Card */}
          <div className="lg:col-span-7">
            <HeroIdentityTile />
          </div>
          <div className="lg:col-span-5">
            <HeroProfileTile />
          </div>

          {/* Row 2: Full-Width Monochrome Tech Stack Grid */}
          <BentoReveal delay={0.08} className="lg:col-span-12">
            <StackBentoTile />
          </BentoReveal>

          {/* Row 3: Scroll-Driven Editorial Track Featured Projects */}
          <section
            id="projects"
            aria-labelledby="projects-heading"
            className="pt-6 lg:col-span-12"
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
                Click any project for architecture notes &amp; engineering decisions.
              </p>
            </div>

            <div className="space-y-4">
              {projects.map((project, idx) => (
                <ProjectTrackCard
                  key={project.slug}
                  project={project}
                  index={idx}
                />
              ))}
            </div>
          </section>

          {/* Row 4: Expandable Experience Accordions + Contact Tile */}
          <section
            id="experience"
            aria-labelledby="experience-heading"
            className="bento-card rounded-3xl p-6 lg:col-span-7"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-accent">
                  03 // Background
                </span>
                <h2
                  id="experience-heading"
                  className="mt-1 text-xl font-semibold tracking-tight text-fg"
                >
                  Experience &amp; Education
                </h2>
              </div>
              <Briefcase className="size-5 text-muted" aria-hidden="true" />
            </div>

            <ExperienceAccordion />
          </section>

          <div className="lg:col-span-5">
            <ContactTile />
          </div>
        </div>

        <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-subtle pt-6 text-xs text-muted sm:flex-row">
          <div className="flex items-center gap-2">
            <BrandMark className="size-4 shrink-0 text-fg/80" />
            <p>
              © 2026 {profile.name}. Built with Next.js, Motion &amp; Tailwind CSS.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-mono">
            <a href="/llms.txt" className="transition-colors hover:text-accent">
              llms.txt
            </a>
            <span aria-hidden="true" className="text-subtle-strong">
              ·
            </span>
            <a href="/portfolio.json" className="transition-colors hover:text-accent">
              portfolio.json
            </a>
            <span aria-hidden="true" className="text-subtle-strong">
              ·
            </span>
            <span>
              Edit <code className="text-fg">src/data/portfolio.ts</code>
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
