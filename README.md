# Shifat Ahmed — Editors Portfolio

**THE EDIT — precision in every frame.** A premium, art-directed portfolio for a
video editor, built with [Astro](https://astro.build). Static output, no UI
framework, vanilla CSS design system.

## Quick start

```bash
npm install
npm run dev       # local dev server
npm run build     # static build into dist/
npm run posters   # regenerate the typographic placeholder posters
```

## Stack

- **Astro 5** — static pages, view transitions, zero runtime framework
- **Vanilla CSS** — one design system in `src/styles/global.css`
- **TypeScript** — content lives in typed data modules
- Dependencies: `astro`, `@astrojs/sitemap`. Nothing else.

## Structure

```
src/
  data/site.ts       Editor name, email, socials, showreel, about, tools
  data/projects.ts   All projects — the single source of truth
  layouts/Base.astro Head, SEO, OG tags, JSON-LD, nav, footer, reveal script
  components/        Nav, Footer, VideoFrame, ProjectCard
  pages/index.astro  Homepage (hero, work grid, about, contact)
  pages/work/        Work index + project detail pages
  utils/video.ts     Local file / YouTube / Vimeo source resolution
scripts/
  generate-posters.mjs  Typographic placeholder posters (npm run posters)
public/images/       Posters and stills — replace with real frames
```

## Replacing the sample content

Everything marked **SAMPLE** in `src/data/site.ts` and `src/data/projects.ts`
is placeholder content. Swap in the real thing:

1. **Showreel** — set `site.showreel.src` to a local file (`/media/reel.mp4`)
   or a YouTube/Vimeo URL. It loads only when the visitor presses play.
   Replace `public/images/showreel-poster.svg` with a real frame.
2. **Projects** — edit the array in `src/data/projects.ts`. Point `thumb`,
   `poster` and `stills` at real images, set `video.src`, and mark one
   project `featured`-sized in the homepage grid (`src/pages/index.astro`).
   Client names are currently `Sample Client` — never publish those as real.
3. **Portrait** — replace `public/images/portrait.svg` with a photograph.
4. **Contact** — set `site.email` and the social URLs in `site.ts`
   (links with a `null` URL are hidden automatically).
5. **Domain** — update `site` in `astro.config.mjs` and `seo.origin` in
   `site.ts` before launch.

## Design system

Palette: background `#11110F`, text `#F0EEE8`, secondary `#92918B`,
accent `#F15B40`, borders `#30302C`.
Type: Space Grotesk (display), Inter (body), IBM Plex Mono (timecodes,
metadata). Motion: strong ease-out, UI under 300ms, `prefers-reduced-motion`
respected everywhere.
