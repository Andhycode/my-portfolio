import { ABOUT } from "@/data/about";
import { EDUCATION_ENTRIES, LEARNING_AREAS } from "@/data/experience";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { SKILL_CATEGORIES } from "@/data/skills";
import { TERMINAL_COMMANDS } from "@/data/terminal";
import { getVisibleSocials } from "@/lib/social";
import type { TerminalCommandResult } from "@/types";

function formatHelp(): string[] {
  return [
    "Available commands:",
    ...TERMINAL_COMMANDS.map(
      (command) => `  ${command.name.padEnd(12)} ${command.description}`,
    ),
  ];
}

function formatAbout(): string[] {
  return [
    ABOUT.narrative,
    "",
    `Focus: ${ABOUT.focus.join(", ")}`,
    `Based in: ${PROFILE.location}`,
  ];
}

function formatSkills(): string[] {
  return SKILL_CATEGORIES.flatMap((category) => [
    `${category.label}: ${category.skills.join(", ")}`,
    "",
  ]);
}

function formatProjects(): string[] {
  return PROJECTS.flatMap((project) => [
    `${project.title} [${project.status}]`,
    `  ${project.technologies.join(" · ")}`,
  ]);
}

function formatExperience(): string[] {
  const education = EDUCATION_ENTRIES.map((entry) => {
    const program = entry.program ? ` — ${entry.program}` : "";

    return `  ${entry.institution}${program} (${entry.period})`;
  });

  return [
    "Education:",
    ...education,
    "",
    "Learning & development:",
    ...LEARNING_AREAS.map((area) => `  ${area.title} — ${area.description}`),
  ];
}

function formatContact(): string[] {
  const socials = getVisibleSocials(PROFILE.socials);

  return socials.map((social) => {
    const value =
      social.platform === "email"
        ? social.href.replace(/^mailto:/, "")
        : social.display ?? social.href;

    return `${social.label}: ${value}`;
  });
}

function formatGitHub(): string[] {
  const github = getVisibleSocials(PROFILE.socials).find(
    (social) => social.platform === "github",
  );

  if (!github) {
    return ["No public GitHub profile is configured."];
  }

  return [
    `GitHub: ${github.href}`,
    "Public repositories are listed in the GitHub activity section.",
  ];
}

export function runTerminalCommand(input: string): TerminalCommandResult {
  const normalized = input.trim();

  if (!normalized) {
    return { lines: [] };
  }

  const command = normalized.split(/\s+/)[0]?.toLowerCase() ?? "";

  switch (command) {
    case "help":
      return { lines: formatHelp() };
    case "whoami":
      return {
        lines: [
          `${PROFILE.name} — ${PROFILE.roles.join(" / ")}`,
          `Based in ${PROFILE.location}.`,
        ],
      };
    case "about":
      return { lines: formatAbout() };
    case "skills":
      return { lines: formatSkills() };
    case "projects":
      return { lines: formatProjects() };
    case "experience":
      return { lines: formatExperience() };
    case "contact":
      return { lines: formatContact() };
    case "github":
      return { lines: formatGitHub() };
    case "theme":
      return { lines: [], action: "toggle-theme" };
    case "clear":
      return { lines: [], action: "clear" };
    default:
      return {
        lines: [
          `command not found: ${command}. Type "help" for available commands.`,
        ],
      };
  }
}
