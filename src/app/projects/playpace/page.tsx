import { Arrow } from "@/components/quiet/Icons";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

const site = "https://playpace.onrender.com";
const repo = "https://github.com/urveeshdadhich/PlayPace";

export const metadata: Metadata = {
  title: "PlayPace · Urveesh Dadhich",
  description: "An AI-driven game library manager with dynamic playtime pacing calculators and cloud sync.",
  alternates: { canonical: "/projects/playpace" },
};

export default function PlayPaceProject() {
  return (
    <article className="page-content glyph-project">
      <Link className="text-link" href="/projects">All projects</Link>
      <header className="page-heading">
        <h1>PlayPace</h1>
        <p>A full-stack game backlog manager that calculates realistic completion timelines from your available weekly hours and recommends games by mood using Gemini.</p>
        <div className="project-footnote">
          <a className="text-link" href={site} target="_blank" rel="noreferrer">Visit PlayPace <Arrow /></a>
          <a className="text-link" href={repo} target="_blank" rel="noreferrer">Code on GitHub <Arrow /></a>
        </div>
      </header>
      <figure className="project-visual">
        <div className="project-image-frame">
          <Image alt="PlayPace hero artwork." fill priority quality={90} sizes="(max-width: 684px) calc(100vw - 40px), 680px" src="/previews/playpace.jpg" />
        </div>
      </figure>
      <div className="story-prose">
        <section>
          <h2>Pacing &amp; AI mood discovery</h2>
          <p>Set available gaming hours per day, week, or month and PlayPace recalculates completion timelines across your backlog using runtime estimates. When you’re unsure what to start next, Gemini suggests tailored titles based on your current mood.</p>
        </section>
        <section>
          <h2>Architecture</h2>
          <p>React, TypeScript, and Vite on the frontend paired with a Python FastAPI REST backend, SQLite persistence, bcrypt + JWT authentication for cloud sync, and a single-container Dockerfile deployment.</p>
        </section>
      </div>
    </article>
  );
}
