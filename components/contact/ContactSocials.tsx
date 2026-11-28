import type { IconType } from "react-icons";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa6";
import type { SocialLink, SocialPlatform } from "@/types";

type ContactSocialsProps = {
  label: string;
  socials: readonly SocialLink[];
};

const SOCIAL_ICONS: Partial<Record<SocialPlatform, IconType>> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
};

export function ContactSocials({ label, socials }: ContactSocialsProps) {
  if (socials.length === 0) {
    return null;
  }

  return (
    <div className="mt-8">
      <div className="flex items-center gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          {label}
        </span>
        <span aria-hidden="true" className="h-px w-10 bg-border" />
      </div>
      <ul className="mt-4 flex flex-wrap items-center gap-2">
        {socials.map((social) => {
          const Icon = SOCIAL_ICONS[social.platform];

          if (!Icon) {
            return null;
          }

          return (
            <li key={social.platform}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} (opens in a new tab)`}
                title={social.label}
                className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-surface/40 text-muted transition-colors duration-150 hover:border-primary/50 hover:text-primary"
              >
                <Icon className="size-4" aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
