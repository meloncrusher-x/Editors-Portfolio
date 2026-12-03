/**
 * Site-wide content. Every value marked SAMPLE is placeholder content —
 * replace it with real information before launch.
 */

export const site = {
  /** Editor name — appears in the wordmark, titles and metadata. */
  name: "Shifat Ahmed",
  role: "Video Editor",

  /** SAMPLE — replace with the real email address. */
  email: "hello@shifatahmed.example",

  /** SAMPLE — replace with real profiles. Set to `null` to hide a link. */
  socials: [
    { label: "Vimeo", url: null },
    { label: "YouTube", url: null },
    { label: "Instagram", url: null },
    { label: "LinkedIn", url: null },
  ],

  /** Availability shown in the navigation and contact section. */
  availability: {
    available: true,
    label: "Available for projects",
  },

  /**
   * Showreel. The centrepiece of the homepage.
   * `src` accepts a local file path (/media/reel.mp4) or a YouTube/Vimeo URL —
   * handled by `videoEmbed()` in src/utils/video.ts.
   * SAMPLE — no reel file yet, so the poster shows a placeholder state.
   */
  showreel: {
    title: "The Spark — Showreel ’25",
    /** SAMPLE — e.g. "/media/showreel.mp4" or "https://youtube.com/watch?v=…" */
    src: null as string | null,
    poster: "/images/showreel-poster.svg",
    /** SAMPLE — real runtime of the reel, shown in the slate. */
    duration: "01:24",
  },

  /** SAMPLE — concise introduction. Keep it human and specific. */
  intro:
    "I'm Shifat — a video editor who cares about the half-second you don't notice. I cut stories that hold attention and land the point, from long-form YouTube to tight commercial spots.",

  /** SAMPLE — editing philosophy, one or two sentences. */
  philosophy:
    "Editing is decision-making. Every cut either earns its place or costs the viewer something — my job is to make sure the story never pays that cost. Rhythm first, polish second, effects last.",

  /** SAMPLE — creative strengths. Three or four, short. */
  strengths: [
    "Narrative structure and pacing",
    "Rhythm-driven cuts for retention",
    "Colour-consistent, brand-aware finishing",
    "Sound design and music editing",
  ],

  /** SAMPLE — software and tools. */
  tools: [
    "Premiere Pro",
    "After Effects",
    "DaVinci Resolve",
    "Audition",
    "Figma",
  ],

  /** Portrait shown in the About section. SAMPLE — replace the file. */
  portrait: {
    src: "/images/portrait.svg",
    alt: "Portrait of Shifat Ahmed, video editor",
  },
} as const;

/** Default SEO values — pages can override title and description. */
export const seo = {
  /** SAMPLE — production domain, mirrored in astro.config.mjs. */
  origin: "https://shifatahmed.example",
  title: "Shifat Ahmed — Video Editor",
  description:
    "Shifat Ahmed is a video editor shaping raw footage into compelling visual stories — commercials, YouTube, social media and motion design. SAMPLE description — replace before launch.",
  ogImage: "/images/showreel-poster.svg",
} as const;
