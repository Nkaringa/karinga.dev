import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PROJECTS } from "@/lib/projects";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected work. Five projects spanning AI orchestration, learning infrastructure, and full-stack platforms.",
};

export default function WorkPage() {
  return (
    <div className="section work-page">
      <div className="section-inner about-merged">
        <Reveal as="h1" className="about-h">
          Selected work.
        </Reveal>

        <Reveal as="blockquote" className="about-quote">
          <p>
            Five projects across <em>orchestration</em>, learning, and full-stack
            platforms. Each one started small and grew until it earned the right
            to exist.
          </p>
        </Reveal>

        <Reveal className="about-divider">
          <span className="about-divider-label">
            2024 - 2026 · five projects · click any row to dive in
          </span>
        </Reveal>

        <Reveal className="experience-list" stagger>
          {PROJECTS.map((project) => (
            <Link
              key={project.id}
              href={`/work/${project.id}`}
              className="exp-entry"
              aria-label={`${project.title}: ${project.description}`}
            >
              <div className="exp-year">
                {project.cardNumber} · {project.year}
              </div>
              <div className="exp-meta">
                <div className="exp-role">{project.title}</div>
              </div>
              <div className="exp-summary">{project.description}</div>
            </Link>
          ))}
        </Reveal>
      </div>
    </div>
  );
}
