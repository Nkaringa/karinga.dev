"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PROJECTS } from "@/lib/projects";
import { Reveal } from "@/components/ui/Reveal";

// Project ids that need brightness-inverted treatment (light-bg screenshots)
const INVERT_LIGHT_IDS = new Set(["the-brief", "shiftly", "nous"]);

// Short tag line per card (deck cards keep it tight; full tags live on detail pages)
const DECK_TAGS: Record<string, string> = {
  "the-brief": "React · Node · Finnhub",
  shiftly: "Next.js · Postgres · RBAC",
  argus: "React · XState · NATS",
  "memory-cl": "Python · FastAPI · MCP",
  nous: "Next.js · Supabase · pgvector",
};

// Short description per card (deck cards are concise; full descriptions on detail page)
const DECK_DESCRIPTIONS: Record<string, string> = {
  "the-brief": "Real-time news and financial market dashboard with live tickers and aggregated feeds.",
  shiftly: "Full-stack workforce management. 98 franchise locations · 7 states · 99.9% uptime.",
  argus: "Three-agent orchestration. Claude plans, Gemini builds, Codex audits.",
  "memory-cl": "Deterministic AI memory engine. Same input → byte-identical output.",
  nous: "Personal learning assistant. Hybrid RAG with LLM-judged taxonomy.",
};

// Map each card's position relative to the currently centered one onto the
// existing c1..c5 layout classes. Looping in both directions.
function getPositionClass(index: number, activeIndex: number, total: number): string {
  const offset = (index - activeIndex + total) % total;
  const half = Math.floor(total / 2);
  const slot = ((offset + half) % total) + 1;
  return `c${slot}`;
}

// Don't hijack arrow keys while the visitor is typing in a form field
function isTypingInForm(el: Element | null): boolean {
  if (!el) return false;
  const tag = el.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    (el as HTMLElement).isContentEditable === true
  );
}

export const Work = () => {
  // Default the centered card to the featured project (Argus = index 2)
  const featuredIdx = PROJECTS.findIndex((p) => p.featured);
  const [activeIndex, setActiveIndex] = useState(featuredIdx >= 0 ? featuredIdx : 2);
  const [deckInView, setDeckInView] = useState(false);
  const deckRef = useRef<HTMLDivElement>(null);

  // Track when the deck is at least 50% visible
  useEffect(() => {
    const el = deckRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setDeckInView(entry.isIntersecting),
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Arrow keys rotate the deck whenever it's in view (no focus required)
  useEffect(() => {
    if (!deckInView) return;
    const handler = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (isTypingInForm(document.activeElement)) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setActiveIndex((i) => (i + 1) % PROJECTS.length);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setActiveIndex((i) => (i - 1 + PROJECTS.length) % PROJECTS.length);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [deckInView]);

  return (
    <section className="section" id="work" aria-label="Selected work">
      <div className="section-inner">
        <Reveal className="work-header">
          <h2 className="work-italic">
            A <span className="em">selection</span> of my work.
          </h2>
          <div className="work-sub">
            2024 - 2026 · five projects · hover or ← → to flip
          </div>
        </Reveal>

        <Reveal>
          <div
            ref={deckRef}
            className="deck"
            aria-label="Project deck. Use left and right arrow keys to navigate."
          >
            {PROJECTS.map((project, index) => {
              const posClass = getPositionClass(index, activeIndex, PROJECTS.length);
              const invertLight = INVERT_LIGHT_IDS.has(project.id);
              const tags = DECK_TAGS[project.id] ?? project.tags.slice(0, 3).join(" · ");
              const desc = DECK_DESCRIPTIONS[project.id] ?? project.description;

              return (
                <Link
                  key={project.id}
                  href={`/work/${project.id}`}
                  className={`deck-card ${posClass}`}
                  aria-label={`${project.title}: ${desc}`}
                >
                  <div className="card-top">
                    <span>{project.cardNumber}</span>
                    <span>{project.year}</span>
                  </div>

                  <div className="card-image">
                    {project.image ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        loading="lazy"
                        decoding="async"
                        className={invertLight ? "invert-light" : ""}
                      />
                    ) : (
                      <span className="card-image-label">[ {project.title} ]</span>
                    )}
                  </div>

                  <div className="card-title">{project.title}</div>
                  <p className="card-desc">{desc}</p>

                  <div className="card-footer">
                    <span className="card-tags">{tags}</span>
                    <span className="card-arrow">↗</span>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            {PROJECTS[activeIndex].title}, project {activeIndex + 1} of {PROJECTS.length}
          </div>
        </Reveal>

        <Reveal className="deck-foot">
          <Link href="/work">View all five →</Link>
        </Reveal>
      </div>
    </section>
  );
};

export default Work;
