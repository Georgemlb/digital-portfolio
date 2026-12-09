// ============================================================================
// CENTRAL PORTFOLIO CONFIGURATION
// All pages, the Hero Profile card, and the Ctrl+K command palette / terminal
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
    github?: string;
  };
  caseStudy: ProjectCaseStudy;
}

export const profile: Profile = {
  name: "George Balungay",
  monogram: "GB",
  // Drop your Apple Memoji or avatar PNG into public/avatar.png and set avatarUrl: "/avatar.png"
  avatarUrl: undefined,
  role: "Full-Stack Developer & CS Graduate",
  headline: "I build practical full-stack web apps and computer vision systems.",
  bio: "Computer Science graduate from Ateneo de Davao University with hands-on experience shipping Laravel web portals, React & Django applications, Flutter mobile apps, and real-time YOLOv8 computer vision pipelines.",
  location: "Davao City, Philippines",
  timezone: "Asia/Manila",
  availability: {
    available: true,
    label: "Open to Junior Developer Roles",
  },
  email: "georgebalungay2@gmail.com",
  resumeUrl: "/resume.pdf",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/Georgemlb",
      handle: "@Georgemlb",
    },
    {
      label: "Email",
      href: "mailto:georgebalungay2@gmail.com",
      handle: "georgebalungay2@gmail.com",
    },
  ],
};

export const stackLayers: StackLayer[] = [
  {
    id: "frontend",
    label: "Frontend & UI",
    shortLabel: "Frontend",
    summary: "Responsive, component-driven interfaces with React, Vue.js, and Tailwind CSS.",
    accentHex: "#f97316",
    technologies: [
      "React",
      "Vue.js",
      "Tailwind CSS",
      "JavaScript",
      "Vite",
      "HTML / CSS",
    ],
  },
  {
    id: "api",
    label: "Backend & Mobile",
    shortLabel: "Backend",
    summary: "Server-side web frameworks, REST APIs, relational data, and Flutter mobile apps.",
    accentHex: "#fb923c",
    technologies: [
      "Laravel",
      "Django",
      "Python",
      "PHP",
      "Flutter",
      "SQL",
    ],
  },
  {
    id: "data",
    label: "AI/CV & Tools",
    shortLabel: "AI & Tools",
    summary: "Real-time object detection, OCR pipelines, version control, and deployment.",
    accentHex: "#d97706",
    technologies: [
      "YOLOv8",
      "EasyOCR",
      "Roboflow",
      "Git & GitHub",
      "Linux",
      "Vercel",
    ],
  },
];

export const experience: ExperienceItem[] = [
  {
    period: "2025",
    role: "Junior Developer (OJT)",
    organization: "Arisen Lab",
    location: "Davao City, Philippines",
    impact:
      "Contributed to the AIM Global Citizenship Fund (GCF) portal built with Laravel in collaboration with the Ateneo Internationalization for Mindanao Office, RIISSEL, and UITO—supporting feature development, debugging, system testing, and documentation.",
    highlights: ["Laravel", "Web Development", "System Testing"],
  },
  {
    period: "2026",
    role: "B.S. in Computer Science",
    organization: "Ateneo de Davao University",
    location: "Davao City, Philippines",
    impact:
      "Completed undergraduate studies in Computer Science and built a dual-camera Real-Time Multi-Stage Vehicle Orientation Classification & License Plate Recognition thesis using YOLOv8, EasyOCR, Roboflow, structured pruning, and quantization-aware training.",
    highlights: ["Computer Science", "YOLOv8 & EasyOCR", "Model Optimization"],
  },
];

