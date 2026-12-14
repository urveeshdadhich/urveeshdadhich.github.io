export const profile = {
  name: "Urveesh Dadhich",
  email: "urveeshdadhich52@gmail.com",
  location: "Banswara / Bhubaneswar, India",
  github: "https://github.com/urveeshdadhich",
  githubHandle: "urveeshdadhich",
  source: "https://github.com/urveeshdadhich/urveeshdadhich.github.io",
  linkedin: "https://linkedin.com/in/urveesh-dadhich",
  linkedinHandle: "in/urveesh-dadhich",
  legacyPortfolio: "https://urveeshdadhich.github.io/portfolio-urveesh-dadhich/",
  timezone: "India (IST, UTC+5:30)",
  resume: "/Urveesh-Dadhich-Resume.pdf",
};

export const experience = [
  {
    company: "MyStart Circle",
    href: "https://mystartcircle.com",
    role: "AI Engineer · Remote",
    date: "Sep 2026 to Dec 2026",
    current: false,
    description:
      "Built production LLM startup evaluation pipelines (multimodal OCR, S3 presigned uploads), a multi-model pitch deck generator (Nova Pro / Claude 3.5 Sonnet) with YC-framework guardrails, a client-side pptxgenjs DOM compilation engine, and responsive Next.js/Tailwind bento layouts.",
  },
  {
    company: "Keploy",
    href: "https://keploy.io",
    role: "Software Development Engineer (SDE) Intern · Remote",
    date: "Jun 2025 to Jul 2025",
    current: false,
    description:
      "Engineered an automated LLM unit test generator using Python and local Ollama (LLaMA 3.1), automated API regression testing across 20 CRUD endpoints with Keploy CLI and GitHub Actions, and provisioned isolated Docker and MongoDB test environments.",
  },
  {
    company: "InfoTvarit",
    role: "Software Development Engineer (SDE) Intern · Jaipur",
    date: "May 2024 to Jun 2024",
    current: false,
    description:
      "Architected a modular ERP frontend in ES6+ JavaScript and responsive HTML5/CSS, separating presentation components from business services for a non-blocking user experience.",
  },
];

export const education = [
  {
    school: "Kalinga Institute of Industrial Technology",
    degree: "B.Tech · Computer Science and Engineering",
    date: "Apr 2022 to May 2026",
    grade: "Bhubaneswar, Odisha",
  },
];

export const certifications = [
  {
    title: "Generative AI: Introduction and Application",
    issuer: "IBM",
  },
  {
    title: "Generative AI: Prompt Engineering Basics",
    issuer: "IBM",
  },
];

export const stack: { title: string; tools: [string, string?][] }[] = [
  {
    title: "Languages",
    tools: [
      ["Python", "python"],
      ["Java", "java"],
      ["TypeScript", "typescript"],
      ["JavaScript", "javascript"],
      ["HTML5", "html5"],
      ["CSS3", "css3"],
    ],
  },
  {
    title: "Frontend",
    tools: [
      ["React", "react"],
      ["Next.js", "nextjs"],
      ["Tailwind CSS", "tailwind"],
    ],
  },
  {
    title: "AI & LLM",
    tools: [
      ["Claude", "claude"],
      ["Gemini", "gemini"],
      ["Ollama", "ollama"],
      ["Generative AI"],
      ["Agentic AI"],
      ["Prompt Engineering"],
      ["Multimodal OCR"],
      ["AI Tokenization"],
      ["LLM APIs"],
    ],
  },
  {
    title: "Backend & Ops",
    tools: [
      ["REST APIs"],
      ["Docker", "docker"],
      ["MongoDB", "mongodb"],
      ["PostgreSQL", "postgres"],
      ["Git", "git"],
      ["GitHub", "github"],
      ["GitHub Actions", "github"],
      ["Linux", "linux"],
      ["CI/CD"],
    ],
  },
];
