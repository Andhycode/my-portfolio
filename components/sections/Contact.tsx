import { ContactDetails } from "@/components/contact/ContactDetails";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactSocials } from "@/components/contact/ContactSocials";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CONTACT } from "@/data/contact";
import { PROFILE } from "@/data/profile";
import { getVisibleSocials } from "@/lib/social";
import type { SocialPlatform } from "@/types";

export function Contact() {
  const visibleSocials = getVisibleSocials(PROFILE.socials);
  const socialHrefs = new Map<SocialPlatform, string>(
    visibleSocials.map((social) => [social.platform, social.href]),
  );
  const emailHref = socialHrefs.get("email");
  const whatsappHref = socialHrefs.get("whatsapp");
  const whatsappSocial = visibleSocials.find(
    (social) => social.platform === "whatsapp",
  );
  const whatsappDisplay =
    whatsappSocial?.display ??
    whatsappHref?.replace(/^https?:\/\//, "") ??
    "";
  const followPlatforms = new Set<string>(CONTACT.socials);
  const followSocials = visibleSocials.filter((social) =>
    followPlatforms.has(social.platform),
  );

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="border-t border-border/70 py-20 sm:py-24"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-start justify-between gap-4">
              <SectionHeading
                eyebrow={CONTACT.eyebrow}
                title={CONTACT.title}
                description={CONTACT.description}
                eyebrowRule
                className="mb-0"
              />
              <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-muted sm:block">
                06 / contact
              </span>
            </div>

            {emailHref && whatsappHref ? (
              <ContactDetails
                details={CONTACT.details}
                emailHref={emailHref}
                whatsappHref={whatsappHref}
                whatsappDisplay={whatsappDisplay}
              />
            ) : null}

            <ContactSocials label={CONTACT.followLabel} socials={followSocials} />
          </div>

          <div className="lg:col-span-7">
            {emailHref ? <ContactForm mailtoHref={emailHref} /> : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
