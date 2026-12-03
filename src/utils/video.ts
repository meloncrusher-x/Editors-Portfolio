/**
 * Resolves a video source into an embeddable form.
 * - Local files ("/media/reel.mp4") render as <video> with a poster.
 * - YouTube / Vimeo URLs load inside an iframe, created only when the
 *   visitor presses play, so nothing is fetched before it is needed.
 */

export type ResolvedVideo =
  | { kind: "file"; src: string }
  | { kind: "embed"; src: string; provider: "youtube" | "vimeo" }
  | { kind: "none" };

export function resolveVideo(src: string | null | undefined): ResolvedVideo {
  if (!src) return { kind: "none" };

  if (src.startsWith("/")) return { kind: "file", src };

  const url = URL.parse(src);
  if (!url) return { kind: "none" };

  const host = url.hostname.replace(/^www\./, "");

  if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
    const id = url.searchParams.get("v") ?? url.pathname.split("/").filter(Boolean).pop();
    if (id) {
      return {
        kind: "embed",
        provider: "youtube",
        src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`,
      };
    }
  }

  if (host === "youtu.be") {
    const id = url.pathname.split("/").filter(Boolean)[0];
    if (id) {
      return {
        kind: "embed",
        provider: "youtube",
        src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`,
      };
    }
  }

  if (host === "vimeo.com") {
    const id = url.pathname.split("/").filter(Boolean)[0];
    if (id && /^\d+$/.test(id)) {
      return {
        kind: "embed",
        provider: "vimeo",
        src: `https://player.vimeo.com/video/${encodeURIComponent(id)}?autoplay=1`,
      };
    }
  }

  return { kind: "none" };
}
