import { PROFILE } from "@/data/profile";
import type { AboutContent } from "@/types";

export const ABOUT: AboutContent = {
  eyebrow: "About me",
  title: "Get to know me.",
  narrative:
    "I'm a developer and Software Engineering student who enjoys building digital experiences and exploring different areas of software development. I'm interested in web development and application development, always looking for opportunities to learn, experiment, and improve my skills.",
  focus: [
    "Web development",
    "Application development",
    "Continuous learning",
  ],
  facts: [
    { label: "Based in", value: PROFILE.location },
    { label: "Studying", value: "Software Engineering (RPL)" },
    { label: "Focus", value: "Web & application development" },
    {
      label: "Availability",
      value: PROFILE.availability.label,
      isPlaceholder: PROFILE.availability.isPlaceholder,
    },
  ],
};
