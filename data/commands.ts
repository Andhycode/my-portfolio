import { NAV_ITEMS } from "@/data/navigation";
import { PROFILE } from "@/data/profile";
import { getVisibleSocials } from "@/lib/social";
import type { CommandItem } from "@/types";

const navigationCommands: CommandItem[] = NAV_ITEMS.map((item) => ({
  id: `navigate-${item.id}`,
  label: `Go to ${item.label}`,
  description: `Jump to the ${item.label.toLowerCase()} section.`,
  group: "Navigate",
  keywords: [item.label, item.id, "section", "jump", "go"],
  action: { type: "section", target: item.id },
}));

const visibleSocials = getVisibleSocials(PROFILE.socials);
const github = visibleSocials.find((social) => social.platform === "github");
const email = visibleSocials.find((social) => social.platform === "email");
const emailAddress = email?.href.replace(/^mailto:/, "");

const featureCommands: CommandItem[] = [
  {
    id: "navigate-terminal",
    label: "Go to Developer Terminal",
    description: "Open the interactive, simulated terminal.",
    group: "Navigate",
    keywords: ["terminal", "command", "console", "developer", "section"],
    action: { type: "section", target: "terminal" },
  },
  {
    id: "navigate-github",
    label: "Go to GitHub activity",
    description: "See public repositories fetched from GitHub.",
    group: "Navigate",
    keywords: ["github", "repositories", "repos", "open source", "section"],
    action: { type: "section", target: "github" },
  },
  {
    id: "toggle-theme",
    label: "Toggle color theme",
    description: "Switch between the dark and light themes.",
    group: "Actions",
    keywords: ["theme", "dark", "light", "appearance", "color"],
    action: { type: "theme" },
  },
];

if (github) {
  featureCommands.push({
    id: "open-github-profile",
    label: "Open GitHub profile",
    description: `Visit ${github.href} in a new tab.`,
    group: "Actions",
    keywords: ["github", "profile", "external", "open"],
    action: { type: "external", href: github.href },
  });
}

if (emailAddress) {
  featureCommands.push({
    id: "copy-email",
    label: "Copy email address",
    description: `Copy ${emailAddress} to the clipboard.`,
    group: "Actions",
    keywords: ["email", "copy", "clipboard", "contact"],
    action: { type: "copy-email", email: emailAddress },
  });
}

export const COMMAND_ITEMS: readonly CommandItem[] = [
  ...navigationCommands,
  ...featureCommands,
];
