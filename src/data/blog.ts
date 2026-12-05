export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  slug: string;
  tags: string[];
  link?: string;
}

const posts: BlogPost[] = [
  {
    id: 1,
    title: "Multi-LLM static analysis in the terminal with CodeReviewAI",
    excerpt:
      "Orchestrating Gemini, OpenAI, and Anthropic over recursive directory trees while keeping credentials local-first.",
    date: "Aug 27, 2026",
    readTime: "3 min read",
    slug: "code-review-ai",
    tags: ["Engineering", "AI Tooling"],
  },
  {
    id: 2,
    title: "BYOK summarization in the browser with ClipOwl",
    excerpt:
      "Building a Manifest V3 Chrome extension that talks directly to LLM REST APIs with zero backend servers.",
    date: "Jul 22, 2026",
    readTime: "3 min read",
    slug: "clipowl-byok",
    tags: ["Browser", "AI"],
  },
  {
    id: 3,
    title: "Automating C++ unit tests with local LLaMA 3.1",
    excerpt:
      "Using Ollama, Dockerized PostgreSQL, and compiler error feedback loops to raise coverage on Drogon web apps.",
    date: "Jul 18, 2025",
    readTime: "3 min read",
    slug: "local-llm-unit-tests",
    tags: ["Testing", "Local LLMs"],
  },
];

export const isLife = () => false;

export default posts;
