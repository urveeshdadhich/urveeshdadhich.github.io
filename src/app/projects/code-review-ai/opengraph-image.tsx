import { projectOg } from "@/lib/projectOg";

export const alt = "Code Review AI: Multi-LLM code review CLI in your terminal";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return projectOg({ name: "Code Review AI", line: "Multi-LLM code review CLI in your terminal", status: "Open source" });
}
