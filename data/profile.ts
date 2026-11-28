import type { Profile } from "@/types";

export const PROFILE = {
  name: "Andhika Bayuputra",
  roles: ["Fullstack Developer", "Flutter Developer", "Desktop Developer"],
  greeting: "Hello, I'm",
  intro:
    "I'm passionate about web development and enjoy turning ideas into useful applications. I'm always exploring new technologies and improving my skills as a developer.",
  location: "Indonesia",
  focusStack: ["Next.js", "TypeScript", "Tailwind CSS", "Laravel", "Flutter"],
  availability: {
    label: "Open to opportunities",
    isPlaceholder: true,
  },
  socials: [
    {
      platform: "github",
      label: "GitHub",
      href: "https://github.com/Andhycode",
    },
    {
      platform: "linkedin",
      label: "LinkedIn",
      href: "https://linkedin.com/in/andhika-bayuputra-652a08421",
    },
    {
      platform: "instagram",
      label: "Instagram",
      href: "https://instagram.com/andhyx28",
    },
    {
      platform: "whatsapp",
      label: "WhatsApp",
      href: "https://wa.me/6285872594124",
      display: "+62 858-7259-4124",
    },
    {
      platform: "email",
      label: "Email",
      href: "mailto:andhisan283@gmail.com",
    },
  ],
} as const satisfies Profile;
