# Naim Hossen — Portfolio Frontend (v2.1)

A modern, dark-editorial portfolio application built with **Next.js 16 (App Router)**, **React**, **TypeScript**, **Tailwind CSS v4**, **GSAP**, and **Framer Motion**. Designed and engineered by **Naim Hossen** (Full Stack & AI Engineer).

- **Email:** `naimekattor@gmail.com`
- **GitHub:** [github.com/naimekattor](https://github.com/naimekattor)
- **LinkedIn:** [linkedin.com/in/naimekattor](https://linkedin.com/in/naimekattor)

---

## Tech Stack

- **Framework:** Next.js 16 (App Router), React, TypeScript
- **Styling & Theme System:** Tailwind CSS v4 (`@theme` CSS custom properties), `next-themes` (dark-first default with multi-palette switcher)
- **Typography:** `Bricolage Grotesque` (variable `opsz 96` display), `Manrope` (UI/body), `Instrument Serif` (italic editorial accents) via `next/font/google`
- **Animation & Interaction:** GSAP (`ScrollTrigger`), Framer Motion (`useSpring`, `useMotionValue`, `AnimatePresence`), Embla Carousel
- **AI & Analytics:** `@mlc-ai/web-llm`, `groq-sdk`, `@vercel/analytics`, `posthog-js`, `next-intl` (multi-language support)

---

## How It Was Implemented

### 1. Design System & Theme Architecture (`app/globals.css`, `app/layout.tsx`)
- **Dark-First Obsidian & Ember Palette:** Built around a `#07060a` obsidian canvas, `#f7efe9` warm alabaster text, subtle `1px` hairlines (`rgba(255, 255, 255, 0.12)`), and `#ff5a2a` → `#c8102e` ember-crimson accents.
- **Full `50`–`900` Dynamic Token Scale:** Every `primary-*` and `secondary-*` shade in Tailwind v4 `@theme` maps to CSS custom properties so switching palettes in `FloatingSideToolbar` updates every surface, border, and hover state consistently with WCAG AA contrast.

### 2. Home Page Experience (`app/page.tsx`)
- **Floating Frosted-Glass Navbar (`components/navbar.tsx`):** Translucent `backdrop-blur-2xl` pill navigation with active ember highlights, theme toggle, and mobile slide-out drawer.
- **Full-Viewport Editorial Hero (`components/hero.tsx`):**
  - `min-h-screen` layout with a **2-layer smoky background** (lower slow-drifting dark crimson/obsidian gradient + upper semi-transparent SVG fractal-noise veil and floating dust motes) reacting to cursor movement via spring physics.
  - Mixed-type `Bricolage Grotesque` + `Instrument Serif` headline with animated SVG underline, rotating circular studio stamp, `1px` outline-stroke watermark marquee, and live shipped platform cards (**Metcoly**, **WorkForceFlow AI**, **Digaxy Logistics**).
- **(01) Selected Work (`components/featured-projects.tsx`):** Sticky stacking case-study cards with crimson-ember duotone base imagery and a **circular cursor color-reveal lens** (`clip-path`) that reveals full-color imagery on hover, paired with glassmorphic key-outcome cards.
- **(02) Services (`components/services-section.tsx`):** Full-width aligned 5-item accordion (`Full-Stack Web Platforms`, `Backend APIs & RBAC`, `Stripe & SaaS Integrations`, `AI & LLM Workflows`, `Deployment & Scaling`) with floating hover previews and custom service visuals in `public/images/services/`.
- **(03) Process (`components/process-section.tsx`):** GSAP scroll-pinned horizontal workflow (`01 Discover` → `05 Launch & Scale`) with spotlight hover cards, outlined ghost numbers, and a live progress bar.
- **(04) Technical Expertise (`components/technical-expertise.tsx`):** Asymmetric Bento Grid with interactive category filters (`All Stack`, `Frontend`, `Backend & DB`, `AI & Integrations`, `DevOps`), combined icon+label pills, and cursor spotlight glow.
- **(05) Testimonials & (06) Contact (`components/testimonials.tsx`, `components/cta.tsx`):** Embla testimonial carousel and dual-mode contact/call-scheduling form.
- **Fixed Curtain-Reveal Footer (`components/footer.tsx`):** `fixed bottom-0` footer with `ResizeObserver`-measured spacer, live `Asia/Dhaka` local clock, and giant `Naim®` wordmark.

### 3. Dedicated Pages & Admin (`app/*`)
- **About (`app/about/page.tsx`):** Overview stats, **animated Career Trajectory vertical timeline** (simultaneous glowing ember orbs traveling down from Node 1 and Node 2), and Education (**B.Sc. in Mathematics, Government Titumir College**).
- **Projects (`app/projects/page.tsx`), Writings (`app/blogs/page.tsx`, `app/blogs/[slug]/page.tsx`), Contact (`app/contact/page.tsx`):** Category filtering, live search, and backend API integration with curated fallbacks.
- **Admin Dashboard (`app/admin/*`):** Content management views for projects, blogs, experiences, skills, testimonials, contacts, analytics, and AI/RAG settings.

---

## Getting Started

```bash
# 1. Install dependencies
pnpm install

# 2. Configure environment variables
# Create .env.local and set your backend API base URL:
# NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1

# 3. Run the development server
pnpm dev

# 4. Build for production
pnpm build
pnpm start
```

---

## Future Roadmap

- [ ] **Project Case-Study Pages (`/projects/[slug]`):** Dedicated deep-dive pages with system architecture diagrams, database schema highlights, and problem → solution → outcome breakdowns.
- [ ] **Blog Reading Experience (`/blogs/[slug]`):** Add syntax-highlighted code blocks, table of contents, and a scroll reading-progress bar.
- [ ] **Automated End-to-End & Visual Testing:** Add Playwright tests covering theme switching, responsive layouts, contact form submission, and accessibility checks.
- [ ] **Performance & Media Optimization:** Convert all static project/service visuals to `next/image` with WebP/AVIF optimization and blur placeholders.
- [ ] **Dynamic Admin Sync:** Seed and manage all v2.1 resume entries, services, and case studies directly from the backend CMS without relying on fallback arrays.
