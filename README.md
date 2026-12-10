# George Balungay — Digital Portfolio

Personal engineering portfolio and case-study site for **George Balungay**, Full-Stack Developer and Computer Science graduate from Ateneo de Davao University.

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 with custom light/dark Kahel design tokens
- **Fonts:** Plus Jakarta Sans & JetBrains Mono via `next/font/google`
- **Icons:** Lucide React + custom SVG Orbit GB brand mark & architecture diagrams

## Architecture

- **Single Source of Truth:** All profile metadata, stack layers, experience, and project case studies live in [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **Server-First Rendering:** Static layout, hero cards, project cards, architecture diagrams, and case-study pages render as Server Components; interactive controls (`SiteHeader`, `CommandPalette`, `StackBentoTile`, `ExperienceAccordion`, `CopyEmailButton`, `LiveManilaClock`) are isolated client islands.
- **Security & SEO:** Configured with `poweredByHeader: false`, baseline security headers (`CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`), `robots.ts`, `sitemap.ts`, `opengraph-image.tsx`, and branded `not-found.tsx` / `error.tsx`.

## Updating Personal Assets

- **Resume PDF:** Place your finalized PDF at `public/resume.pdf` and set `resumeUrl: "/resume.pdf"` in `src/data/portfolio.ts` to enable Resume CTAs across the site.
- **LinkedIn:** Uncomment and update the `LinkedIn` entry in `profile.socials` inside `src/data/portfolio.ts`.
- **Avatar Photo (Optional):** Place a portrait at `public/avatar.png` and set `avatarUrl: "/avatar.png"` in `src/data/portfolio.ts`.

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL for `metadataBase`, `robots.txt`, and `sitemap.xml` | Falls back to `VERCEL_PROJECT_PRODUCTION_URL` or `http://localhost:3000` |

## Local Development & Verification

```bash
npm install
npm run dev      # Start local dev server
npm run lint     # Run ESLint
npm run build    # Build production bundle
```
