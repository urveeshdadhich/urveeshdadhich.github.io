import { projectOg } from "@/lib/projectOg";

export const alt = "OmaJob Tracker: Job tracker plugin for the Omarchy shell";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return projectOg({ name: "OmaJob Tracker", line: "Job tracker plugin for the Omarchy shell", status: "Open source" });
}
