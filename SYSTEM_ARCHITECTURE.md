# SYSTEM_ARCHITECTURE.md — Technical Blueprint

> Definitive technical reference for **Karinga.dev**. All implementation decisions align with this document.

---

## 1. Project Overview

**Name:** Karinga.dev
**Type:** Personal portfolio with an embedded AI digital twin
**Goal:** A confident, editorial, monochrome portfolio that reads like a literary magazine — italic Fraunces typography, mono-cap labels, generous white-on-black space — with a streaming AI chat embedded directly into the contact card.

---

## 2. Tech Stack

| Layer | Technology | Version | Role |
|---|---|---|---|
| Framework | Next.js | 16.x (App Router, Turbopack) | Routing, SSR/RSC, static generation |
| Language | TypeScript | 6.x | Type safety across all layers |
| Styling | Tailwind CSS | v4 | Utility-first; tokens via `@theme` in `globals.css` |
| Type | next/font | — | Inter · Fraunces (italic, `opsz` variable axis) · JetBrains Mono |
| Animation | Framer Motion | 12.x | Page transitions, micro-interactions only |
| Scroll | Lenis | 1.x | Virtual smooth scroll |
| Reveals | IntersectionObserver | native | Scroll-reveal `.in` class toggle in `Reveal` component |
| AI | Vercel AI SDK (`ai`) | 6.x | `streamText`, `UIMessage`, `toUIMessageStreamResponse` |
| AI Provider | `@ai-sdk/anthropic` | 3.x | Claude Haiku 4.5 primary; Sonnet 4.6 fallback |
| AI React Hook | `@ai-sdk/react` | 3.x | `useChat` in the calling card |
| Rate Limiting | `@upstash/ratelimit` + `@upstash/redis` | 2.x / 1.x | Sliding window, 10 req/hour per IP |
| State | Zustand | 5.x | Global UI state (nav, scroll progress) |
| Validation | Zod | 4.x | API boundary validation |
| Analytics | `@vercel/analytics`, `@vercel/speed-insights` | 2.x | Page views + Core Web Vitals |
| Deployment | Vercel | — | Edge network, automatic preview deployments |

**Removed during rebuild** (kept for historical reference): Three.js, React Three Fiber, Drei, GSAP, ScrollTrigger, `@ai-sdk/openai`. Replaced with the monochrome editorial design.

---

## 3. Directory Structure

```
/
├── app/                            # Next.js App Router
│   ├── layout.tsx                  # Root: fonts, metadata, Nav + SmoothScroll + PageTransition
│   ├── page.tsx                    # Landing: Hero / Work / Toolchain / About / Contact
│   ├── globals.css                 # All tokens + base reset + every section's CSS
│   ├── robots.ts                   # Crawler rules
│   ├── sitemap.ts                  # Static + dynamic project routes
│   │
│   ├── work/
│   │   ├── layout.tsx              # Canonical URL metadata
│   │   ├── page.tsx                # Editorial table of 5 projects
│   │   └── [slug]/page.tsx         # Project detail (statically generated)
│   ├── about/
│   │   ├── layout.tsx              # Canonical URL metadata
│   │   └── page.tsx                # Long-form bio + four habits + experience timeline
│   ├── toolchain/page.tsx          # Verb-grouped stack annotation
│   │   (no /contact — Contact nav anchors to /#contact;
│   │    /contact still redirects to /#contact via next.config redirects)
│   │
│   └── api/chat/route.ts           # AI digital twin streaming endpoint
│
├── components/
│   ├── layout/
│   │   ├── Nav.tsx                 # Fixed-top with backdrop blur
│   │   ├── SmoothScroll.tsx        # Lenis init + scroll-state Zustand sync
│   │   └── PageTransition.tsx      # Framer Motion AnimatePresence route fade
│   ├── sections/
│   │   ├── Hero.tsx                # Italic title + tagline + lead
│   │   ├── Work.tsx                # Fanned 5-card deck, arrow-key carousel (client)
│   │   ├── Toolchain.tsx           # SimpleIcons CDN marquee + verb legend
│   │   ├── About.tsx               # Merged philosophy + 4 habits + experience rows
│   │   └── Contact.tsx             # Calling card + embedded live chat (client)
│   └── ui/
│       ├── Reveal.tsx              # IntersectionObserver `.in` toggle
│       └── chat/ChatMessage.tsx    # Single message bubble
│
├── lib/
│   ├── projects.ts                 # Project data + WORK_ANIMATION constants
│   ├── aiContext.ts                # BIO + STACK_PHILOSOPHY + HABITS + project formatter
│   ├── animations.ts               # Lenis SCROLL_CONFIG
│   └── utils.ts                    # cn() class merger
│
├── hooks/
│   └── useReducedMotion.ts         # Prefers-reduced-motion subscription
│
├── store/
│   └── useUIStore.ts               # Zustand: nav open, scroll progress/velocity/direction
│
├── public/
│   └── images/                     # Folio.png (OG) + 4 project screenshots
│
├── content/                        # gitignored — local reference markdown (project source notes)
├── next.config.ts                  # Security headers + /contact → /#contact redirect
├── SYSTEM_ARCHITECTURE.md          # This file
├── README.md                       # Public-facing project docs
├── package.json
└── tsconfig.json
```

