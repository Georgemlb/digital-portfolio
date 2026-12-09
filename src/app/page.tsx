import { Suspense } from "react";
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
import {
  GitHubContributions,
  GitHubContributionsSkeleton,
} from "@/components/github-contributions";
import {
  ScrollTimelineSpine,
  TimelineItem,
} from "@/components/scroll-timeline-spine";

export default function HomePage() {
  return (
    <div id="top" className="relative overflow-x-clip">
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

          {/* Row 2: 01 // Scroll-Driven Editorial Track Featured Projects */}
          <section
            id="projects"
            aria-labelledby="projects-heading"
            className="scroll-mt-24 pt-6 lg:col-span-12"
          >
            <BentoReveal yOffset={10}>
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
            </BentoReveal>

            <ScrollTimelineSpine>
              <div className="space-y-5">
                {projects.map((project, idx) => (
                  <TimelineItem key={project.slug}>
                    <ProjectTrackCard project={project} index={idx} />
                  </TimelineItem>
                ))}
              </div>
            </ScrollTimelineSpine>
          </section>

          {/* Row 3: 02 // Full-Width Monochrome Tech Stack Grid */}
          <BentoReveal delay={0.05} className="pt-2 lg:col-span-12">
            <StackBentoTile />
          </BentoReveal>

          {/* Row 3.5: Live GitHub Contribution Grid */}
          <BentoReveal delay={0.06} className="lg:col-span-12">
            <Suspense fallback={<GitHubContributionsSkeleton />}>
              <GitHubContributions />
            </Suspense>
          </BentoReveal>

          {/* Row 4: 03 // Expandable Experience Accordions + 04 // Contact Tile */}
          <BentoReveal delay={0.06} className="lg:col-span-7">
            <section
              id="experience"
              aria-labelledby="experience-heading"
              className="bento-card h-full scroll-mt-24 rounded-3xl p-6"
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
          </BentoReveal>

          <BentoReveal delay={0.12} className="lg:col-span-5">
            <ContactTile />
          </BentoReveal>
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
            <a href="#top" className="transition-colors hover:text-accent">
              top ↑
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
