import type { Project } from "@/types";

export const PROJECTS = [
  {
    id: "wedding-invitation",
    index: "01",
    title: "Wedding Invitation",
    description:
      "A digital wedding invitation website featuring event information, countdown, and interactive guest-facing features.",
    status: "Completed",
    technologies: ["Next.js", "React", "Tailwind CSS", "Supabase"],
    preview: "invitation",
    featured: true,
  },
  {
    id: "personal-portfolio",
    index: "02",
    title: "Personal Portfolio",
    description:
      "A personal developer portfolio showcasing profile information, technical skills, projects, and development journey.",
    status: "In Development",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    preview: "portfolio",
    featured: false,
  },
  {
    id: "simlab-rpl",
    index: "03",
    title: "SIMLAB-RPL",
    description:
      "An inventory management application for the RPL laboratory, designed to organize and manage laboratory inventory data.",
    status: "In Development",
    technologies: ["Laravel", "MySQL", "Tailwind CSS"],
    preview: "inventory",
    featured: false,
  },
] as const satisfies readonly Project[];
