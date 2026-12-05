import HeadingWords from "@/components/quiet/HeadingWords";
import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/quiet/Icons";

export const metadata: Metadata = {
  title: "BYOK summarization in the browser with ClipOwl · Urveesh Dadhich",
  description: "Building a Manifest V3 Chrome extension that talks directly to LLM REST APIs with zero backend servers.",
  alternates: { canonical: "/blog/clipowl-byok" },
};

export default function ClipOwlNote() {
  return (
    <article className="page-content glyph-story">
      <Link href="/blog" className="text-link">All writing</Link>
      <header className="page-heading">
        <p className="eyebrow">Browser · 3 min read</p>
        <h1><HeadingWords text="BYOK summarization in the browser with ClipOwl" /></h1>
        <p>Why a thin Manifest V3 extension doesn’t need a proxy server to summarize the web.</p>
      </header>
      <div className="story-prose">
        <h2>Direct DOM-to-API flow</h2>
        <p>Most AI browser extensions route page text through an intermediary backend. ClipOwl skips that hop: Vanilla JavaScript extracts either the active DOM article or your highlighted selection and calls Gemini, OpenAI, or Anthropic REST endpoints directly.</p>
        <h2>Context menus and local persistence</h2>
        <p>With Chrome Manifest V3 APIs, provider keys live in browser local storage and right-clicking any selected passage triggers <em>Summarize with ClipOwl</em>, delivering the condensed result via Chrome notifications without leaving the page.</p>
        <h2>Guarding against accidental leaks</h2>
        <p>Before sending extracted text outward, a lightweight client-side safety filter screens for patterns resembling API keys or payment card numbers so sensitive text doesn’t silently leave the tab.</p>
      </div>
      <a className="text-link story-visit" href="https://github.com/urveeshdadhich/ClipOwl" target="_blank" rel="noreferrer">View on GitHub <Arrow /></a>
    </article>
  );
}
