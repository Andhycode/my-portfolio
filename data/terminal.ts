import type { TerminalCommand } from "@/types";

export const TERMINAL_PROMPT = "guest@andhika:~$";

export const TERMINAL_WELCOME = [
  "Portfolio terminal ready.",
  'Type "help" to list the available commands.',
] as const;

export const TERMINAL_COMMANDS = [
  { name: "help", description: "List the available commands." },
  { name: "whoami", description: "Show the name, roles, and location." },
  { name: "about", description: "Show a short profile summary." },
  { name: "skills", description: "List the tools grouped by category." },
  { name: "projects", description: "List projects, statuses, and tech." },
  { name: "experience", description: "Show education and learning areas." },
  { name: "contact", description: "Show public contact channels." },
  { name: "github", description: "Show the public GitHub profile URL." },
  { name: "theme", description: "Toggle the dark and light themes." },
  { name: "clear", description: "Clear the terminal output." },
] as const satisfies readonly TerminalCommand[];
