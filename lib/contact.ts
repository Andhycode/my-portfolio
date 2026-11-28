import { CONTACT } from "@/data/contact";
import type { ContactFieldName } from "@/types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactFormValues = Record<ContactFieldName, string>;
export type ContactFormErrors = Partial<Record<ContactFieldName, string>>;

export const EMPTY_CONTACT_FORM: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function validateContactForm(
  values: ContactFormValues,
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  for (const field of CONTACT.fields) {
    if (!values[field.name].trim()) {
      errors[field.name] = field.requiredMessage;
    }
  }

  const email = values.email.trim();

  if (email && !EMAIL_PATTERN.test(email)) {
    errors.email = CONTACT.emailFormatMessage;
  }

  return errors;
}

export function buildMailtoUrl(
  href: string,
  values: ContactFormValues,
): string {
  const subject = values.subject.trim();
  const body = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Subject: ${subject}`,
    "",
    values.message.trim(),
  ].join("\n");

  return `${href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
