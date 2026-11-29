import type { IconType } from "react-icons";
import {
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa6";
import { ArrowDown, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Magnetic } from "@/components/effects/Magnetic";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PROFILE } from "@/data/profile";
import { getVisibleSocials } from "@/lib/social";
import type { SocialPlatform } from "@/types";
import { HeroTyping } from "./HeroTyping";
import { HeroVisual } from "./HeroVisual";

const SOCIAL_ICONS: Record<SocialPlatform, IconType> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  whatsapp: FaWhatsapp,
  email: FaEnvelope,
};

export function Hero() {
  const socials = getVisibleSocials(PROFILE.socials);

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-size-[64px_64px] opacity-[0.14] mask-[radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="absolute -top-32 right-0 size-120 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 size-96 rounded-full bg-secondary/10 blur-3xl" />
      </div>

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="max-w-2xl">
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              <span
                title={
                  PROFILE.availability.isPlaceholder
                    ? "Placeholder status — update in data/profile.ts"
                    : undefined
                }
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
              >
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-primary ring-2 ring-primary/20"
                />
                {PROFILE.availability.label}
                {PROFILE.availability.isPlaceholder ? (
                  <span
                    className="text-accent"
                    aria-label="Placeholder status"
                  >
                    *
                  </span>
                ) : null}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                <MapPin className="size-3 text-secondary" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </div>

            <HeroTyping />

            <p className="mt-6 max-w-xl text-sm leading-7 text-muted sm:text-base">
              {PROFILE.intro}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <Button href="#projects" size="lg">
                  View Projects
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Button>
              </Magnetic>
              <Magnetic>
                <Button href="#contact" variant="outline" size="lg">
                  Contact Me
                  <Mail className="size-4" aria-hidden="true" />
                </Button>
              </Magnetic>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                Find me
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-border" />
              <div className="flex flex-wrap items-center gap-2">
                {socials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.platform];
                  const isExternal = social.href.startsWith("http");

                  return (
                    <a
                      key={social.platform}
                      href={social.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      aria-label={
                        isExternal
                          ? `${social.label} (opens in a new tab)`
                          : social.label
                      }
                      title={social.label}
                      className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-surface/60 text-muted transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      <Icon className="size-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <HeroVisual />
        </div>
      </Container>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden min-h-9 -translate-x-1/2 items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted backdrop-blur transition-colors hover:text-primary lg:flex"
      >
        Scroll to explore
        <ArrowDown className="size-3" aria-hidden="true" />
      </a>
    </section>
  );
}
