import { Arrow } from "@/components/quiet/Icons";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

const repo = "https://github.com/urveeshdadhich/omarchy-job-tracker";
const install = `omarchy plugin add ${repo}.git --enable`;

export const metadata: Metadata = {
  title: "OmaJob Tracker · Urveesh Dadhich",
  description: "A compact QML job application tracker widget for the Omarchy / Quickshell status bar.",
  alternates: { canonical: "/projects/omajob-tracker" },
};

export default function OmaJobTrackerProject() {
  return (
    <article className="page-content glyph-project">
      <Link className="text-link" href="/projects">All projects</Link>
      <header className="page-heading">
        <h1>OmaJob Tracker</h1>
        <p>A compact QML status-bar plugin for the Omarchy / Quickshell Linux desktop to log and update job applications without leaving your workflow.</p>
        <div className="project-footnote">
          <a className="text-link" href={repo} target="_blank" rel="noreferrer">Code on GitHub <Arrow /></a>
        </div>
      </header>
      <figure className="project-visual">
        <div className="project-image-frame">
          <Image alt="OmaJob Tracker panel running inside the Omarchy desktop status bar." fill priority quality={90} sizes="(max-width: 684px) calc(100vw - 40px), 680px" src="/previews/omajob-tracker.png" />
        </div>
      </figure>
      <div className="story-prose">
        <section>
          <h2>Local-first tracking</h2>
          <p>Tracks role, company, location, application date, status, job posting URL, and attached resume path. Status updates happen from an inline dropdown, Zenity handles graphical date and file pickers, and all data stays locally in <code>~/.config/job_tracker/jobs.json</code>.</p>
        </section>
        <section>
          <h2>Install</h2>
          <pre className="install-command"><code>{install}</code></pre>
        </section>
      </div>
    </article>
  );
}
