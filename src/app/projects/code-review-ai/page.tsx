import { Arrow } from "@/components/quiet/Icons";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

const repo = "https://github.com/urveeshdadhich/Code-Review-AI";

export const metadata: Metadata = {
  title: "Code Review AI · Urveesh Dadhich",
  description: "An AI-powered Python CLI that orchestrates multiple LLMs to analyze codebases directly in the terminal.",
  alternates: { canonical: "/projects/code-review-ai" },
};

export default function CodeReviewAiProject() {
  return (
    <article className="page-content glyph-project">
      <Link className="text-link" href="/projects">All projects</Link>
      <header className="page-heading">
        <h1>Code Review AI</h1>
        <p>An AI-powered Python CLI that orchestrates multiple LLMs to scan codebases for security vulnerabilities, clean code violations, and performance bottlenecks.</p>
        <div className="project-footnote">
          <a className="text-link" href={repo} target="_blank" rel="noreferrer">Code on GitHub <Arrow /></a>
          <Link className="text-link" href="/blog/code-review-ai">Engineering note</Link>
        </div>
      </header>
      <figure className="project-visual">
        <div className="project-image-frame">
          <Image alt="Code Review AI terminal cover artwork." fill priority quality={90} sizes="(max-width: 684px) calc(100vw - 40px), 680px" src="/previews/code-review-ai.jpg" />
        </div>
      </figure>
      <div className="story-prose">
        <section>
          <h2>How it works</h2>
          <p>Point it at a single file or let it recursively traverse a repository with custom extension filters. Raw source context is sent directly to Google Gemini, OpenAI (GPT-4o), or Anthropic (Claude 3.5 Sonnet), with model selection via <code>--model</code>.</p>
        </section>
        <section>
          <h2>Local-first credentials &amp; output</h2>
          <p>API keys stay in environment variables or a local <code>~/.code_review_ai.env</code> file outside your project directory to avoid accidental commits. Findings are parsed and rendered as syntax-highlighted terminal tables using Python’s Rich library.</p>
        </section>
        <section>
          <h2>Install</h2>
          <pre className="install-command"><code>{`git clone ${repo}.git\ncd Code-Review-AI && pip install -r requirements.txt`}</code></pre>
        </section>
      </div>
    </article>
  );
}
