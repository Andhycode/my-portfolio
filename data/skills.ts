import type { SkillCategory } from "@/types";

export const SKILL_CATEGORIES = [
  {
    id: "languages",
    label: "Programming Languages",
    note: "Languages I use to build and experiment.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "PHP",
      "Dart",
      "C++",
      "C#",
    ],
  },
  {
    id: "frameworks",
    label: "Frameworks & Libraries",
    note: "Frameworks and libraries for web and mobile development.",
    skills: ["Next.js", "Laravel", "Flutter", "React", "Tailwind CSS"],
  },
  {
    id: "database",
    label: "Database",
    note: "Data storage for the applications I build.",
    skills: ["MySQL", "Supabase"],
  },
  {
    id: "tools",
    label: "Tools & Environment",
    note: "Version control and the environment I work in.",
    skills: ["Git", "GitHub", "Visual Studio Code", "Linux"],
  },
] as const satisfies readonly SkillCategory[];