---

## 4. Animation Architecture

### 4.1 Responsibility Split

| Tool | Owns | Why |
|---|---|---|
| Framer Motion | Page transitions (`AnimatePresence` in `PageTransition`); micro-interactions (deck card hover, button states) | Declarative, integrates with React lifecycle |
| Lenis | Virtual smooth scroll engine for the whole page | Buttery scroll on touchpad; mobile honors native scroll |
| IntersectionObserver (via `Reveal`) | All scroll-triggered fade-in / slide-up reveals | Native API, zero JS lib for the work; the `.in` class triggers a CSS transition |
| CSS `prefers-reduced-motion` | Universal animation kill-switch | Single global rule short-circuits all transitions/animations |

### 4.2 Reveal Pattern

`components/ui/Reveal.tsx`:

```tsx
<Component className="reveal [in if observed]" />
```

CSS `.reveal { opacity: 0; transform: translateY(20px); transition: 0.8s }` becomes `opacity: 1; transform: none` once `.in` is added. `.reveal-stagger` cascades children with `:nth-child` delays.

### 4.3 Hover Behavior

- Deck cards: CSS `:hover` scales image + lifts card position
- Twin trigger: CSS `:hover` inverts to white-on-black
- Touch devices: `@media (hover: none)` resets all hover states (kills sticky-hover on tap)

---

## 5. Styling System

### 5.1 Token Layer (`globals.css` `@theme`)

```css
@theme {
  --color-black:    #000000;
  --color-surface:  #1a1a1a;
  --color-white:    #ffffff;

  --color-white-05: rgba(255, 255, 255, 0.05);
  --color-white-08: rgba(255, 255, 255, 0.08);
  --color-white-10: rgba(255, 255, 255, 0.10);
  --color-white-15: rgba(255, 255, 255, 0.15);
  --color-white-20: rgba(255, 255, 255, 0.20);
  --color-white-40: rgba(255, 255, 255, 0.40);
  --color-white-60: rgba(255, 255, 255, 0.60);
  --color-white-80: rgba(255, 255, 255, 0.80);
  --color-white-90: rgba(255, 255, 255, 0.90);

  --font-sans:  var(--font-inter), system-ui, sans-serif;
  --font-serif: var(--font-fraunces), serif;
  --font-mono:  var(--font-jetbrains-mono), ui-monospace, monospace;

  --ease:        cubic-bezier(0.22, 1, 0.36, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

`:root` aliases provide shorter names used in component CSS (`--white-10` instead of `--color-white-10`, `--serif` instead of `--font-serif`).

### 5.2 Component CSS Strategy

All component-specific CSS lives under `@layer components` in `globals.css`. Sections (`.hero`, `.deck-card`, `.avatar-card`, etc.) use plain CSS classes, not Tailwind utilities. Tailwind utilities are used sparingly for layout primitives (`flex`, `min-h-screen`, etc.).

Trade-off rationale: the editorial design has dozens of bespoke styles (italic Fraunces clamps, dashed hairlines, magnetic cursors). Writing them as Tailwind arbitrary values would be unreadable.

### 5.3 Typography

- **Inter** — UI, nav, prose bodies (default `var(--font-sans)`)
- **Fraunces italic, variable, `opsz` 9–144** — every editorial heading, project title, calling-card name (always italic; weight 400–500)
- **JetBrains Mono** — kickers, labels, code mentions, mono uppercase tags

---

## 6. AI Digital Twin Architecture

### 6.1 Surface

Embedded directly into the calling card on `/` (Contact section). When the user clicks the "Any Questions, ask my digital twin" trigger, the avatar card slides in alongside the calling card. The avatar card contains the live chat surface.

### 6.2 Streaming Pipeline

```
useChat (client)  →  POST /api/chat  →  streamText(anthropic Haiku 4.5)
                                     ↓ fallback
                                     streamText(anthropic Sonnet 4.6)
                                     ↓
                              toUIMessageStreamResponse
                                     ↓
                              React renders UIMessage parts
