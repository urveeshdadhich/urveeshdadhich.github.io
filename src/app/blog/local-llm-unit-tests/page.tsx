import HeadingWords from "@/components/quiet/HeadingWords";
import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/quiet/Icons";

export const metadata: Metadata = {
  title: "Automating C++ unit tests with local LLaMA 3.1 · Urveesh Dadhich",
  description: "Using Ollama, Dockerized PostgreSQL, and compiler error feedback loops to raise coverage on Drogon web apps.",
  alternates: { canonical: "/blog/local-llm-unit-tests" },
};

export default function LocalLlmTestsNote() {
  return (
    <article className="page-content glyph-story">
      <Link href="/blog" className="text-link">All writing</Link>
      <header className="page-heading">
        <p className="eyebrow">Local LLMs · 3 min read</p>
        <h1><HeadingWords text="Automating C++ unit tests with local LLaMA 3.1" /></h1>
        <p>Closing the compile-and-coverage loop around local Ollama inference for C++ Drogon services.</p>
      </header>
      <div className="story-prose">
        <h2>Why one-shot test generation isn’t enough</h2>
        <p>In C++ web frameworks like Drogon, generated unit tests frequently fail on missing headers, mismatched types, or database setup. Generating a file once isn’t useful unless the pipeline builds it and feeds compiler errors back into a refinement pass.</p>
        <h2>Local inference + isolated databases</h2>
        <p>During my internship at Keploy, I built a Python workflow around local LLaMA 3.1 via Ollama paired with Dockerized PostgreSQL and CMake. The loop generates initial suites, deduplicates redundant assertions, resolves build failures from compiler output, and reports coverage via <code>lcov</code> and <code>gcov</code>.</p>
      </div>
      <a className="text-link story-visit" href="https://github.com/urveeshdadhich/Cpp-Unit-Test-Generator" target="_blank" rel="noreferrer">View on GitHub <Arrow /></a>
    </article>
  );
}
