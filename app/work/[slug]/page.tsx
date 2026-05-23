import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import React from "react";
import { PROJECTS, getProjectById } from "@/lib/projects";
import { Reveal } from "@/components/ui/Reveal";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectById(slug);
  if (!project) return { title: "Not found" };
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectById(slug);
  if (!project) notFound();

  return (
    <article className="section project-detail" style={{ paddingTop: 140 }}>
      <div className="section-inner detail-wrap">
        <div className="detail-grid">
          {/* LEFT — title, quote, image (smaller, left-aligned), build prose */}
          <div className="detail-main">
            <Reveal as="h1" className="about-h">
              {project.title}.
            </Reveal>

            <Reveal as="blockquote" className="about-quote">
              <p>{project.description}</p>
            </Reveal>

            <Reveal className="detail-build">
              <div className="detail-build-tag">↳ The build</div>
              <div className="detail-build-prose">
                {project.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>
          </div>

          {/* RIGHT — stack inline + source/live links — sticky */}
          <aside className="detail-side">
            <Reveal>
              <div className="detail-side-block">
                <div className="meta-label">Stack</div>
                <div className="detail-stack-inline">
                  {project.tags.map((tag, i) => (
                    <React.Fragment key={tag}>
                      <span className="tag">{tag}</span>
                      {i < project.tags.length - 1 ? (
                        <span className="sep" aria-hidden="true">·</span>
                      ) : null}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </Reveal>

            {(project.links?.live || project.links?.github) && (
              <Reveal>
                <div className="detail-links">
                  {project.links?.live ? (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="detail-link"
                    >
                      <div className="meta-label">Live</div>
                      <div className="url">
                        <span>{project.links.live.replace(/^https?:\/\//, "")}</span>
                        <span className="arrow" aria-hidden="true">↗</span>
                      </div>
                    </a>
                  ) : null}
                  {project.links?.github ? (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="detail-link"
                    >
                      <div className="meta-label">Source</div>
                      <div className="url">
                        <span>{project.links.github.replace(/^https?:\/\/(www\.)?/, "")}</span>
                        <span className="arrow" aria-hidden="true">↗</span>
                      </div>
                    </a>
                  ) : null}
                </div>
              </Reveal>
            )}
          </aside>
        </div>

        <Reveal className="detail-back">
          <Link href="/work">
            <span className="arrow" aria-hidden="true">←</span>
            <span>Back to all work</span>
          </Link>
        </Reveal>
      </div>
    </article>
  );
}
