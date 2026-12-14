import { Arrow } from "@/components/quiet/Icons";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

const repo = "https://github.com/urveeshdadhich/ClipOwl";

export const metadata: Metadata = {
  title: "ClipOwl · Urveesh Dadhich",
  description: "A Manifest V3 Chrome extension for instant AI summaries with Bring Your Own Key privacy.",
  alternates: { canonical: "/projects/clipowl" },
};

export default function ClipOwlProject() {
  return (
    <article className="page-content glyph-project">
      <Link className="text-link" href="/projects">All projects</Link>
      <header className="page-heading">
        <h1>ClipOwl</h1>
        <p>A lightweight Manifest V3 Chrome extension that summarizes web pages and highlighted text directly in the browser using Gemini, OpenAI, or Anthropic.</p>
        <div className="project-footnote">
          <a className="text-link" href={repo} target="_blank" rel="noreferrer">Code on GitHub <Arrow /></a>
          <Link className="text-link" href="/blog/clipowl-byok">Engineering note</Link>
        </div>
      </header>
      <figure className="project-visual">
        <div className="project-image-frame">
          <Image alt="ClipOwl Chrome extension cover artwork." fill priority quality={90} sizes="(max-width: 684px) calc(100vw - 40px), 680px" src="/previews/clipowl.jpg" />
        </div>
      </figure>
      <div className="story-prose">
        <section>
          <h2>Bring Your Own Key, zero intermediary servers</h2>
          <p>Built in Vanilla JavaScript on Chrome Manifest V3 APIs. Keys are stored locally in browser storage and requests go straight from extracted DOM content to the selected provider’s REST API.</p>
        </section>
        <section>
          <h2>Context menu &amp; safety checks</h2>
          <p>Highlight any passage, right-click, and run <em>Summarize with ClipOwl</em> for an instant summary notification, or condense the full active page from the popup. A built-in safety filter guards against accidentally sending API keys or card numbers.</p>
        </section>
      </div>
    </article>
  );
}
