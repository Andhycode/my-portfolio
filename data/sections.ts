import type { SectionPlaceholderContent } from "@/types";

export const SECTION_PLACEHOLDERS = [
  {
    id: "experience",
    index: "05",
    eyebrow: "Experience & education",
    title: "The journey so far.",
    description:
      "Education timeline and development experience, including honest placeholders where information is still missing.",
  },
  {
    id: "contact",
    index: "06",
    eyebrow: "Contact",
    title: "Let's build something.",
    description:
      "Email, WhatsApp, GitHub, LinkedIn, and an honest mailto-based contact fallback.",
  },
] as const satisfies readonly SectionPlaceholderContent[];
