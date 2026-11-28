import type { ProjectLink } from "@/types";

/**
 * Returns only project links that are absolute http(s) URLs. Empty, relative,
 * or malformed values are dropped so the UI never renders a dead link.
 */
export function getVisibleProjectLinks(
  links: readonly ProjectLink[] = [],
): ProjectLink[] {
  return links.filter((link) => {
    try {
      const url = new URL(link.href);

      return url.protocol === "https:" || url.protocol === "http:";
    } catch {
      return false;
    }
  });
}
