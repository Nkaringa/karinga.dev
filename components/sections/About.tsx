import React from "react";
import { Reveal } from "@/components/ui/Reveal";

interface ExperienceEntry {
  year: string;
  role: string;
  org: string;
  summary: React.ReactNode;
}

const EXPERIENCE: ExperienceEntry[] = [
  {
    year: "2026 - Present",
    role: "Software & AI Engineer",
    org: "Building · open to engineering roles",
    summary: (
      <>
        <strong>Argus</strong> · <strong>Memory-CL</strong> · <strong>NOUS</strong> ·{" "}
        <strong>Shiftly</strong> · <strong>The Brief</strong>
      </>
    ),
  },
  {
    year: "January 2024 - December 2025",
    role: "M.Sc. Computer Science",
    org: "University of North Texas",
    summary: (
      <>
        AI · Data Mining · Software Engineering · Advanced Analytics ·{" "}
        <strong>Graduated Dec 2025</strong>
      </>
    ),
  },
  {
    year: "2023",
    role: "Frontend Developer",
    org: "WIS Spaces · Jan 2023 - Dec 2023",
    summary: (
      <>
        React + SSR landing rebuild · <strong>modular architecture</strong> ·{" "}
        <strong>95%</strong> test coverage · AI integration workflows
      </>
    ),
  },
];

export const About = () => {
  return (
    <section className="section" id="about" aria-label="About">
      <div className="section-inner about-merged">
        <Reveal as="h2" className="about-h">
          Notes on how I work.
        </Reveal>

        <Reveal as="blockquote" className="about-quote">
          <p>
            Side projects are <em>production</em>. Stress is the test that matters.
            If I can&apos;t replay it, I don&apos;t trust it.
          </p>
        </Reveal>

        <Reveal className="about-habits">
          <div className="habits-tag">↳ four habits</div>
          <p className="habits-prose">
            The discipline reduces to four.{" "}
            <em>Replayable beats clever.</em> If I can&apos;t reproduce it, I don&apos;t trust it.{" "}
            <em>Validate at every edge.</em> Zod on input, types in transit, skepticism at boundaries.{" "}
            <em>Side projects equal production.</em> I ship personal work the way good teams ship features.{" "}
            <em>Explain or refactor.</em> If I can&apos;t explain why it works, I haven&apos;t built it yet.
          </p>
        </Reveal>

        <Reveal className="about-divider">
          <span className="about-divider-label">
            Learned across three roles, four years.
          </span>
        </Reveal>

        <Reveal className="experience-list" stagger>
          {EXPERIENCE.map((entry) => (
            <article className="exp-entry" key={`${entry.year}-${entry.role}`}>
              <div className="exp-year">{entry.year}</div>
              <div className="exp-meta">
                <div className="exp-role">{entry.role}</div>
                <div className="exp-org">{entry.org}</div>
              </div>
              <div className="exp-summary">{entry.summary}</div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
};

export default About;
