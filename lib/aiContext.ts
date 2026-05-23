/**
 * Single source of truth for everything the chat AI knows about Nagesh.
 * Pulls project data from lib/projects.ts and adds bio + stack philosophy.
 * The chat route imports buildSystemPrompt() and injects this at request time.
 */
import { PROJECTS, type Project } from "./projects";

export const BIO = `
Software & AI Engineer, based in the United States.
M.Sc. Computer Science, University of North Texas, January 2024 to December 2025.
Coursework: AI, Data Mining, Software Engineering, Advanced Data Analytics.
Graduated December 2025.

Previously: Frontend Developer at WIS Spaces, January 2023 to December 2023.
Re-engineered the flagship landing platform in React.js with server-side rendering, building a modular component-based architecture that improved performance, maintainability, and time-to-market for new features.
Optimized system performance and cross-platform accessibility.
Collaborated on interactive feature development using state management, reducing frontend complexity.
Led code reviews and established documentation standards, achieving 95% unit test coverage.
Prototyped AI integration workflows and automation pipelines, leveraging the modular frontend and backend architecture to reduce manual processes.

Currently: between full-time roles, building five personal projects, actively looking for engineering work.
Open to: software engineer, AI engineer, or founding-engineer roles. Full-time or contract.
Ideally where full-stack and AI-systems work meet.

Email: nageshgoudkaringa@gmail.com.
GitHub: github.com/Nkaringa.
LinkedIn: linkedin.com/in/nageshkaringa.
`.trim();

export const STACK_PHILOSOPHY = `
Render (UI, motion, type): React, Next.js, TypeScript, Tailwind CSS, Vite. Leans React because the ecosystem is mature and the escape hatches are well-documented. Next.js when routing or SSR is needed. Plain Vite when shipping fast.
Compute (APIs, servers, jobs): Node.js, Python, FastAPI. Node when UI and server share types. Python for embeddings, notebooks, agent libraries.
Store (persistence): Postgres for relational data, Supabase when managed, Neo4j for code-graph traversals, Qdrant for high-volume vector search, pgvector when small-volume, Redis for cache and queues, SQLite when "just put it in a file" is the right answer.
Reason (LLM, retrieval, agents): Anthropic Claude as default, OpenAI as fallback or for cheaper embeddings, MCP for tool-calling, hybrid RAG fused with rank-rerank.
Ship (deploy, CI): Docker for stateful workloads, Vercel for stateless Next.js apps, Git and GitHub for source and CI.

Decision heuristics: boring tech for boring problems; exotic tech only where it earns its keep. Pick by what fails gracefully, not what's trending. Pin versions, lock files, audit before upgrades.
`.trim();

export const HABITS = `
Replayable beats clever: if it can't be reproduced, it's not trusted.
Validate at every edge: Zod on input, types in transit, skepticism at boundaries.
Side projects equal production: personal work shipped the way good teams ship features.
Explain or refactor: if it can't be explained, it isn't built yet.
`.trim();

function formatProject(p: Project): string {
  const lines: string[] = [];
  lines.push(`== ${p.title} (${p.id}) ==`);
  lines.push(p.description);
  lines.push(`Role: ${p.role}. Year: ${p.year}. Type: ${p.client}.`);
  for (const para of p.paragraphs) {
    lines.push(para);
  }
  lines.push(`Stack: ${p.tags.join(", ")}.`);
  if (p.links?.live) lines.push(`Live: ${p.links.live}`);
  if (p.links?.github) lines.push(`Source: ${p.links.github}`);
  if (p.status) lines.push(`Status: ${p.status}`);
  return lines.join("\n");
}

export function buildProjectsContext(): string {
  return PROJECTS.map(formatProject).join("\n\n");
}
