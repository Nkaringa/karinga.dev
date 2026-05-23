import React from "react";
import { Reveal } from "@/components/ui/Reveal";

export const Hero = () => {
  return (
    <section className="hero" id="top" aria-label="Hero">
      <div className="hero-inner">
        <Reveal as="h1" className="hero-title">
          Systems That Think.
          <br />
          Interfaces That Move.
        </Reveal>

        <Reveal as="p" className="hero-tagline">
          2+ years turning ideas into reality.
        </Reveal>

        <Reveal as="p" className="hero-lead">
          Software & AI Engineer based in the US. I build full-stack apps, AI
          tools, and dev infra. My GitHub <em>isn&apos;t full of half-finished
          scripts</em>. I have a strict bias toward completing the &ldquo;boring&rdquo;
          production details: CI/CD pipelines, clean architecture, and
          deployment-ready code.
        </Reveal>
      </div>
    </section>
  );
};

export default Hero;
