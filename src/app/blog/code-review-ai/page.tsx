import HeadingWords from "@/components/quiet/HeadingWords";
import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/quiet/Icons";

export const metadata: Metadata = {
  title: "Multi-LLM static analysis in the terminal with CodeReviewAI · Urveesh Dadhich",
  description: "Orchestrating Gemini, OpenAI, and Anthropic over recursive directory trees while keeping credentials local-first.",
  alternates: { canonical: "/blog/code-review-ai" },
};

export default function CodeReviewAiNote() {
  return (
    <article className="page-content glyph-story">
      <Link href="/blog" className="text-link">All writing</Link>
      <header className="page-heading">
        <p className="eyebrow">AI Tooling · 3 min read</p>
        <h1><HeadingWords text="Multi-LLM static analysis in the terminal with CodeReviewAI" /></h1>
        <p>Keeping multi-provider code reviews fast, scriptable, and safe from credential leaks.</p>
      </header>
      <div className="story-prose">
        <h2>Recursive context without the browser tab</h2>
        <p>Switching to a browser UI to paste files breaks flow. CodeReviewAI traverses a single file or an entire project directory recursively with extension filters, keeping static analysis inside the terminal where you edit and commit.</p>
        <h2>Swapping providers on the fly</h2>
        <p>Different models catch different failure modes. Rather than locking into one vendor SDK, the CLI dispatches across Google Gemini, OpenAI (GPT-4o), and Anthropic (Claude 3.5 Sonnet), with a <code>--model</code> override per run.</p>
        <h2>Local-first credentials and Rich output</h2>
        <p>Storing API keys in project folders invites accidental pushes. CodeReviewAI resolves keys from environment variables or a home-directory <code>~/.code_review_ai.env</code> file, then renders parsed security, clean-code, and performance findings as structured terminal tables with Rich.</p>
      </div>
      <a className="text-link story-visit" href="https://github.com/urveeshdadhich/Code-Review-AI" target="_blank" rel="noreferrer">View on GitHub <Arrow /></a>
    </article>
  );
}
