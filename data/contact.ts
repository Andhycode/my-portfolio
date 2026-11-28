import type { ContactContent } from "@/types";

export const CONTACT = {
  eyebrow: "GET IN TOUCH",
  title: "Let's build something together.",
  description:
    "Have an idea, a project, or just want to connect? Feel free to reach out. I'm always open to meaningful conversations and opportunities to learn and collaborate.",
  formTitle: "Send a Message",
  note: "Submitting opens your email app with the draft ready to send. Nothing is stored on this site.",
  submitLabel: "Send Message",
  emailFormatMessage: "Please enter a valid email address.",
  followLabel: "FOLLOW ME",
  details: [
    { id: "email", platform: "email", label: "Email" },
    { id: "whatsapp", platform: "whatsapp", label: "WhatsApp" },
  ],
  socials: ["github", "linkedin", "instagram"],
  fields: [
    {
      name: "name",
      label: "Your Name",
      placeholder: "Your name",
      kind: "input",
      type: "text",
      autoComplete: "name",
      layout: "half",
      requiredMessage: "Please enter your name.",
    },
    {
      name: "email",
      label: "Email Address",
      placeholder: "you@example.com",
      kind: "input",
      type: "email",
      autoComplete: "email",
      layout: "half",
      requiredMessage: "Please enter your email address.",
    },
    {
      name: "subject",
      label: "Subject",
      placeholder: "What would you like to discuss?",
      kind: "input",
      type: "text",
      autoComplete: "off",
      layout: "full",
      requiredMessage: "Please enter a subject.",
    },
    {
      name: "message",
      label: "Message",
      placeholder: "Tell me a little about your project...",
      kind: "textarea",
      autoComplete: "off",
      layout: "full",
      requiredMessage: "Please write a message first.",
    },
  ],
} as const satisfies ContactContent;
