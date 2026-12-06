/**
 * Central source of truth for XANTECHS product data.
 *
 * Combines auto-fetched Play Store metadata (src/data/apps.json — refreshed by
 * `npm run sync-apps` and on every production build) with editorial overrides
 * for fields Play Store does not provide (taglines, highlights, page paths,
 * gradients, case-study numbering).
 *
 * To refresh Play Store data:  npm run sync-apps
 */

import appsJson from "@/data/apps.json";

export type PlayStoreData = {
  key: string;
  appId: string;
  title: string;
  summary: string;
  description: string;
  developer: string;
  icon: string;
  headerImage: string;
  screenshots: string[];
  score: number | null;
  scoreText: string | null;
  ratings: number | null;
  reviews: number | null;
  installs: string | null;
  url: string;
  fetchedAt: string | null;
};

type Editorial = {
  number: string;
  shortName: string;
  tagline: string;
  role: string;
  year: string;
  page: string;
  highlights: string[];
  gradient: string;
};

const editorial: Record<string, Editorial> = {
  pos: {
    number: "01",
    shortName: "XANTECHS POS",
    tagline: "Offline POS & Inventory",
    role: "Retail point-of-sale",
    year: "2024",
    page: "/pos",
    highlights: [
      "Fully offline SQLite engine",
      "Biometric auth & role permissions",
      "Voice commands for hands-free use",
      "Google Drive backup (opt-in)",
    ],
    gradient: "from-blue-500/20 via-primary/15 to-transparent",
  },
  xanscan: {
    number: "02",
    shortName: "XanScan",
    tagline: "QR, OCR & PDF Toolkit",
    role: "QR · OCR · PDF toolkit",
    year: "2024",
    page: "/qr-ocr",
    highlights: [
      "On-device OCR (no upload required)",
      "Branded QR generator with logos",
      "PDF ↔ image conversion",
      "History never leaves the device",
    ],
    gradient: "from-emerald-500/20 via-primary/15 to-transparent",
  },
  linkvault: {
    number: "03",
    shortName: "LinkVault",
    tagline: "Offline Link Manager",
    role: "Offline link organizer",
    year: "2025",
    page: "/linkvault",
    highlights: [
      "Bulk URL extraction from docs",
      "Scan QR codes into the vault",
      "Tags, search, folders",
      "Zero-cloud architecture",
    ],
    gradient: "from-violet-500/20 via-primary/15 to-transparent",
  },
  scorecast: {
    number: "04",
    shortName: "AI Scorecast",
    tagline: "AI Football Predictions & Live Scores",
    role: "Football analytics & predictions",
    year: "2026",
    page: "/ai-scorecast",
    highlights: [
      "AI 1X2 and goals-market probabilities",
      "Live scores, xG and match momentum",
      "H2H and last-five form analytics",
      "Virtual 1-unit ROI tracker",
    ],
    gradient: "from-orange-500/20 via-primary/15 to-transparent",
  },
};

export type App = PlayStoreData & Editorial;

const merge = (key: string): App => ({
  ...(appsJson as Record<string, PlayStoreData>)[key],
  ...editorial[key],
});

export const pos = merge("pos");
export const xanscan = merge("xanscan");
export const linkvault = merge("linkvault");
export const scorecast = merge("scorecast");
export const allApps: App[] = [pos, xanscan, linkvault, scorecast];

export const byPage: Record<string, App> = {
  "/pos": pos,
  "/qr-ocr": xanscan,
  "/linkvault": linkvault,
  "/ai-scorecast": scorecast,
};

/**
 * Play Store reports installs as bands ("1,000+", "100+"), not exact numbers.
 * Parse the floor of a band so we can total them honestly.
 */
const installFloor = (installs: string | null): number => {
  if (!installs) return 0;
  const digits = installs.replace(/[^\d]/g, "");
  return digits ? Number(digits) : 0;
};

/**
 * Minimum installs across every live listing, rounded down to the nearest 100.
 * Derived at build time from apps.json, so it moves with the Play Store bands
 * instead of drifting like a hand-typed number.
 */
export const totalInstalls: number = (() => {
  const sum = allApps.reduce((acc, app) => acc + installFloor(app.installs), 0);
  return Math.floor(sum / 100) * 100;
})();

export const hasRating = (app: App): boolean =>
  typeof app.score === "number" && app.score > 0 && (app.ratings ?? 0) > 0;

/**
 * Resize a Google Play CDN image URL to a target width/height in pixels.
 * Play CDN supports `=wWWW-hHHH-rw` suffixes for on-the-fly resizing.
 * Pass only `w` to keep aspect ratio.
 */
export const sizedImg = (url: string, w: number, h?: number): string => {
  if (!url) return url;
  const base = url.split("=")[0];
  return h ? `${base}=w${w}-h${h}-rw` : `${base}=w${w}-rw`;
};

/**
 * Decode HTML entities (&amp; → &, &#39; → ', &quot; → ", &lt; → <, &gt; → >, etc.)
 * Play Store fields come back HTML-escaped. We render as plain text so we need
 * to undo the escaping.
 */
export const decodeHtml = (s: string | null | undefined): string => {
  if (!s) return "";
  return s
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
};
