import { PROFILE } from "@/data/profile";
import { getVisibleSocials } from "@/lib/social";
import { SITE_URL } from "@/lib/site";

export function StructuredData() {
  const sameAs = getVisibleSocials(PROFILE.socials)
    .map((social) => social.href)
    .filter((href) => href.startsWith("http"));

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    jobTitle: PROFILE.roles[0] ?? PROFILE.name,
    url: SITE_URL,
    sameAs,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
    />
  );
}
