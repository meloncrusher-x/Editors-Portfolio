/**
 * Generates the typographic placeholder posters used across the site:
 * a showreel poster, a portrait placeholder, and per-project thumbs and
 * stills. Deliberate compositions in the site's design system — replace
 * them with real frames as work becomes available.
 *
 * Run: npm run posters
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const BG = "#11110F";
const INK = "#F0EEE8";
const INK2 = "#92918B";
const LINE = "#30302C";
const ACCENT = "#F15B40";

function cropMarks(w, h) {
  const m = 18;
  const s = 22;
  const stroke = `stroke="${INK2}" stroke-width="2" fill="none"`;
  return `
  <path d="M ${m} ${m + s} V ${m} H ${m + s}" ${stroke} />
  <path d="M ${w - m - s} ${m} H ${w - m} V ${m + s}" ${stroke} />
  <path d="M ${w - m} ${h - m - s} V ${h - m} H ${w - m - s}" ${stroke} />
  <path d="M ${m + s} ${h - m} H ${m} V ${h - m - s}" ${stroke} />`;
}

function poster({ w, h, title, tag, tc = "TC 00:00:00:00" }) {
  const pad = Math.round(w * 0.07);
  const titleSize = Math.round(w * 0.085);
  const lines = title.toUpperCase().split("\n");
  const lineHeight = titleSize * 1.04;
  const titleTop = h / 2 - ((lines.length - 1) * lineHeight) / 2;
  const spans = lines
    .map(
      (line, i) =>
        `<text x="${pad}" y="${titleTop + i * lineHeight}" font-family="'Space Grotesk','Helvetica Neue',Arial,sans-serif" font-weight="600" font-size="${titleSize}" letter-spacing="${-titleSize * 0.03}" fill="${INK}">${line}</text>`,
    )
    .join("\n  ");
  const metaSize = Math.max(13, Math.round(w * 0.012));

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title.replace("\n", " ")} — placeholder frame">
  <rect width="${w}" height="${h}" fill="${BG}"/>
  <rect x="1" y="1" width="${w - 2}" height="${h - 2}" fill="none" stroke="${LINE}" stroke-width="2"/>
  ${cropMarks(w, h)}
  <rect x="${pad}" y="${titleTop - titleSize * 1.15}" width="${Math.round(w * 0.045)}" height="${Math.max(6, Math.round(h * 0.008))}" fill="${ACCENT}"/>
  ${spans}
  <text x="${pad}" y="${h - pad - metaSize * 1.4}" font-family="'IBM Plex Mono',monospace" font-size="${metaSize}" letter-spacing="${metaSize * 0.14}" fill="${INK2}">${tag} · ${tc}</text>
  <text x="${w - pad}" y="${h - pad - metaSize * 1.4}" text-anchor="end" font-family="'IBM Plex Mono',monospace" font-size="${metaSize}" letter-spacing="${metaSize * 0.14}" fill="${INK2}">SAMPLE FRAME — REPLACE</text>
</svg>
`;
}

const wide = (title, tag) => poster({ w: 1920, h: 1080, title, tag });
const tall = (title, tag) => poster({ w: 960, h: 1200, title, tag });

const files = {
  "public/images/showreel-poster.svg": wide("SHOWREEL\n2025", "SHOWREEL_2025 · 16:9 · 01:24"),
  "public/images/portrait.svg": tall("SHIFAT\nAHMED", "PORTRAIT"),
  "public/images/projects/northlight.svg": wide("NORTHLIGHT", "BRAND FILM"),
  "public/images/projects/northlight-still-1.svg": wide("NORTHLIGHT\nSTILL 01", "BRAND FILM"),
  "public/images/projects/northlight-still-2.svg": wide("NORTHLIGHT\nSTILL 02", "BRAND FILM"),
  "public/images/projects/long-game.svg": wide("THE LONG\nGAME", "DOCUMENTARY"),
  "public/images/projects/long-game-still-1.svg": wide("THE LONG GAME\nSTILL 01", "DOCUMENTARY"),
  "public/images/projects/pulse.svg": tall("PULSE", "SOCIAL SERIES"),
  "public/images/projects/kinetic.svg": wide("KINETIC\nTYPE STUDY", "MOTION STUDY"),
  "public/images/projects/kinetic-still-1.svg": wide("KINETIC TYPE\nSTILL 01", "MOTION STUDY"),
  "public/images/projects/fieldnotes.svg": wide("FIELDNOTES", "TRAVEL SERIES"),
  "public/images/projects/aurora.svg": wide("AURORA", "LAUNCH SPOT"),
};

for (const [file, svg] of Object.entries(files)) {
  const target = join(root, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, svg);
  console.log("wrote", file);
}
