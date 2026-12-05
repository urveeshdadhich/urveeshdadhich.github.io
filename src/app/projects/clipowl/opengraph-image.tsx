import { projectOg } from "@/lib/projectOg";

export const alt = "ClipOwl: Chrome extension for instant AI summaries";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return projectOg({ name: "ClipOwl", line: "Chrome extension for instant AI summaries", status: "Open source" });
}
