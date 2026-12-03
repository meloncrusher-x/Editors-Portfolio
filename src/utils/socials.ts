import { site } from "../data/site";

/** Social links that actually have a URL set — hidden otherwise. */
export function liveSocials(): { label: string; url: string }[] {
  return site.socials.filter((s): s is { label: string; url: string } => typeof s.url === "string");
}
