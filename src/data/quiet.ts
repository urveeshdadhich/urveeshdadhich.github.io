export type QuietProject = {
  slug: string;
  name: string;
  href: string;
  logo?: string;
  image?: string;
  description: string;
  tagline?: string;
  status?: string;
  live?: boolean;
  detail?: string;
  repo?: string;
};

/* Home shows these six; Work (/projects) shows every project. */
export const featuredProjects: QuietProject[] = [
  {
    slug: "code-review-ai",
    name: "Code Review AI",
    href: "https://github.com/urveeshdadhich/Code-Review-AI",
    logo: "/brands/code-review-ai.svg",
    image: "/previews/code-review-ai.jpg",
    tagline: "Multi-LLM code review CLI in your terminal",
    description:
      "An AI-powered Python CLI that orchestrates Gemini, OpenAI, and Anthropic to scan files or entire repositories for security vulnerabilities, clean code issues, and bottlenecks.",
    status: "Open source",
    detail: "/projects/code-review-ai",
    repo: "https://github.com/urveeshdadhich/Code-Review-AI",
  },
  {
    slug: "clipowl",
    name: "ClipOwl",
    href: "https://github.com/urveeshdadhich/ClipOwl",
    logo: "/brands/clipowl.svg",
    image: "/previews/clipowl.jpg",
    tagline: "Chrome extension for instant AI summaries",
    description:
      "A lightweight Manifest V3 Chrome extension using Gemini, OpenAI, and Anthropic with a Bring Your Own Key architecture to summarize web pages and highlighted text locally.",
    status: "Open source",
    detail: "/projects/clipowl",
    repo: "https://github.com/urveeshdadhich/ClipOwl",
  },
  {
    slug: "playpace",
    name: "PlayPace",
    href: "https://playpace.onrender.com",
    logo: "/brands/playpace.svg",
    image: "/previews/playpace.jpg",
    tagline: "AI-driven game backlog & pacing manager",
    description:
      "Full-stack React, TypeScript, and FastAPI application with dynamic completion timelines, JWT cloud sync, and Gemini-powered game recommendations.",
    status: "Live",
    live: true,
    detail: "/projects/playpace",
    repo: "https://github.com/urveeshdadhich/PlayPace",
  },
  {
    slug: "omajob-tracker",
    name: "OmaJob Tracker",
    href: "https://github.com/urveeshdadhich/omarchy-job-tracker",
    logo: "/brands/omajob-tracker.svg",
    image: "/previews/omajob-tracker.png",
    tagline: "Job tracker plugin for the Omarchy shell",
    description:
      "A QML status-bar widget for Omarchy / Quickshell to track job applications, statuses, URLs, and resumes locally on Linux.",
    status: "Open source",
    detail: "/projects/omajob-tracker",
    repo: "https://github.com/urveeshdadhich/omarchy-job-tracker",
  },
  {
    slug: "cpp-test-gen",
    name: "C++ Unit Test Generator",
    href: "https://github.com/urveeshdadhich/Cpp-Unit-Test-Generator",
    logo: "/brands/cpp-test-gen.svg",
    image: "/previews/cpp-test-gen.jpg",
    tagline: "Automated C++ test generation via LLaMA 3.1",
    description:
      "Automated test generation, build-error resolution, and lcov/gcov coverage reporting for C++ Drogon apps using local LLaMA 3.1 via Ollama and Dockerized PostgreSQL.",
    status: "Open source",
    repo: "https://github.com/urveeshdadhich/Cpp-Unit-Test-Generator",
  },
  {
    slug: "hue-you",
    name: "Hue-You",
    href: "https://github.com/urveeshdadhich/Hue-You",
    logo: "/brands/hue-you.svg",
    image: "/previews/hue-you.jpg",
    tagline: "ML & NLP outfit recommendation system",
    description:
      "A Flask and scikit-learn system that analyzes style preferences with machine learning and NLP to recommend tailored fashion items.",
    status: "Open source",
    repo: "https://github.com/urveeshdadhich/Hue-You",
  },
];

export const moreProjects: QuietProject[] = [
  {
    slug: "lan-sharer",
    name: "Java LAN File Sharer",
    href: "https://github.com/urveeshdadhich/JAVA-LAN-File-Sharer",
    logo: "/brands/lan-sharer.svg",
    image: "/previews/lan-sharer.jpg",
    tagline: "Zero-config peer-to-peer LAN file transfer",
    description:
      "Java Swing desktop utility using TCP sockets, buffered streams, and UDP broadcast discovery for fast local network file sharing.",
    status: "Open source",
    repo: "https://github.com/urveeshdadhich/JAVA-LAN-File-Sharer",
  },
  {
    slug: "howlongtobeat",
    name: "HowLongToBeat API",
    href: "https://github.com/urveeshdadhich/howLongToBeat",
    logo: "/brands/howlongtobeat.svg",
    image: "/previews/howlongtobeat.jpg",
    tagline: "RESTful API for game playtime tracking",
    description:
      "RESTful API with a web interface to track, query, and manage game completion estimates.",
    status: "Open source",
    repo: "https://github.com/urveeshdadhich/howLongToBeat",
  },
];

export const allProjects: QuietProject[] = [...featuredProjects, ...moreProjects];

export const personalProfiles = [
  {
    name: "GitHub",
    handle: "urveeshdadhich",
    href: "https://github.com/urveeshdadhich",
    logo: "/logos/github.svg",
    note: "Open-source CLI tools, extensions, and experiments.",
  },
  {
    name: "LinkedIn",
    handle: "in/urveesh-dadhich",
    href: "https://linkedin.com/in/urveesh-dadhich",
    logo: "/logos/linkedin.svg",
    note: "Work history, internships, and updates.",
  },
  {
    name: "Retro Terminal",
    handle: "portfolio-urveesh-dadhich",
    href: "https://urveeshdadhich.github.io/portfolio-urveesh-dadhich/",
    logo: "/logos/terminal.svg",
    note: "My original y2k ASCII-donut terminal portfolio.",
  },
];
