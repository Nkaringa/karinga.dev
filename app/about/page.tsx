import React from "react";
import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "How I got here. The longer answer behind the projects.",
};

// Each section: a short italic lead + a paragraph of prose. Edit freely.
const BIO_SECTIONS: { lead: string; body: React.ReactNode }[] = [
  {
    lead: "The start.",
    body: (
      <>
        I came to code the way most builders do: through a problem I wanted solved and
        a feedback loop I couldn&apos;t put down. Type something, run it, see what
        happens. By the time it stopped surprising me, it was already too late.{" "}
        <em>The field had taken.</em>
      </>
    ),
  },
  {
    lead: "The detour.",
    body: (
      <>
        In January 2024 I moved from India to the United States for an M.Sc. in
        Computer Science at the <em>University of North Texas</em>. The curriculum on
        paper was AI, data mining, software engineering, advanced analytics. The
        curriculum in practice was harder. I graduated in December 2025 with more
        side-project code in my GitHub than coursework, and a stronger conviction
        that the best way to learn how to build something is to build it.
      </>
    ),
  },
  {
    lead: "The current chapter.",
    body: (
      <>
        I graduated in December 2025 and have been building since. Five projects
        so far: an orchestration platform, a deterministic memory engine, a
        learning assistant, a workforce app, a news aggregator.{" "}
        <em>
          They started as a way to keep building while I look for the right next
          step.
        </em>{" "}
        They ended up being the most useful thing on this site. They&apos;re all
        on the work page. They all run.
      </>
    ),
  },
  {
    lead: "What still surprises me.",
    body: (
      <>
        The first time I watched three language models debate each other into a
        working pipeline. Claude planning, Gemini building, Codex auditing. I sat
        there for forty minutes without touching the keyboard, and{" "}
        <em>five years of learning got rewritten</em>. AI doesn&apos;t build
        anything we can imagine. It still makes plenty of mistakes, still needs
        us to catch them. But the distance between an idea and a working
        prototype has never been shorter.{" "}
        <em>That&apos;s the part that keeps me building.</em>
      </>
    ),
  },
  {
    lead: "What's next.",
    body: (
      <>
        I&apos;m looking for engineering work, ideally where full-stack and
        AI-systems meet. Software engineer, AI engineer, or founding-engineer
        roles, full-time or contract.{" "}
        <em>
          If you&apos;re hiring and this sounds like a fit, the inbox is on the
          contact page.
        </em>
      </>
    ),
  },
];

export default function AboutPage() {
  return (
    <div className="section about-page">
      <div className="section-inner about-merged">
        <Reveal as="h1" className="about-h">
          How I got here.
        </Reveal>

        <Reveal as="p" className="about-intro">
          Most of this site is about what I&apos;ve built.{" "}
          <em>This page is about the person behind it.</em>
        </Reveal>

        <Reveal className="bio-list" stagger>
          {BIO_SECTIONS.map((section) => (
            <article className="bio-section" key={section.lead}>
              <div className="bio-lead">{section.lead}</div>
              <div className="bio-prose">{section.body}</div>
            </article>
          ))}
        </Reveal>
      </div>
    </div>
  );
}
