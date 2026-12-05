import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects · Urveesh Dadhich",
  alternates: { canonical: "/projects" },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
