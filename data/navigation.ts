import type { NavItem } from "@/types";

export const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home", index: "01" },
  { id: "about", label: "About", href: "#about", index: "02" },
  { id: "skills", label: "Skills", href: "#skills", index: "03" },
  { id: "projects", label: "Projects", href: "#projects", index: "04" },
  { id: "experience", label: "Experience", href: "#experience", index: "05" },
  { id: "contact", label: "Contact", href: "#contact", index: "06" },
] as const satisfies readonly NavItem[];

export const SECTION_IDS = NAV_ITEMS.map((item) => item.id);
