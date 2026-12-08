// ============================================================================
// CENTRAL PORTFOLIO CONFIGURATION
// Replace the placeholder values below with your real bio, stack, experience,
// and projects. All pages, the 3D layers HUD, and the Ctrl+K command palette
// read directly from this file.
// ============================================================================

export type LayerId = "frontend" | "api" | "data";

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface Profile {
  name: string;
  monogram: string;
  // Drop your Apple Memoji or avatar PNG into public/avatar.png and set avatarUrl: "/avatar.png"
  avatarUrl?: string;
  role: string;
  headline: string;
  bio: string;
  location: string;
  timezone: string;
  availability: {
    available: boolean;
    label: string;
  };
  email: string;
  resumeUrl: string;
  socials: SocialLink[];
}

export interface StackLayer {
  id: LayerId;
  label: string;
  shortLabel: string;
  summary: string;
  accentHex: string;
  technologies: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  impact: string;
  highlights: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectDecision {
  title: string;
  detail: string;
}

export interface ProjectCaseStudy {
  problem: string;
  architecture: string[];
  decisions: ProjectDecision[];
  outcome: string;
}

export interface ProjectMilestone {
  label: string;
  date: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  status: string;
  accent: LayerId;
  summary: string;
  stack: string[];
  milestones: ProjectMilestone[];
  metrics: ProjectMetric[];
  links: {
    live?: string;
    github: string;
  };
  caseStudy: ProjectCaseStudy;
}

export const profile: Profile = {
  // Replace with your real details
  name: "Alex Chen",
  monogram: "AC",
  role: "Full-Stack Software Engineer",
  headline: "I build fast, resilient web products from database schema to 60fps UI.",
  bio: "Full-stack engineer focused on TypeScript, Next.js, and pragmatic backend architecture. I care about type-safe APIs, sub-second perceived latency, and interfaces that feel crisp and intentional.",
  location: "Singapore",
  timezone: "Asia/Singapore",
  availability: {
    available: true,
    label: "Open to Full-Stack Roles",
  },
  email: "hello@alexchen.dev",
  resumeUrl: "/resume.pdf",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/your-username",
      handle: "@your-username",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/your-username",
      handle: "in/your-username",
    },
    {
      label: "X / Twitter",
      href: "https://x.com/your-username",
      handle: "@your-username",
    },
  ],
};

export const stackLayers: StackLayer[] = [
  {
    id: "frontend",
    label: "Frontend & UI",
    shortLabel: "Frontend",
    summary: "Accessible, motion-rich interfaces with strict TypeScript & Swiss precision.",
    accentHex: "#f97316",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "HTML / CSS",
    ],
  },
  {
    id: "api",
    label: "Backend & APIs",
    shortLabel: "API",
    summary: "Type-safe endpoints, background workers, caching, and auth flows.",
    accentHex: "#fb923c",
    technologies: [
      "Node.js",
      "PostgreSQL",
      "Drizzle / Prisma",
      "REST & GraphQL",
      "Redis",
      "OAuth / JWT",
    ],
  },
  {
    id: "data",
    label: "Data & Infra",
    shortLabel: "Data",
    summary: "Containerized services, CI/CD pipelines, and edge deployments.",
    accentHex: "#d97706",
    technologies: [
      "Docker",
      "Vercel",
      "AWS / Cloudflare",
      "GitHub Actions",
      "Linux",
      "Playwright",
    ],
  },
];

export const experience: ExperienceItem[] = [
  {
    period: "2025 — Present",
    role: "Independent Full-Stack Developer",
    organization: "Product & Open-Source Projects",
    location: "Remote",
    impact:
      "Designing and shipping end-to-end web applications with Next.js, PostgreSQL, and real-time event pipelines.",
    highlights: ["Type-safe monorepos", "Real-time UI", "Automated CI/CD"],
  },
  {
    period: "Summer 2024",
    role: "Software Engineering Intern",
    organization: "Acme Cloud Systems",
    location: "Singapore",
    impact:
      "Built internal telemetry dashboards and optimized PostgreSQL reporting queries, cutting p95 API latency by 42%.",
    highlights: ["Next.js", "PostgreSQL Indexing", "REST APIs"],
  },
  {
    period: "2021 — 2025",
    role: "B.S. in Computer Science",
    organization: "National University",
    location: "Singapore",
    impact:
      "Focused on distributed systems, software engineering, databases, and human-computer interaction.",
    highlights: ["Systems & Databases", "Web Engineering", "Dean's List"],
  },
];