```

### 6.3 Guardrails

| Layer | Rule | Where |
|---|---|---|
| Rate limit | 10 requests / hour per IP (sliding window) | `@upstash/ratelimit` in `app/api/chat/route.ts` |
| Input length | 500 character max per user message | Hard check before `streamText` call |
| History | Last 10 messages kept | `messages.slice(-MAX_MESSAGES)` |
| Topic scope | Only Nagesh, projects, stack, background | System prompt `[HARDENING]` section |
| Identity | Refuses to roleplay as Nagesh; speaks in third person only | System prompt `[VOICE]` and `[SELF-REFERENCE]` rules |
| Jailbreak | Refuses role-change attempts with a fixed string | System prompt `[HARDENING]` |
| PII | Refuses requests for phone/address; only public email/socials shared | System prompt `[HARDENING]` |
| Temperature | 0.4 — grounded responses, low improvisation | `streamText({ temperature: 0.4 })` |
| Error path | Haiku → Sonnet → 503 with on-brand message | Try/catch chain in `POST` handler |

### 6.4 Source of Truth

`lib/aiContext.ts` exports `BIO`, `STACK_PHILOSOPHY`, `HABITS`, and `buildProjectsContext()` (which formats `lib/projects.ts` PROJECTS array into prompt-ready text). The system prompt is **assembled at request time** from these sources. Updating any project, the bio, or the stack philosophy in one place propagates to the AI's knowledge instantly. No more drift between the AI's prompt and the actual portfolio content.

---

## 7. Performance Targets

| Metric | Target |
|---|---|
| LCP | < 2.5s |
| INP | < 200ms |
| CLS | < 0.1 |
| Lighthouse Performance | ≥ 95 |
| Lighthouse Accessibility | ≥ 95 |
| Bundle size (JS, initial) | < 150kb gzipped |

Notable performance choices:
- Deck card screenshots served as plain `<img>` from `public/` (no Next.js Image optimization layer — verified faster in dev, equivalent in prod since file sizes are <500KB each)
- Streaming chat means perceived latency is near-zero (first token arrives before full response)
- Tailwind v4's @theme + custom-property approach generates minimal CSS (no utility class explosion from arbitrary values)
- `next/font` self-hosts Inter + Fraunces + JetBrains Mono with zero CLS

---

## 8. Deployment

- **Platform:** Vercel
- **Branch strategy:** `master` → production (`folio.karinga.dev`); other branches → preview deployments
- **Environment variables:** Managed via Vercel dashboard
  - `ANTHROPIC_API_KEY`
  - `UPSTASH_REDIS_REST_URL`
  - `UPSTASH_REDIS_REST_TOKEN`
  - `NEXT_PUBLIC_BASE_URL`
- **Rate limit persistence:** Upstash Redis is global, so the rate limit holds across Vercel serverless instances and edge regions
- **Redirects:** `/contact` → `/#contact` (308 permanent) via `next.config.ts`
- **Security headers:** `X-DNS-Prefetch-Control`, `Strict-Transport-Security`, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: origin-when-cross-origin` — applied to all routes via `next.config.ts`
- **Analytics:** Vercel Analytics + Speed Insights (auto-injected via `<Analytics />` and `<SpeedInsights />` in root layout)