export const projects: Project[] = [
  {
    slug: "ddn-record-system",
    title: "DDN Record System",
    tagline:
      "Counter operations, multi-ledger accounting, and daily settlement platform for DDN Travel & Ticketing Services",
    year: "2026",
    status: "Live",
    accent: "data",
    summary:
      "Full-stack internal record management and financial tracking system built for DDN Travel & Ticketing Services (Toril, Davao City), combining a public customer storefront with authenticated counter workflows, GCash and flight portal ledgers, daily cash settlements, and automated balance verification.",
    stack: [
      "Laravel 13",
      "Vue 3",
      "Inertia.js v3",
      "TypeScript",
      "Tailwind CSS v4",
      "PostgreSQL",
    ],
    milestones: [
      { label: "Core Ledger", date: "Aug 2026" },
      { label: "203 Pest Tests", date: "Nov 2026" },
      { label: "Render + Neon", date: "Dec 2026" },
    ],
    metrics: [
      { label: "Test Suite", value: "203 Pest" },
      { label: "Static Analysis", value: "PHPStan L7" },
      { label: "Delivery", value: "55 PRs" },
    ],
    links: {
      live: "https://ddn-record-system.onrender.com/",
    },
    caseStudy: {
      problem:
        "Travel and ticketing counters juggle airline and ferry bookings, PSA document requests, translations, remittances, split Cash/GCash payments, prepaid flight portal balances, and end-of-day drawer settlements—making manual logs prone to reconciliation errors and balance drift.",
      architecture: [
        "Built as a typed full-stack monolith using Laravel 13 (PHP 8.4), Inertia.js v3, Vue 3, TypeScript, Wayfinder, Tailwind CSS v4, Reka-UI / shadcn-vue, and Chart.js reporting.",
        "Models 7 service lines (airline, ferry, translation, PSA documents, online assistance, printing, remittance) with locked sequential references (TRX-YYYYMMDD-0001), customer directory merging, partial and split Cash/GCash payments, soft-delete recovery, and expense reimbursements.",
        "Maintains dedicated GCash and Flight Portal Deposit ledgers with balance anchors, intra-day sort-order reordering, running balance recalculation, CSV exports, and Daily Settlements tracking opening cash, inflows/outflows, and drawer discrepancies.",
        "Enforces Admin and Staff role boundaries via Laravel Fortify, Gates, and Policies with automated authentication and action activity logs plus custom Artisan utilities (ddn:verify-balances, ddn:backup).",
        "Containerized with a multi-stage FrankenPHP Alpine Dockerfile on Render (Singapore) backed by Neon PostgreSQL and automated nightly GitHub Actions pg_dump backups, verified by 203 Pest tests and Larastan PHPStan Level 7.",
      ],
      decisions: [
        {
          title: "Automated financial integrity auditing over blind CRUD",
          detail:
            "Built the ddn:verify-balances Artisan command to audit transaction payment sums, split-payment equations, GCash and Flight Portal running balance chains, and daily settlement drawer math—with a deterministic --fix repair mode.",
        },
        {
          title: "Typed monolith with Inertia v3 & Wayfinder",
          detail:
            "Pairing Laravel 13 with Inertia.js v3, Vue 3, and Wayfinder avoided maintaining a separate API client while enforcing strict types end-to-end across PHPStan Level 7 and vue-tsc.",
        },
        {
          title: "Resilient $0/mo cloud stack with nightly backups",
          detail:
            "Co-located FrankenPHP Docker on Render Singapore with Neon PostgreSQL and a scheduled GitHub Actions pg_dump workflow (60-day artifact retention) to eliminate ephemeral-disk data loss.",
        },
        {
          title: "Public storefront paired with discrete staff portal",
          detail:
            "Serves DDN's customer-facing services landing page at / while gating counter transactions, financial ledgers, reports, and system configuration behind Fortify authentication.",
        },
      ],
      outcome:
        "Delivered across 55 pull requests and 203 automated Pest feature tests, live at ddn-record-system.onrender.com as an operations and accounting platform for DDN Travel & Ticketing Services. Source repository is private.",
    },
  },
  {
    slug: "aim-gcf-portal",
    title: "AIM Global Citizenship Fund (GCF) Web Portal",
    tagline:
      "Centralized student mobility grant application, evaluation, and reporting portal for Ateneo de Davao University",
    year: "2025",
    status: "Live",
    accent: "api",
    summary:
      "Co-built as part of a 3-student OJT engineering team at ARISEn Lab—a live Laravel, Inertia.js, and Vue 3 portal streamlining Global Citizenship Fund applications, multi-role evaluations, and reporting for Ateneo de Davao University students and offices.",
    stack: [
      "Laravel",
      "Vue 3",
      "Inertia.js",
      "Tailwind CSS",
      "PHP",
      "Google OAuth",
    ],
    milestones: [
      { label: "3-Dev OJT Team", date: "2025" },
      { label: "QA & Rollout", date: "2025" },
      { label: "Live Portal", date: "2025" },
    ],
    metrics: [
      { label: "Team", value: "3 OJT Devs" },
      { label: "Status", value: "Live Portal" },
      { label: "Stack", value: "Laravel + Vue" },
    ],
    links: {
      live: "https://gcf.arisenlab.org/",
    },
    caseStudy: {
      problem:
        "Managing Global Citizenship Fund (GCF) subsidies for student international exposures, cultural exchanges, study visits, service-learning, trainings, competitions, and conferences required a centralized, transparent platform accessible to every Atenean and evaluating office.",
      architecture: [
        "Co-built collaboratively by a 3-student OJT team at ARISEn Lab alongside the Ateneo Internationalization for Mindanao Office (AIM) and the University Information Technology Office (UITO).",
        "Full-stack Laravel (PHP 8.3), Inertia.js, Vue 3, Tailwind CSS, and Vite web application deployed in production at gcf.arisenlab.org.",
        "ADDU-restricted Google OAuth authentication with public self-registration disabled so only verified university accounts access the portal.",
        "Structured 4-step student application flow covering ADDU Google sign-in, online application and document uploads (Letter of Intent, Notice of Acceptance, and department endorsement), submission for review, and real-time status tracking.",
        "Role-based workspaces serving Students (applications and tracking), Staff (application oversight), Reviewers/Evaluators (individual and peer evaluation views and summaries), and Admins (accounts, funding buckets, and evaluation thresholds).",
      ],
      decisions: [
        {
          title: "Institutional Google OAuth over open registration",
          detail:
            "Restricting login to ADDU Google accounts eliminated manual credential provisioning and ensured only eligible Ateneo students and authorized staff enter the grant workflow.",
        },
        {
          title: "Role-scoped evaluation and bucket administration",
          detail:
            "Separating Student, Staff, Evaluator, and Admin interfaces with configurable funding buckets and thresholds kept multi-office grant reviews organized and auditable.",
        },
      ],
      outcome:
        "Live in production at gcf.arisenlab.org supporting student mobility funding workflows for Ateneo de Davao University, built end-to-end by our 3-member OJT team at ARISEn Lab. Source repository is private to the organization.",
    },
  },
  {
    slug: "digital-portfolio",
    title: "Digital Portfolio",
    tagline: "Warm-minimalist developer portfolio with scroll-driven motion and CLI palette",
    year: "2026",
    status: "Live",
    accent: "frontend",
    summary:
      "Personal software engineering portfolio featuring scroll-driven animations, monochrome tech stack logos, expandable experience accordions, and a native <dialog> command & terminal palette.",
    stack: ["Next.js", "TypeScript", "Motion", "Tailwind CSS v4"],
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
      github: "https://github.com/Georgemlb/digital-portfolio",
    },
    caseStudy: {
      problem:
        "Needed a fast, recruiter-friendly home base that highlights real engineering work cleanly without bloated assets or distracting clutter.",
      architecture: [
        "App Router layout pairing a personal Profile & Live Status card with a full-width monochrome tech stack logo grid and editorial project track rows.",
        "Scroll-driven Motion reveals, floating pill navigation on scroll, and reduced-motion fallbacks across every animation.",
        "Native `<dialog>` command palette (`Ctrl+K`) with an interactive `>_ Terminal` mode plus static `/llms.txt` and `/portfolio.json` endpoints.",
      ],
      decisions: [
        {
          title: "Scroll-driven motion over heavy 3D assets",
          detail:
            "Using compositor-friendly Motion transforms and monochrome SVG tech logos keeps the bundle lean and adapts seamlessly to Light & Dark mode.",
        },
        {
          title: "Centralized typed data layer",
          detail:
            "All profile, stack, experience, and case study content lives in `src/data/portfolio.ts` for fast, clean updates via GitHub Flow PRs.",
        },
      ],
      outcome:
        "Serves as a clean, accessible, and extensible portfolio synced with automated GitHub Actions lint and build checks.",
    },
  },
];
