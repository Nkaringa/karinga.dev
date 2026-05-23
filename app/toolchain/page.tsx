import React from "react";
import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://folio.karinga.dev";

export const metadata: Metadata = {
  title: "Toolchain",
  description:
    "What I use, and why. Annotated stack across render, compute, store, reason, ship.",
  alternates: {
    canonical: `${baseUrl}/toolchain`,
  },
};

interface ToolCategory {
  verb: string;
  body: React.ReactNode;
}

const TOOL_CATEGORIES: ToolCategory[] = [
  {
    verb: "To render.",
    body: (
      <>
        I lean React for anything user-facing because the ecosystem is mature and
        the escape hatches are well-documented. Next.js when I need routing, SSR,
        or RSC. Plain Vite when I just want to ship. Tailwind for the speed of
        iteration. <em>TypeScript is non-negotiable.</em>
      </>
    ),
  },
  {
    verb: "To compute.",
    body: (
      <>
        Most APIs I build are stateless and concurrent. Node.js when the UI and
        server can share types. Python whenever I need to do anything with
        embeddings, notebooks, or agent libraries. FastAPI specifically{" "}
        <em>for the typing ergonomics and async support.</em>
      </>
    ),
  },
  {
    verb: "To store.",
    body: (
      <>
        <em>
          I prefer to know what each datastore is good at and use the right one
        </em>{" "}
        rather than bend Postgres into a graph or vector index. Postgres for
        relational data with row-level security. Supabase when I need it managed.
        Neo4j for code-graph traversals. Qdrant for high-volume vector search;
        pgvector when the volume is small. Redis for cache and queues. SQLite
        when the answer is &ldquo;just put it in a file.&rdquo;
      </>
    ),
  },
  {
    verb: "To reason.",
    body: (
      <>
        Anthropic Claude as the default; OpenAI as the fallback when I need a
        different perspective or cheaper embeddings. MCP for tool-calling because{" "}
        <em>it&apos;s the cleanest contract I&apos;ve found between agent and host</em>.
        Hybrid RAG: graph plus vector plus lexical, fused with rank-rerank,{" "}
        <em>never one channel alone.</em>
      </>
    ),
  },
  {
    verb: "To ship.",
    body: (
      <>
        Containers for anything stateful; Vercel for anything stateless and
        fronted by Next.js. Git as the source of truth, GitHub for collaboration
        and CI.{" "}
      </>
    ),
  },
];

export default function ToolchainPage() {
  return (
    <div className="section toolchain-page">
      <div className="section-inner about-merged">
        <Reveal as="h1" className="about-h">
          On tools.
        </Reveal>

        <Reveal as="p" className="about-intro">
          The stack matters less than the disciplines around it.{" "}
          <em>Here&apos;s what I reach for, and why.</em>
        </Reveal>

        <Reveal className="bio-list" stagger>
          {TOOL_CATEGORIES.map((cat) => (
            <article className="bio-section" key={cat.verb}>
              <div className="bio-lead">{cat.verb}</div>
              <div className="bio-prose">{cat.body}</div>
            </article>
          ))}
        </Reveal>
      </div>
    </div>
  );
}
