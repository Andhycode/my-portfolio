import type { SocialLink } from "@/types";

const MAILTO_PREFIX = "mailto:";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Returns a usable href for a social entry, or null when the value cannot be
 * rendered safely. Accepts absolute http(s) URLs and valid mailto addresses.
 */
export function normalizeSocialHref(href: string): string | null {
  const value = href.trim();

  if (!value) {
    return null;
  }

  if (value.toLowerCase().startsWith(MAILTO_PREFIX)) {
    const address = value.slice(MAILTO_PREFIX.length).trim();

    return EMAIL_PATTERN.test(address) ? `${MAILTO_PREFIX}${address}` : null;
  }

  try {
    const url = new URL(value);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return null;
    }

    return url.toString();
  } catch {
    return null;
  }
}

/**
 * Filters social entries down to the ones with a valid, non-placeholder URL.
 */
export function getVisibleSocials(
  socials: readonly SocialLink[],
): SocialLink[] {
  const visible: SocialLink[] = [];

  for (const social of socials) {
    if (social.isPlaceholder) {
      continue;
    }

    const href = normalizeSocialHref(social.href);

    if (href) {
      visible.push({ ...social, href });
    }
  }

  return visible;
}
