import React from "react";
import { Reveal } from "@/components/ui/Reveal";

interface MarqueeIcon {
  name: string;
  slug?: string;
  fallback?: string;
}

const MARQUEE_ICONS: MarqueeIcon[] = [
  { name: "TypeScript", slug: "typescript" },
  { name: "React", slug: "react" },
  { name: "Next.js", slug: "nextdotjs" },
  { name: "Tailwind CSS", slug: "tailwindcss" },
  { name: "Node.js", slug: "nodedotjs" },
  { name: "Python", slug: "python" },
  { name: "FastAPI", slug: "fastapi" },
  { name: "PostgreSQL", slug: "postgresql" },
  { name: "Redis", slug: "redis" },
  { name: "Supabase", slug: "supabase" },
  { name: "Neo4j", slug: "neo4j" },
  { name: "Anthropic Claude", slug: "anthropic" },
  { name: "OpenAI", slug: "openai" },
  { name: "Docker", slug: "docker" },
  { name: "Vercel", slug: "vercel" },
  { name: "Vite", slug: "vite" },
  { name: "Git", slug: "git" },
  { name: "GitHub", slug: "github" },
  { name: "SQLite", slug: "sqlite" },
  { name: "MCP · Model Context Protocol", fallback: "MCP" },
];

interface LegendRow {
  verb: string;
  purpose: string;
  tools: string[];
  trailing?: string;
}

const LEGEND_ROWS: LegendRow[] = [
  {
    verb: "To render.",
    purpose: "Interfaces, motion, type. Everything the user actually sees and touches.",
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vite"],
  },
  {
    verb: "To compute.",
    purpose: "APIs, servers, background jobs, the logic that lives behind the UI.",
    tools: ["Node.js", "Python", "FastAPI"],
  },
  {
    verb: "To store.",
    purpose: "Persistence. Relational data, vectors, graphs, cache, queues.",
    tools: ["PostgreSQL", "Supabase", "Neo4j", "Qdrant", "pgvector", "Redis", "SQLite"],
  },
  {
    verb: "To reason.",
    purpose: "LLM inference, retrieval, agents, structured output. The AI layer.",
    tools: ["Anthropic Claude", "OpenAI", "MCP", "Hybrid RAG"],
    trailing: "(Model Context Protocol)",
  },
  {
    verb: "To ship.",
    purpose: "From local commit to production deploy. Containers, hosting, version control.",
    tools: ["Docker", "Vercel", "Git", "GitHub", "CI/CD"],
  },
];

const MarqueeItem = ({ icon }: { icon: MarqueeIcon }) => (
  <span className="mq-item" title={icon.name}>
    {icon.slug ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`https://cdn.simpleicons.org/${icon.slug}/white`}
        alt={icon.name}
        loading="lazy"
      />
    ) : (
      <span className="mq-fallback">{icon.fallback}</span>
    )}
  </span>
);

export const Toolchain = () => {
  // Track is duplicated for seamless loop (CSS animates to translateX(-50%))
  const track = [...MARQUEE_ICONS, ...MARQUEE_ICONS];

  return (
    <section className="marquee-wrap" id="toolchain" aria-label="Toolchain">
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {track.map((icon, i) => (
            <MarqueeItem key={`${icon.name}-${i}`} icon={icon} />
          ))}
        </div>
      </div>

      <Reveal className="legend">
        <div className="legend-head">
          <div className="title">
            What I use, and what I use it{" "}
            <em
              style={{
                textDecoration: "underline",
                textDecorationThickness: "1px",
                textUnderlineOffset: "0.15em",
              }}
            >
              for
            </em>
            .
          </div>
        </div>

        {LEGEND_ROWS.map((row) => (
          <div className="legend-row" key={row.verb}>
            <div className="legend-verb">{row.verb}</div>
            <div className="legend-purpose">{row.purpose}</div>
            <div className="legend-tools">
              {row.tools.map((tool, i) => (
                <React.Fragment key={tool}>
                  <span className="strong">{tool}</span>
                  {row.trailing && tool === "MCP" ? (
                    <>
                      {" "}
                      <span style={{ color: "var(--white-40)" }}>{row.trailing}</span>
                    </>
                  ) : null}
                  {i < row.tools.length - 1 ? <span className="sep">·</span> : null}
                </React.Fragment>
              ))}
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
};

export default Toolchain;
