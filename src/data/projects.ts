/**
 * Central project data. Every project on the site renders from this file —
 * add, edit or remove entries here and the grid, work index and detail
 * pages all follow.
 *
 * Rules of thumb:
 * - `featured: true` renders a project large in the homepage grid (keep one).
 * - `video.src` accepts a local path, a YouTube or a Vimeo URL (see
 *   src/utils/video.ts). It is only loaded when the visitor presses play.
 * - `thumb` and `stills` point at files in /public/images. Placeholder
 *   posters can be regenerated with `npm run posters` — replace them with
 *   real frames as work becomes available.
 * - Every entry marked SAMPLE is placeholder content: never present sample
 *   clients, metrics or credits as real work.
 */

export type Project = {
  slug: string;
  title: string;
  category: "YouTube" | "Commercial" | "Social Media" | "Motion Graphics";
  year: number;
  /** SAMPLE — a real client name, or "Independent". */
  client: string;
  /** SAMPLE — one or two sentences. */
  summary: string;
  /** SAMPLE — the creative approach, shown on the detail page. */
  approach: string[];
  role: string;
  /** Optional — shown only when non-empty. */
  software: string[];
  thumb: string;
  thumbAlt: string;
  /** Poster used on the detail page when the video has not started. */
  poster: string;
  video: {
    /** SAMPLE — local path or YouTube/Vimeo URL. `null` shows a placeholder. */
    src: string | null;
  };
  stills: { src: string; alt: string }[];
};

export const projects: Project[] = [
  {
    slug: "northlight-brand-film",
    title: "Northlight — Brand Film",
    category: "Commercial",
    year: 2025,
    client: "Sample Client",
    summary:
      "A ninety-second brand film built around restraint: long takes, patient cuts and a score that carries the last act.",
    approach: [
      "SAMPLE — The assembly kept the director's long takes intact and cut only where the story demanded it, letting performance and sound do the work.",
      "SAMPLE — The grade and sound mix were finished in the same pass as the edit, so picture and audio were balanced as one decision rather than two.",
    ],
    role: "Editor",
    software: ["Premiere Pro", "DaVinci Resolve"],
    thumb: "/images/projects/northlight.svg",
    thumbAlt: "Placeholder frame for the Northlight brand film",
    poster: "/images/projects/northlight.svg",
    video: { src: null },
    stills: [
      { src: "/images/projects/northlight-still-1.svg", alt: "Placeholder still — opening frame" },
      { src: "/images/projects/northlight-still-2.svg", alt: "Placeholder still — mid-frame" },
    ],
  },
  {
    slug: "the-long-game",
    title: "The Long Game",
    category: "YouTube",
    year: 2025,
    client: "Sample Client",
    summary:
      "A twenty-minute documentary cut for retention without sacrificing patience — chapter breaks timed to the story, not the algorithm.",
    approach: [
      "SAMPLE — Interviews were cut for rhythm first, then structured into chapters with cold-open hooks rewritten against real retention data.",
    ],
    role: "Editor",
    software: ["Premiere Pro", "Audition"],
    thumb: "/images/projects/long-game.svg",
    thumbAlt: "Placeholder frame for The Long Game documentary",
    poster: "/images/projects/long-game.svg",
    video: { src: null },
    stills: [
      { src: "/images/projects/long-game-still-1.svg", alt: "Placeholder still — interview setup" },
    ],
  },
  {
    slug: "pulse-series",
    title: "Pulse — Social Series",
    category: "Social Media",
    year: 2024,
    client: "Sample Client",
    summary:
      "Twelve vertical shorts cut to a strict rhythm: a beat per idea, a caption per beat, nothing on screen longer than it deserves.",
    approach: [
      "SAMPLE — Each episode was built on a beat grid — music chosen first, cuts locked to it, captions treated as part of the timing rather than an overlay.",
    ],
    role: "Editor",
    software: ["Premiere Pro", "After Effects"],
    thumb: "/images/projects/pulse.svg",
    thumbAlt: "Placeholder frame for the Pulse social series",
    poster: "/images/projects/pulse.svg",
    video: { src: null },
    stills: [],
  },
  {
    slug: "kinetic-type-reel",
    title: "Kinetic Type Study",
    category: "Motion Graphics",
    year: 2024,
    client: "Independent",
    summary:
      "A self-initiated motion study: typography driven entirely by audio transients, no keyframe left where a rule could do the work.",
    approach: [
      "SAMPLE — Expressions drove every movement from the audio waveform, so re-timing the music re-timed the animation — a study in systems over keyframes.",
    ],
    role: "Design & Animation",
    software: ["After Effects"],
    thumb: "/images/projects/kinetic.svg",
    thumbAlt: "Placeholder frame for the Kinetic Type study",
    poster: "/images/projects/kinetic.svg",
    video: { src: null },
    stills: [
      { src: "/images/projects/kinetic-still-1.svg", alt: "Placeholder still — type animation frame" },
    ],
  },
  {
    slug: "fieldnotes",
    title: "Fieldnotes",
    category: "YouTube",
    year: 2024,
    client: "Sample Client",
    summary:
      "A travel series cut like a notebook: fragments, pauses and ambient sound stitched into episodes that breathe.",
    approach: [
      "SAMPLE — The edit leans on ambient sound bridges instead of music, letting location audio carry transitions between chapters.",
    ],
    role: "Editor",
    software: ["Premiere Pro", "Audition"],
    thumb: "/images/projects/fieldnotes.svg",
    thumbAlt: "Placeholder frame for the Fieldnotes travel series",
    poster: "/images/projects/fieldnotes.svg",
    video: { src: null },
    stills: [],
  },
  {
    slug: "aurora-launch",
    title: "Aurora — Launch Spot",
    category: "Commercial",
    year: 2023,
    client: "Sample Client",
    summary:
      "A thirty-second product launch spot where every frame earns its slot — cut to the frame against a locked voiceover.",
    approach: [
      "SAMPLE — The spot was cut against a locked VO with a frame-accurate brief: thirty seconds, one idea per beat, no overlap.",
    ],
    role: "Editor",
    software: ["Premiere Pro", "After Effects"],
    thumb: "/images/projects/aurora.svg",
    thumbAlt: "Placeholder frame for the Aurora launch spot",
    poster: "/images/projects/aurora.svg",
    video: { src: null },
    stills: [],
  },
];

/** Projects to show in the homepage grid, in order (featured first). */
export const featuredProjects = projects.slice(0, 5);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function nextProject(slug: string): Project {
  const index = projects.findIndex((p) => p.slug === slug);
  return projects[(index + 1) % projects.length];
}
