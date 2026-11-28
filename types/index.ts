export type NavItem = {
  id: string;
  label: string;
  href: `#${string}`;
  index: string;
};

export type SocialPlatform =
  | "github"
  | "linkedin"
  | "instagram"
  | "whatsapp"
  | "email";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  href: string;
  isPlaceholder?: boolean;
};

export type Availability = {
  label: string;
  isPlaceholder?: boolean;
};

export type Profile = {
  name: string;
  roles: readonly string[];
  greeting: string;
  intro: string;
  location: string;
  focusStack: readonly string[];
  availability: Availability;
  socials: readonly SocialLink[];
};

export type SectionPlaceholderContent = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description: string;
};

export type AboutFact = {
  label: string;
  value: string;
  isPlaceholder?: boolean;
};

export type AboutContent = {
  eyebrow: string;
  title: string;
  narrative: string;
  focus: readonly string[];
  facts: readonly AboutFact[];
};

export type SkillCategory = {
  id: string;
  label: string;
  note: string;
  skills: readonly string[];
};
