# Portfolio Website — Build Plan

**Project:** Personal Portfolio for Abdullah Naeem
**Positioning:** _"A Software Engineer who builds intelligent AI-powered software."_
**Benchmark:** Portfolio quality on par with engineers at Vercel, Anthropic, Stripe, OpenAI, Linear.

---

## Tech Stack (locked)

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| UI | React 19, Tailwind CSS, shadcn/ui |
| Animation | Framer Motion |
| Icons | Lucide React |
| 3D | React Three Fiber — **only if it earns its place** (hero accent), lazy-loaded |
| Fonts | Space Grotesk (headings), Inter (body) — via `next/font` |
| Deploy target | Vercel |

**Constraints:** No unnecessary dependencies. Production-quality code. Lighthouse > 95 (Performance + Accessibility).

---

## Design System (locked)

```
Background      #050505
Cards / Surface #101010
Accent          Electric Blue → Cyan gradient
Text            White (headings) / Muted Gray (body)
Treatments      Subtle glassmorphism · rounded corners · soft shadows · gradient borders
Mode            Dark only
```

Headings: very bold, large, generous spacing. Body: Inter, comfortable line-height.

---

# Phases

## Phase 0 — Foundation & Scaffolding
**Goal:** A running Next.js app with the design system wired in. No content yet.

- [ ] `create-next-app` (TS, Tailwind, App Router, ESLint)
- [ ] Install deps: `framer-motion`, `lucide-react`, shadcn/ui init, (`@react-three/fiber` + `three` deferred)
- [ ] Configure `next/font` for Space Grotesk + Inter
- [ ] Define Tailwind theme tokens (colors, radii, shadows, gradient utilities) in `tailwind.config.ts` + `globals.css`
- [ ] Set up folder structure (below)
- [ ] Base layout, dark background, font variables on `<html>`
- [ ] Reusable primitives: `GradientBorder`, `GlassCard`, `Section`, `SectionTitle`, `Container`

**Folder structure**
```
app/                  # routes, layout, metadata, sitemap, robots
components/
  ui/                 # shadcn + low-level primitives
  sections/           # Hero, About, Skills, Experience, Projects, ...
  shared/             # Navbar, Footer, CursorGlow, ScrollProgress, Loader
hooks/                # useMousePosition, useScrollProgress, useInView, ...
lib/                  # utils, animation variants, cn()
constants/            # skills, projects, experience, nav, socials (typed data)
types/                # shared TS types
public/               # images, resume.pdf, og image, favicons
styles/               # globals.css and any extra css
assets/               # raw source assets
```

**Exit criteria:** App boots, fonts render, colors match, primitives storybook-able.

---

## Phase 1 — Global Chrome & Premium Interactions
**Goal:** The "feel" layer that every section inherits.

- [ ] **Navbar** — sticky, transparent → blurred on scroll, smooth-scroll anchors (Home, About, Experience, Projects, Skills, Resume, Contact), highlighted Resume button, active-section indicator, mobile drawer
- [ ] **Animated page loader** (first paint only)
- [ ] **Scroll progress indicator** (top bar)
- [ ] **Cursor glow** (desktop, pointer-fine only; disabled for touch / reduced-motion)
- [ ] **Smooth scrolling** (Lenis or CSS scroll-behavior — pick lightest that hits perf budget)
- [ ] **Back-to-top button**
- [ ] **Availability badge** — "Open to Software Engineering Opportunities"
- [ ] Reusable motion helpers: `MagneticButton`, `TiltCard`, `RevealOnScroll`, `Parallax`
- [ ] `prefers-reduced-motion` respected globally

**Exit criteria:** Navigate, scroll, hover all feel premium on an empty page.

---

## Phase 2 — Hero (the strongest section)
**Goal:** Communicate the identity in under 3 seconds.

- [ ] Headline: **Abdullah Naeem** / Software Engineer / "Building AI-powered software experiences."
- [ ] **Rotating titles** (not typing): Software Engineer → AI Developer → Full Stack Engineer → React Native Developer → LLM Enthusiast
- [ ] Sub-line: _"I enjoy building intelligent applications that combine AI, scalable backend systems, and intuitive user experiences."_
- [ ] Buttons: **View Projects**, **Download Resume** (primary) · **Let's Connect** (secondary) — all magnetic
- [ ] Social icons: GitHub, LinkedIn, Email
- [ ] Background stack (all very subtle, layered, perf-budgeted):
  - animated gradient
  - grid
  - glow
  - mouse-follow light
  - floating particles
  - _optional_ R3F accent (lazy + `dynamic(..., { ssr:false })`) only if it stays under budget

