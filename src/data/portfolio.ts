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
    slug: "aim-gcf-portal",
    title: "AIM Global Citizenship Fund (GCF) Portal",
    tagline: "Centralized student mobility funding portal for Ateneo de Davao University",
    year: "2025",
    status: "Live",
    accent: "api",
    summary:
      "Contributed to a centralized Laravel web portal supporting Global Citizenship Fund applications, evaluation workflows, and reporting for Ateneo de Davao University students.",
    stack: ["Laravel", "PHP", "SQL", "REST APIs", "Web Development"],
    milestones: [
      { label: "Arisen Lab OJT", date: "2025" },
      { label: "Testing & QA", date: "2025" },
      { label: "Live Portal", date: "2025" },
    ],
    metrics: [
      { label: "Org", value: "Arisen Lab" },
      { label: "Status", value: "Live Portal" },
      { label: "Framework", value: "Laravel" },
    ],
    links: {
      live: "https://gcf.arisenlab.org/",
    },
    caseStudy: {
      problem:
        "Managing student mobility funding applications, evaluations, and reporting across university offices needed a centralized, transparent web platform accessible to Ateneo de Davao University students.",
      architecture: [
        "Built on Laravel to unify student Global Citizenship Fund applications, evaluation workflows, and reporting.",
        "Developed in collaboration with the Ateneo Internationalization for Mindanao Office (AIMO), Research in Information Systems and Software Engineering Laboratory (RIISSEL), and University Information Technology Office (UITO).",
        "Supported through iterative coding, debugging, system testing, and technical documentation during OJT at Arisen Lab.",
      ],
      decisions: [
        {
          title: "Centralized web workflow over fragmented manual tracking",
          detail:
            "Structuring applications, evaluation, and reporting inside a single Laravel portal improved transparency and accessibility for students and reviewers.",
        },
        {
          title: "Cross-office testing and documentation",
          detail:
            "Pairing feature development with systematic debugging, testing, and documentation helped keep the portal reliable across university stakeholders.",
        },
      ],
      outcome:
        "Shipped a live production portal at gcf.arisenlab.org supporting student mobility funding workflows for Ateneo de Davao University.",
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
