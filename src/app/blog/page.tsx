import type { Metadata } from "next";
import styles from "@/components/quiet/Quiet.module.css";
import { Rows, SectionHead, rowStyles as r } from "@/components/quiet/Rows";
import staticPosts from "@/data/blog";

export const metadata: Metadata = {
  title: "Writing · Urveesh Dadhich",
  alternates: { canonical: "/blog" },
};

function formatDate(value: string) {
  const plainDate = value.match(/^([A-Za-z]+) (\d{1,2}), (\d{4})$/);
  const date = new Date(plainDate ? `${value} 12:00:00 UTC` : value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      });
}

export default function Blog() {
  const posts = [...staticPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
  return (
    <>
      <header className={styles.pageIntro}>
        <h1>Writing</h1>
        <p>Engineering notes on LLM tooling, browser extensions, and automated testing.</p>
      </header>
      <section className={r.section}>
        <SectionHead title="Engineering notes" />
        <Rows
          items={posts.map((post) => ({
            key: post.slug,
            label: post.title,
            meta: formatDate(post.date),
            href: post.link ?? `/blog/${post.slug}`,
          }))}
        />
      </section>
    </>
  );
}
