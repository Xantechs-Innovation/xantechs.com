/**
 * Fetches latest Play Store metadata for each XANTECHS app and writes it
 * to src/data/apps.json. Runs before every production build (see "prebuild"
 * in package.json) so deploys always carry fresh listings.
 *
 * Manual run:  npm run sync-apps
 */

import gplay from "google-play-scraper";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const OUT_DIR = resolve(ROOT, "src/data");
const OUT_FILE = resolve(OUT_DIR, "apps.json");

const apps = [
  { key: "pos",       appId: "com.xantechs.pos_store" },
  { key: "xanscan",   appId: "com.xantechs.qr_ocr" },
  { key: "linkvault", appId: "com.xantechs.linkvault.app" },
  { key: "scorecast", appId: "com.xantechs.predictions" },
];

const loadExisting = () => {
  try {
    return JSON.parse(readFileSync(OUT_FILE, "utf-8"));
  } catch {
    return {};
  }
};

const fallback = ({ key, appId }) => ({
  key,
  appId,
  title: appId.split(".").pop().replace(/_/g, " "),
  summary: "",
  description: "",
  developer: "XANTECHS",
  icon: "",
  headerImage: "",
  screenshots: [],
  score: null,
  scoreText: null,
  ratings: null,
  reviews: null,
  installs: null,
  url: `https://play.google.com/store/apps/details?id=${appId}`,
  fetchedAt: null,
});

/**
 * True when two snapshots describe the same Play listing, ignoring the
 * timestamp. Used to decide whether a sync actually changed anything.
 */
const sameListing = (a, b) => {
  const canonical = (snapshot) => {
    const { fetchedAt, ...rest } = snapshot;
    return JSON.stringify(rest, Object.keys(rest).sort());
  };
  return canonical(a) === canonical(b);
};

const fetchOne = async ({ key, appId }) => {
  const data = await gplay.app({ appId, throttle: 5 });
  return {
    key,
    appId,
    title: data.title,
    summary: data.summary,
    description: data.description,
    developer: data.developer,
    icon: data.icon,
    headerImage: data.headerImage,
    screenshots: data.screenshots ?? [],
    score: data.score ?? null,
    scoreText: data.scoreText ?? null,
    ratings: data.ratings ?? null,
    reviews: data.reviews ?? null,
    installs: data.installs ?? null,
    url: data.url,
    fetchedAt: new Date().toISOString(),
  };
};

const main = async () => {
  console.log("→ Syncing Play Store metadata for XANTECHS apps\n");

  const existing = loadExisting();
  const result = { ...existing };

  for (const app of apps) {
    process.stdout.write(`  ${app.appId.padEnd(30)} `);
    try {
      const next = await fetchOne(app);
      const prev = result[app.key];

      // Keep the previous timestamp when the listing itself has not moved.
      // Without this, fetchedAt changes on every run and the scheduled sync
      // would commit noise (and trigger a rebuild) even when nothing changed.
      if (prev && sameListing(prev, next)) next.fetchedAt = prev.fetchedAt;

      result[app.key] = next;
      const title = next.title;
      const score = next.scoreText ?? "—";
      const installs = next.installs ?? "—";
      const changed = !prev || !sameListing(prev, next);
      console.log(`✓ ${title} · ${score}★ · ${installs}${changed ? " (changed)" : ""}`);
    } catch (err) {
      if (!result[app.key]) result[app.key] = fallback(app);
      console.log(`✗ ${err.message} (kept previous data)`);
    }
  }

  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, JSON.stringify(result, null, 2) + "\n", "utf-8");
  console.log(`\n→ Wrote ${OUT_FILE}`);
};

main().catch((err) => {
  console.error("\nFatal:", err);
  process.exitCode = 1;
});
