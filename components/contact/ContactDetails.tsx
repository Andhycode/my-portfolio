import { ArrowUpRight, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { cn } from "@/lib/cn";
import type { ContactDetail } from "@/types";

type ContactDetailsProps = {
  details: readonly ContactDetail[];
  emailHref: string;
  whatsappHref: string;
  whatsappDisplay: string;
};

export function ContactDetails({
  details,
  emailHref,
  whatsappHref,
  whatsappDisplay,
}: ContactDetailsProps) {
  return (
    <div className="mt-8">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
        {"// direct channels"}
      </p>
      <ul className="mt-4 grid gap-3">
        {details.map((detail) => {
          const isEmail = detail.platform === "email";
          const href = isEmail ? emailHref : whatsappHref;
          const value = isEmail
            ? emailHref.slice("mailto:".length)
            : whatsappDisplay;

          if (isEmail) {
            return (
              <li key={detail.id}>
                <div className="rounded-2xl border border-border bg-surface/40 p-4 transition-colors duration-150 hover:border-primary/40 hover:bg-surface/70">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href={href}
                      className="group flex min-w-0 flex-1 items-center gap-3"
                    >
                      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/40 bg-primary/10 text-primary">
                        <Mail className="size-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                          {detail.label}
                        </span>
                        <span
                          className="mt-1 block truncate text-sm text-foreground"
                          title={value}
                        >
                          {value}
                        </span>
                      </span>
                    </a>
                    <CopyEmailButton email={value} className="self-start sm:self-auto" />
                  </div>
                </div>
              </li>
            );
          }

          return (
            <li key={detail.id}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${detail.label}, ${value} (opens in a new tab)`}
                className="group flex items-center gap-3 rounded-2xl border border-border bg-surface/40 p-4 transition-colors duration-150 hover:border-primary/40 hover:bg-surface/70"
              >
                <span
                  className={cn(
                    "inline-flex size-10 shrink-0 items-center justify-center rounded-xl border",
                    "border-border bg-background/60 text-muted group-hover:text-primary",
                  )}
                >
                  <FaWhatsapp className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    {detail.label}
                  </span>
                  <span
                    className="mt-1 block truncate text-sm text-foreground"
                    title={value}
                  >
                    {value}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary motion-reduce:transition-none"
                />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
