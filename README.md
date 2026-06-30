# Abdullah Naeem — Portfolio

A premium, dark/light personal portfolio for **Abdullah Naeem**, Software Engineer focused on AI, full-stack, and intelligent systems.

Built to communicate one thing: _this is an engineer who builds complete AI-powered software systems._

## Tech Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (CSS-first theming via `@theme`)
- **Framer Motion** — animations & interactions
- **Lucide** icons + custom brand SVGs
- Self-hosted fonts via `next/font` — Space Grotesk (headings), Inter (body)

## Features

- Dark **and** light themes with a no-flash inline script + smooth View-Transitions crossfade
- Hero with rotating titles, layered animated background (grid, gradient blobs, mouse-follow light, particles)
- Sections: About (animated stat counters + GitHub activity), Skills, Experience & Education timelines, filterable Projects with case-study modals, Interests, Resume, Contact
- Premium touches: page loader, scroll progress, cursor glow, magnetic buttons, tilt cards, scroll reveals, back-to-top
- Full SEO: metadata, Open Graph / Twitter cards (generated), Schema.org `Person`, generated favicon, `robots.txt`, `sitemap.xml`
- Accessibility: skip link, visible focus, AA contrast, `prefers-reduced-motion` honored end-to-end

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
```

## Configuration

All identity, links, and content live in `constants/`:

- `constants/site.ts` — name, role, email, social URLs, resume path, **and `url`** (set this to your deployed domain — it drives canonical/OG/sitemap)
- `constants/skills.ts`, `projects.ts`, `experience.ts`, `about.ts`, `interests.ts`, `socials.ts`

## Assets (in `public/`)

- `images/me.jpeg` — portrait
- `images/Resume.pdf` + `images/Resume-Preview.png` — resume & preview
- `images/projects/*` — project screenshots

## Project Structure

```
app/            routes, layout, metadata (icon, og image, robots, sitemap, manifest)
components/
  ui/           primitives (Button, GlassCard, Chip, Counter, Tilt, Magnetic, ...)
  sections/     Hero, About, Skills, Experience, Projects, ...
  shared/       Navbar, Footer, theme, page chrome
constants/      typed content & config
hooks/          useScrolled, useActiveSection
lib/            utils, motion variants, image helpers
types/          shared TypeScript types
```

## Deploy

Optimized for **Vercel**. Connect the GitHub repo and deploy — no extra config needed. Remember to set `siteConfig.url` to the final domain.

---

Designed & built by Abdullah Naeem.
