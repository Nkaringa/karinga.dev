# Karinga.dev

> Personal portfolio for **Nagesh Goud Karinga** — Software & AI Engineer.
> Editorial monochrome design with an AI digital twin in the contact card.

![Karinga.dev Preview](public/images/Folio.png)

Live site: [folio.karinga.dev](https://folio.karinga.dev)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript 6 |
| Styling | Tailwind CSS v4 with CSS custom properties (no arbitrary values) |
| Type | Inter · Fraunces italic (variable, `opsz` axis) · JetBrains Mono — via `next/font` |
| Animation | Framer Motion 12 (page transitions, micro-interactions) · Lenis (smooth scroll) · IntersectionObserver (scroll reveals) |
| AI | Vercel AI SDK v6 (`ai`) + `@ai-sdk/anthropic` (Claude Haiku 4.5, Sonnet 4.6 fallback) |
| Rate Limiting | Upstash Redis (`@upstash/ratelimit`) — 10 req/hour per IP |
| State | Zustand 5 |
| Validation | Zod 4 |
| Analytics | Vercel Analytics + Speed Insights |
| Deployment | Vercel |

---

## Features

- **Editorial monochrome design** — pure black / white / 8-step white-opacity scale; no gradients, no color accents
- **Fanned project deck** — five-card hand on the landing page with keyboard arrow navigation (← → cycles cards while the deck is in view; no focus required)
- **AI digital twin** — embedded in the calling card on the contact section. Streams responses from Anthropic Claude with rate-limit + topic-scope + jailbreak guardrails. Knows about all 5 projects, full bio, stack philosophy. Single source of truth via `lib/aiContext.ts` (no drift).
- **Five real projects** — Argus (three-agent orchestration), Memory-CL (deterministic AI memory engine), NOUS (personal learning assistant), Shiftly (workforce platform), The Brief (real-time news dashboard). Each has a dedicated detail page.
- **Five dedicated routes** — `/`, `/work` (+ `/work/[slug]`), `/about`, `/toolchain`, with Contact as an anchor to the landing section
- **Italic Fraunces typography** — variable font with optical-sizing (`opsz` 9–144) used across all section headings, project titles, and editorial leads
- **SEO-ready** — `robots.ts`, `sitemap.ts` (static + dynamic project routes), Open Graph + Twitter Card metadata, canonical URLs per page
- **Accessible** — `aria-label` on all interactive elements, `aria-live` for chat updates and deck rotation, full `prefers-reduced-motion` support
- **Mobile-first** — responsive breakpoints at 1024 / 900 / 640 / 480px; fanned deck stacks vertically on tablet portrait; touch-device hover-stickiness eliminated

---

## Project Structure

```
app/
  api/chat/route.ts       # AI digital twin streaming endpoint (Anthropic Claude)
  work/page.tsx           # Project index — editorial table layout
  work/[slug]/page.tsx    # Project detail (statically generated for all 5 projects)
  about/page.tsx          # Bio + four habits + experience timeline (subset of landing)
  toolchain/page.tsx      # Verb-grouped stack annotation
  page.tsx                # Landing — hero / deck / toolchain marquee / about / contact
  layout.tsx              # Root layout, fonts, metadata
  globals.css             # Tokens, base reset, all section CSS
  robots.ts               # Crawler rules
  sitemap.ts              # Sitemap (static + dynamic project routes)

components/
  layout/
    Nav.tsx               # Fixed-top nav with backdrop blur
    SmoothScroll.tsx      # Lenis smooth scroll wrapper
    PageTransition.tsx    # Framer Motion route transitions
  sections/
    Hero.tsx              # Italic Fraunces title + tagline + lead
    Work.tsx              # Fanned 5-card deck with arrow-key carousel
    Toolchain.tsx         # SimpleIcons CDN marquee + verb-grouped legend
    About.tsx             # Merged about + experience timeline
    Contact.tsx           # Calling card with twin trigger + embedded live chat
  ui/
    Reveal.tsx            # IntersectionObserver-based scroll reveal
    chat/ChatMessage.tsx  # Individual message bubble for the digital twin

lib/
  projects.ts             # All 5 projects: data, paragraphs, tags, links
  aiContext.ts            # Single source of truth for AI bio + stack philosophy + habits
  animations.ts           # Lenis SCROLL_CONFIG constants
  utils.ts                # cn() class merger

store/
  useUIStore.ts           # Zustand store (nav state, scroll progress)

hooks/
  useReducedMotion.ts     # Prefers-reduced-motion hook

public/
  images/                 # Folio.png (OG) + per-project screenshots
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- [Anthropic API key](https://console.anthropic.com)
- [Upstash Redis](https://upstash.com/) account (for chat rate limiting)

### Installation

```bash
git clone https://github.com/Nkaringa/karinga.dev.git
cd karinga.dev
npm install
```

### Environment Variables

Create `.env.local`:

```env
ANTHROPIC_API_KEY=sk-ant-...
UPSTASH_REDIS_REST_URL=https://...
UPSTASH_REDIS_REST_TOKEN=...
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

`.env.local` is gitignored.

### Development

```bash
npm run dev
```

Opens at `http://localhost:3000` with Turbopack HMR.

### Production Build

```bash
npm run build
npm run start
```

---

## Deployment

Deployed on **Vercel**. Required environment variables:

| Variable | Description |
|---|---|
| `ANTHROPIC_API_KEY` | Anthropic API key for the digital twin |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis URL for rate limiting |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis token |
| `NEXT_PUBLIC_BASE_URL` | Production URL (e.g. `https://folio.karinga.dev`) |

---

## Architecture Notes

- **AI digital twin guardrails** — rate limited via Upstash sliding window (10 req/hour per IP), 500-character input cap, 10-message history slice, temperature 0.4, dynamic system prompt assembled from `lib/aiContext.ts` + `lib/projects.ts` so the AI's knowledge stays in lockstep with the portfolio data.
- **Source of truth** — project data lives only in `lib/projects.ts`. The AI prompt, project detail pages, and work index page all read from it. Updating a project description in one place propagates everywhere.
- **No image optimization layer** — deck card screenshots use plain `<img loading="lazy">` instead of `next/image`. Sidesteps the Next.js Image optimization cache (which had stale-cache issues in dev) and serves files directly from `public/`.
- **CSS custom properties** — all colors are CSS variables defined in `globals.css` under `@theme`. Tailwind v4 exposes them as utility classes. No arbitrary hex values anywhere.
- **Reveal pattern** — `components/ui/Reveal.tsx` uses IntersectionObserver to add `.in` class on first visibility. CSS handles the actual reveal animation via `.reveal` and `.reveal-stagger`. No JS animation libraries needed for scroll reveals.

---

## Author

**Nagesh Goud Karinga**
Software & AI Engineer

[folio.karinga.dev](https://folio.karinga.dev) · [GitHub](https://github.com/Nkaringa) · [LinkedIn](https://linkedin.com/in/nageshkaringa)

---