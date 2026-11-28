import type { EducationEntry, LearningArea } from "@/types";

export const EDUCATION_ENTRIES: readonly EducationEntry[] = [
  {
    id: "smkn-2-bandung",
    institution: "SMKN 2 Bandung",
    program: "Software Engineering (Rekayasa Perangkat Lunak / RPL)",
    period: "2025–2028",
    status: "In Progress",
  },
  {
    id: "smpn-15-bandung",
    institution: "SMPN 15 Bandung",
    period: "2022–2025",
  },
  {
    id: "sdn-134-panorama",
    institution: "SDN 134 Panorama",
    period: "2016–2022",
  },
];

export const LEARNING_AREAS: readonly LearningArea[] = [
  {
    id: "web-development",
    title: "Web Development",
    description:
      "Learning and building web applications using technologies such as HTML, CSS, JavaScript, PHP, Laravel, Next.js, and related tools.",
    icon: "web",
  },
  {
    id: "mobile-development",
    title: "Mobile Development",
    description:
      "Exploring mobile application development with Flutter and Dart.",
    icon: "mobile",
  },
  {
    id: "desktop-development",
    title: "Desktop Development",
    description:
      "Exploring desktop application development with C# and Avalonia UI.",
    icon: "desktop",
  },
  {
    id: "personal-projects",
    title: "Personal Projects",
    description:
      "Applying technical knowledge through personal and school-related projects.",
    icon: "projects",
    projectIds: ["wedding-invitation", "personal-portfolio", "simlab-rpl"],
  },
];
