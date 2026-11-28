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
  display?: string;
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

export type ProjectStatus = "Completed" | "In Development";

export type ProjectPreviewVariant = "invitation" | "portfolio" | "inventory";

export type ProjectLink = {
  label: string;
  href: string;
  kind: "repository" | "demo";
};

export type Project = {
  id: string;
  index: string;
  title: string;
  description: string;
  status: ProjectStatus;
  technologies: readonly string[];
  preview: ProjectPreviewVariant;
  featured?: boolean;
  links?: readonly ProjectLink[];
};

export type EducationStatus = "In Progress" | "Completed";

export type EducationEntry = {
  id: string;
  institution: string;
  program?: string;
  period: string;
  status?: EducationStatus;
};

export type LearningAreaIcon = "web" | "mobile" | "desktop" | "projects";

export type LearningArea = {
  id: string;
  title: string;
  description: string;
  icon: LearningAreaIcon;
  projectIds?: readonly string[];
};

export type ContactInfoPlatform = "email" | "whatsapp";

export type ContactDetail = {
  id: string;
  platform: ContactInfoPlatform;
  label: string;
};

export type ContactSocialPlatform = Extract<
  SocialPlatform,
  "github" | "linkedin" | "instagram"
>;

export type ContactFieldName = "name" | "email" | "subject" | "message";

export type ContactField = {
  name: ContactFieldName;
  label: string;
  placeholder: string;
  kind: "input" | "textarea";
  type?: "text" | "email";
  autoComplete?: string;
  layout: "half" | "full";
  requiredMessage: string;
};

export type ContactContent = {
  eyebrow: string;
  title: string;
  description: string;
  formTitle: string;
  note: string;
  submitLabel: string;
  emailFormatMessage: string;
  followLabel: string;
  details: readonly ContactDetail[];
  socials: readonly ContactSocialPlatform[];
  fields: readonly ContactField[];
};