**Exit criteria:** Hero reads as premium; LCP element is text, not heavy media.

---

## Phase 3 — Content Sections
**Goal:** Build each section against typed data in `constants/`.

### 3a — About
- Portrait placeholder, compelling intro (CS @ COMSATS, AI focus, real-world problems)
- Interest mentions: LLMs, Generative AI, Agentic AI, AI Evaluations, Backend, Cloud, RAG, Knowledge Graphs, Prompt Engineering
- **Animated stat cards** (scroll-triggered counters): `3+` Projects · `20+` Technologies · `1` Experience · `2026` Graduate

### 3b — Skills
- **Animated tech cards** (no progress bars), grouped & individually animated:
  Programming · Frontend · Mobile · Backend · AI · Databases · Tools
- Per-category stagger reveal

### 3c — Experience
- Animated timeline (reveals on scroll)
- **ChatPandas — Data Migration Executive**: data migration, validation, system migration, process optimization

### 3d — Featured Projects
- Premium cards: large image, description, tech chips, GitHub / Live Demo / Case Study, hover animation
- **Search / filter** by tech
- Projects: **Learning SAMpai**, **Vital**, **SneakerVault** (data in `constants/projects.ts`)
- Each project → **detail page or modal**: Problem · Solution · Architecture · Tech Stack · Challenges · Screenshots · Lessons Learned

### 3e — Education
- Timeline: BS CS — COMSATS (2026) · A Levels — Garrison Academy

### 3f — Interests
- Animated chips: Generative AI, Agentic AI, Prompt Engineering, AI Evaluations, AI Integrations, Full Stack Development

### 3g — Resume
- Large card, preview placeholder, **Download Resume** + **View Resume**

### 3h — Contact
- Heading: **"Let's Build Something Together"**
- Fields: Name, Email, Message (animated labels), gradient submit button
- Below: GitHub, LinkedIn, Email, Location
- Client validation; wire submit to a server action / form endpoint (e.g. Resend or mailto fallback)

### 3i — Footer
- Copyright, nav, socials, _"Designed & Built by Abdullah Naeem."_

**Extras during this phase:** GitHub contribution heatmap placeholder, section reveal animations everywhere.

**Exit criteria:** All sections content-complete, animate on scroll, responsive on mobile.

---

## Phase 4 — SEO, Metadata & Assets
- [ ] Next Metadata API: title, description, keywords
- [ ] Open Graph + Twitter card (custom OG image)
- [ ] Schema.org `Person` JSON-LD
- [ ] Favicons (full set) + `manifest`
- [ ] `robots.txt` + `sitemap.xml` (App Router conventions)

---

## Phase 5 — Performance & Accessibility Pass
- [ ] `next/image` for all images, proper `sizes`, blur placeholders
- [ ] `dynamic()` imports for heavy/below-fold (R3F, heatmap, modals)
- [ ] Lazy-load particles & 3D; pause offscreen
- [ ] Audit: semantic landmarks, focus states, keyboard nav, color contrast, alt text, ARIA on interactive bits
- [ ] Honor `prefers-reduced-motion` end-to-end
- [ ] Lighthouse: Performance > 95, Accessibility > 95
- [ ] Bundle check — drop anything unused

---

## Phase 6 — QA, Polish & Deploy
- [ ] Cross-browser + responsive (mobile / tablet / desktop / ultrawide)
- [ ] Animation timing/easing consistency review
- [ ] Replace all placeholders (portrait, resume.pdf, project screenshots, real links)
- [ ] Deploy to Vercel, verify OG preview + meta in production
- [ ] Final read-through against the "3–5 minute exploration" goal

---

## Content & Assets Checklist (need from you)
- [ ] Professional portrait image
- [ ] `resume.pdf`
- [ ] Real GitHub / LinkedIn / email links
- [ ] Project screenshots (Learning SAMpai, Vital, SneakerVault)
- [ ] Live demo + repo URLs per project
- [ ] Any case-study detail you want beyond the prompt text

---

## Definition of Done
A recruiter spends 3–5 minutes and walks away thinking:
> _"This engineer doesn't just build websites. He builds complete AI-powered software systems."_

Every animation, component, and section reinforces that single impression.
