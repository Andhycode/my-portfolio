import type { SectionPlaceholderContent } from "@/types";

export const SECTION_PLACEHOLDERS = [
  {
    id: "contact",
    index: "06",
    eyebrow: "Contact",
    title: "Let's build something.",
    description:
      "Email, WhatsApp, GitHub, LinkedIn, and an honest mailto-based contact fallback.",
  },
] as const satisfies readonly SectionPlaceholderContent[];
