"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CONTACT } from "@/data/contact";
import {
  buildMailtoUrl,
  EMPTY_CONTACT_FORM,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from "@/lib/contact";
import { cn } from "@/lib/cn";
import type { ContactFieldName } from "@/types";

type ContactFormProps = {
  mailtoHref: string;
};

const TEXTAREA_ROWS = 6;

const controlClasses =
  "mt-2 w-full rounded-xl border border-border bg-background/70 px-4 py-3 text-sm leading-6 text-foreground transition-[border-color,box-shadow] duration-150 placeholder:text-muted/70 hover:border-primary/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 motion-reduce:transition-none";
const errorClasses = "border-accent focus:border-accent focus:ring-accent/25";
const spanClasses = {
  half: "sm:col-span-1",
  full: "sm:col-span-2",
} as const;

export function ContactForm({ mailtoHref }: ContactFormProps) {
  const [values, setValues] = useState<ContactFormValues>(EMPTY_CONTACT_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});

  const updateField = (name: ContactFieldName, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) {
        return current;
      }

      const next = { ...current };

      delete next[name];

      return next;
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateContactForm(values);

    setErrors(nextErrors);

    const firstInvalid = CONTACT.fields.find(
      (field) => nextErrors[field.name],
    );

    if (firstInvalid) {
      const element = document.getElementById(`contact-${firstInvalid.name}`);

      if (element instanceof HTMLElement) {
        element.focus();
      }

      return;
    }

    window.location.href = buildMailtoUrl(mailtoHref, values);
  };

  const changeHandler = (name: ContactFieldName) => {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      updateField(name, event.target.value);
    };
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-surface/60 p-6 shadow-xl shadow-black/5 sm:p-8">
      <span
        aria-hidden="true"
        className="absolute left-6 top-0 h-px w-16 bg-primary/60"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-px -right-px size-3 border-b border-r border-primary/50"
      />
      <form
        noValidate
        onSubmit={handleSubmit}
        aria-labelledby="contact-form-title"
        aria-describedby="contact-form-note"
      >
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
            $ compose_message
          </p>
          <span
            aria-hidden="true"
            className="font-mono text-[10px] tracking-[0.18em] text-muted"
          >
            06 / form
          </span>
        </div>
        <h3
          id="contact-form-title"
          className="text-xl font-semibold tracking-tight text-foreground"
        >
          {CONTACT.formTitle}
        </h3>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {CONTACT.fields.map((field) => {
            const error = errors[field.name];
            const fieldId = `contact-${field.name}`;
            const errorId = `${fieldId}-error`;
            const sharedProps = {
              id: fieldId,
              name: field.name,
              value: values[field.name],
              onChange: changeHandler(field.name),
              placeholder: field.placeholder,
              required: true,
              autoComplete: field.autoComplete,
              "aria-invalid": Boolean(error),
              "aria-describedby": error ? errorId : undefined,
              className: cn(controlClasses, error && errorClasses),
            };

            return (
              <div key={field.name} className={spanClasses[field.layout]}>
                <label
                  htmlFor={fieldId}
                  className="block text-xs font-medium uppercase tracking-[0.12em] text-foreground"
                >
                  {field.label}
                  <span aria-hidden="true" className="ml-1 text-primary">
                    *
                  </span>
                </label>
                {field.kind === "textarea" ? (
                  <textarea {...sharedProps} rows={TEXTAREA_ROWS} />
                ) : (
                  <input {...sharedProps} type={field.type ?? "text"} />
                )}
                {error ? (
                  <p
                    id={errorId}
                    role="alert"
                    className="mt-2 text-xs text-accent"
                  >
                    {error}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="mt-7 border-t border-border/70 pt-6">
          <p
            id="contact-form-note"
            className="max-w-md text-xs leading-6 text-muted"
          >
            {CONTACT.note}
          </p>
          <Button type="submit" size="lg" className="mt-5 w-full">
            {CONTACT.submitLabel}
            <Send className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </form>
    </div>
  );
}
