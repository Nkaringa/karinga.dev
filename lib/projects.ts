export interface Project {
  id: string;
  cardNumber: string;
  title: string;
  description: string;
  paragraphs: string[];
  tags: string[];
  year: string;
  client: string;
  role: string;
  status?: string;
  featured?: boolean;
  image?: string;
  links?: {
    live?: string;
    github?: string;
  };
}

export const PROJECTS: Project[] = [
  {
    id: "the-brief",
    cardNumber: "005",
    title: "The Brief",
    description:
      "Real-time news and financial dashboard aggregating live data across Tech, Crypto, and World sectors.",
    paragraphs: [
      "Engineered a responsive SPA aggregating real-time financial data and curated news feeds. Serverless Node.js endpoints use Promise.all() for concurrent XML/RSS parsing with cache-control optimization. Finnhub API powers a live infinite-scrolling stock ticker with debounced autocomplete search. Features client-side category filtering, persistent dark/light theme via localStorage, and mock-data fallbacks for API rate-limit resilience.",
    ],
    tags: ["React", "Node.js", "TypeScript", "Finnhub API", "Vercel"],
    year: "2026",
    client: "Personal Project",
    role: "Full-Stack Developer",
    image: "/images/the-brief.png",
    links: {
      live: "https://news.karinga.dev",
      github: "https://github.com/Nkaringa/The-Brief",
    },
  },
  {
    id: "shiftly",
    cardNumber: "004",
    title: "Shiftly",
    description:
      "Workforce management platform supporting 98 franchise locations across 7 states.",
    paragraphs: [
      "Architected a full-stack workforce management solution managing ~736 active employees across 98 franchise locations in 7 states. Built a dependency-free timezone engine using the Intl API for multi-region UTC offsets, a 3-tier RBAC system secured at Next.js middleware level protecting 15+ REST API routes, and 12-round Bcrypt PIN hashing with mandatory first-login credential rotation.",
      "React 19 + Tailwind v4 frontend with live elapsed-time counters and real-time status dashboards, ensuring 99.9% uptime.",
    ],
    tags: ["Next.js", "TypeScript", "React 19", "Tailwind v4", "PostgreSQL", "Prisma", "RBAC", "Bcrypt"],
    year: "2026",
    client: "Personal Project",
    role: "Full-Stack Engineer",
    image: "/images/shiftly.png",
    links: {
      live: "https://shiftly.karinga.dev",
      github: "https://github.com/Nkaringa/Sub-TimeManagement",
    },
  },
  {
    id: "argus",
    cardNumber: "001",
    title: "Argus",
    description:
      "Three-agent orchestration platform. Claude plans, Gemini builds, Codex audits. Coordinated by Hermes.",
    paragraphs: [
      "Built a three-agent orchestration platform that turns raw LLM outputs into production-ready code by enforcing a planning step, a building step, and an independent audit, with a human review loop when the audit isn't clean. Claude writes a `<slug>-Plan.md` with architecture and acceptance criteria; an opt-in plan-review gate pauses the pipeline so the human can approve or send feedback before Gemini implements. Gemini then logs each iteration; Codex audits across five categories (Security, Correctness, Resource, Interaction, Maintainability) and grades A/B/C/F. Non-A grades route back to Gemini with the audit feedback and a frozen plan; an opt-in auto-approve loop runs build → audit → revise unattended up to a configurable cap.",
      "The orchestration engine, Hermes, runs XState v5 state machines coordinated over NATS pub/sub with SQLite persistence and a chokidar file watcher that converts file writes into state transitions. React 19 + Vite + Tailwind v4 cockpit ships a live agent-color progress strip, real-time output stream, paginated logs with iteration drill-down, and a Warzone discussion mode where all three agents debate an idea before any code is written.",
    ],
    tags: ["React 19", "Vite 8", "Tailwind v4", "Node.js 20", "TypeScript", "XState v5", "NATS", "WebSockets", "SQLite", "Multi-Agent", "Claude / Gemini / Codex"],
    year: "2026",
    client: "Personal Research",
    role: "AI Systems Architect",
    featured: true,
    image: "/images/argus.png",
    links: {
      live: "https://argus.karinga.dev",
      github: "https://github.com/Nkaringa/ARGUS",
    },
  },
  {
    id: "memory-cl",
    cardNumber: "002",
    title: "Memory-CL",
    description:
      "Deterministic AI memory engine. Same input plus same state equals byte-identical output.",
    paragraphs: [
      "Built a deterministic AI memory engine that turns a codebase into a queryable knowledge surface and exposes it to agents, developers, and operators through five surfaces (HTTP, MCP, a Python SDK, the `memcl` CLI, and a Next.js transparency UI) all correlated by a shared `X-Request-ID`.",
      "Hybrid retrieval blends graph (Neo4j), vector (Qdrant), and metadata (Postgres) channels via a fixed-weight ranking formula; every ranked entry surfaces its score breakdown and full pipeline trace.",
      "Determinism is a hard invariant: snapshot plus replay produces byte-identical outputs across runs, and a hash-chained governance ledger makes the audit trail tamper-evident. Production hardening includes a multi-stage Dockerfile (non-root uid 1000, tini PID 1, lockfile-strict installs), strict env validation that rejects sentinel passwords and unsafe defaults at boot, and discrete safe-mode states (`read_only` / `mcp_disabled` / `retrieval_only`) for graceful degradation.",
    ],
    tags: ["Python 3.12", "FastAPI", "Next.js", "Neo4j", "Qdrant", "PostgreSQL", "Redis", "MCP", "CLI", "SDK", "Docker"],
    year: "2026",
    client: "Personal Research",
    role: "AI Systems Architect",
    status: "Production-deploy ready",
    links: {
      github: "https://github.com/Nkaringa/Memory-CL",
    },
  },
  {
    id: "nous",
    cardNumber: "003",
    title: "NOUS",
    description:
      "Personal learning assistant. Categorize, define, recall, with citations back to the source.",
    paragraphs: [
      "Architected a personal learning assistant that turns daily learning into a structured, searchable knowledge base. Engineered a dynamic 2-tier LLM-judged taxonomy (Domain → Sub-category) that prevents drift across thousands of headings without pre-defined buckets, and a hybrid retriever fusing Postgres full-text search with pgvector embeddings via Reciprocal Rank Fusion.",
      "Built dual ingestion paths: a web UI that streams NDJSON progress per item, and a `/nous-ingest` Claude Code skill that runs categorization plus definition in-session, around 80% cheaper than the web flow per heading. Next.js 15 (App Router, RSC) + TypeScript strict + Tailwind v4 frontend on Supabase Postgres with row-level security; Anthropic Claude primary (tool-use structured output) with OpenAI fallback (and `text-embedding-3-small` for vectors). Persistent chat sessions with inline citations, a live activity log for every ingest, and Zod validation at every API and LLM boundary.",
    ],
    tags: ["Next.js 15", "TypeScript", "Tailwind v4", "Supabase", "pgvector", "Anthropic Claude", "RAG"],
    year: "2026",
    client: "Personal Project",
    role: "Full-Stack Engineer & AI Architect",
    image: "/images/nous.png",
    links: {
      live: "https://nous.karinga.dev",
      github: "https://github.com/Nkaringa/NOUS",
    },
  },
];

export const getProjectById = (id: string) => PROJECTS.find((p) => p.id === id);