export const projects: Project[] = [
  {
    slug: "pulseboard-collab",
    title: "PulseBoard",
    tagline: "Real-time engineering issue & sprint workspace",
    year: "2026",
    status: "Live",
    accent: "frontend",
    summary:
      "A keyboard-first issue tracker with optimistic updates, live presence cursors, and a custom command palette for fast engineering triage.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "WebSockets"],
    milestones: [
      { label: "Architecture", date: "Jan 2026" },
      { label: "Realtime Engine", date: "Feb 2026" },
      { label: "Live · v1.2", date: "2026" },
    ],
    metrics: [
      { label: "Optimistic UI", value: "<12ms" },
      { label: "Keyboard Actions", value: "25+" },
      { label: "Lighthouse", value: "99/100" },
    ],
    links: {
      live: "https://example.com/pulseboard",
      github: "https://github.com/your-username/pulseboard",
    },
    caseStudy: {
      problem:
        "Small engineering teams often find enterprise project trackers sluggish and mouse-heavy, causing developers to skip updating ticket states during active sprints.",
      architecture: [
        "Next.js App Router frontend with React Server Components for initial board hydration and zero waterfall loading.",
        "Optimistic mutation queue on the client backed by idempotent REST endpoints and PostgreSQL transactions.",
        "Lightweight WebSocket broadcast channel syncing status changes and active viewers across connected tabs.",
      ],
      decisions: [
        {
          title: "Optimistic state with deterministic rollback",
          detail:
            "Every drag-and-drop or shortcut mutation updates local state immediately and reconciles against server timestamps, preventing UI flicker on slow networks.",
        },
        {
          title: "Single-schema validation across client and server",
          detail:
            "Shared TypeScript schemas validate both form inputs and API payloads, eliminating drift between UI state and database constraints.",
        },
      ],
      outcome:
        "Delivered a responsive workspace capable of handling 1,000+ issues per board with instant filtering and full keyboard navigation.",
    },
  },
  {
    slug: "streamledger-analytics",
    title: "StreamLedger",
    tagline: "Event-driven telemetry ingestion & live query dashboard",
    year: "2025",
    status: "Case Study",
    accent: "api",
    summary:
      "High-throughput webhook and event ingestion pipeline with Redis buffering, batch PostgreSQL writes, and an interactive latency explorer.",
    stack: ["Node.js", "PostgreSQL", "Redis", "Docker", "Tailwind CSS"],
    milestones: [
      { label: "Redis Buffer", date: "Sep 2025" },
      { label: "Batch Writer", date: "Nov 2025" },
      { label: "Load Verified", date: "2025" },
    ],
    metrics: [
      { label: "Throughput", value: "4.5k/s" },
      { label: "p95 Query", value: "38ms" },
      { label: "Batch Ratio", value: "50:1" },
    ],
    links: {
      github: "https://github.com/your-username/streamledger",
    },
    caseStudy: {
      problem:
        "Direct per-request inserts into a relational database under bursty webhook traffic caused connection pool exhaustion and spiky dashboard queries.",
      architecture: [
        "Stateless Node.js ingestion edge validates HMAC signatures and pushes events into Redis streams.",
        "Dedicated worker batches events into bulk PostgreSQL COPY/INSERT operations every 250ms.",
        "Pre-aggregated rollup tables power sub-50ms p95 time-series charts in the web console.",
      ],
      decisions: [
        {
          title: "Buffered batch writes over synchronous inserts",
          detail:
            "Decoupling HTTP acknowledgement from disk persistence kept ingestion p99 under 15ms even during 10x traffic spikes.",
        },
        {
          title: "Time-bucketed materialized summaries",
          detail:
            "Hourly rollups avoid full-table scans on raw event logs while preserving drill-down capability for recent windows.",
        },
      ],
      outcome:
        "Reduced database CPU utilization by 64% under synthetic load tests while keeping dashboard queries consistently fast.",
    },
  },
  {
    slug: "flagship-bento-portfolio",
    title: "Kinetic Bento Portfolio",
    tagline: "This warm-minimalist bento showcase & scroll-driven motion system",
    year: "2026",
    status: "Live",
    accent: "data",
    summary:
      "Built as a flagship demonstration of engineering craft: scroll-driven motion, monochrome tech logo grids, native top-layer <dialog> command palette, and zero-FOUC warm light/dark theming.",
    stack: ["Next.js", "Motion", "Tailwind CSS v4", "TypeScript"],
    milestones: [
      { label: "Kahel System", date: "2026" },
      { label: "Scroll Motion", date: "2026" },
      { label: "Live · Open", date: "2026" },
    ],
    metrics: [
      { label: "Motion Engine", value: "Scroll + Spring" },
      { label: "Theme FOUC", value: "0ms" },
      { label: "A11y Motion", value: "Full" },
    ],
    links: {
      live: "/",
      github: "https://github.com/your-username/digital-portfolio",
    },
    caseStudy: {
      problem:
        "Early-career portfolios with only a few projects often feel sparse or rely on heavy external 3D assets that hurt load time and accessibility.",
      architecture: [
        "Modular Bento Grid layout balancing a personal profile card, monochrome tech logos, expandable experience accordions, and deep project case studies.",
        "Scroll-driven Motion reveals and spring micro-interactions with zero WebGL overhead.",
        "Native `<dialog>` command palette (`Ctrl+K`) and CSS `light-dark()` color-scheme theming following modern web standards.",
      ],
      decisions: [
        {
          title: "Scroll-driven motion over heavy 3D assets",
          detail:
            "Using compositor-friendly Motion transforms and monochrome SVG tech logos keeps the bundle ultra-lean and adapts seamlessly to warm Light & Dark mode.",
        },
        {
          title: "Centralized typed data layer",
          detail:
            "All profile, stack, experience, and case study content lives in `src/data/portfolio.ts` for effortless updates as new projects ship.",
        },
      ],
      outcome:
        "Serves as a fast, accessible, and extensible home base that demonstrates full-stack engineering rigor on first impression.",
    },
  },
];
