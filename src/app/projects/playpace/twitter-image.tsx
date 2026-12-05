import { projectOg } from "@/lib/projectOg";

export const alt = "PlayPace: AI-driven game backlog & pacing manager";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return projectOg({ name: "PlayPace", line: "AI-driven game backlog & pacing manager", status: "Live" });
}
