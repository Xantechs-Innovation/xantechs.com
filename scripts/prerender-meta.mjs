/**
 * Bakes per-route <head> metadata into static HTML after `vite build`.
 *
 * Without this step every URL is served the same single-page shell whose
 * title, description, canonical and Open Graph tags all belong to the
 * homepage. Search engines and link-preview bots then see nine copies of the
 * homepage until JavaScript runs. Here we read the route definitions straight
 * from src/lib/seo.ts and write one HTML file per indexable route:
 *
 * Cloudflare Workers static assets (wrangler.jsonc) uses the default
 * `html_handling: "auto-trailing-slash"`, which maps `/pos` to `dist/pos.html`
 * and `/saas-development` to `dist/saas-development.html` with a 200 and no
 * redirect, so flat files are written: dist/index.html, dist/pos.html,
 * dist/saas-development.html, ...
 *
 * Every file is still the same React app; only the head tags differ. The app
 * boots and applies the same values again at runtime via useSEO, so the two
 * can never disagree on what is rendered in the browser.
 *
 * Runs automatically after `vite build` (see "postbuild" in package.json).
 * Manual run:  npm run build
 */

import { build } from "esbuild";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const DIST = resolve(ROOT, "dist");
const TEMPLATE = resolve(DIST, "index.html");

/**
 * Loads src/lib/seo.ts without a TypeScript runtime: esbuild bundles it to a
 * temporary ESM file with React stubbed out (only useEffect is imported, and
 * we never call it), then we import that file and read the exported objects.
 */
const loadSeoModule = async () => {
  const result = await build({
    entryPoints: [resolve(ROOT, "src/lib/seo.ts")],
    bundle: true,
    write: false,
    format: "esm",
    platform: "node",
    logLevel: "silent",
    plugins: [
      {
        name: "stub-react",
        setup(b) {
          b.onResolve({ filter: /^react$/ }, () => ({ path: "react", namespace: "stub" }));
          b.onLoad({ filter: /.*/, namespace: "stub" }, () => ({
            contents: "export const useEffect = () => {};",
            loader: "js",
          }));
        },
      },
    ],
  });

  const tempFile = join(tmpdir(), `xantechs-seo-${process.pid}.mjs`);
  writeFileSync(tempFile, result.outputFiles[0].text, "utf-8");
  try {
    return await import(pathToFileURL(tempFile).href);
  } finally {
    rmSync(tempFile, { force: true });
  }
};

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const upsertMeta = (html, key, content, useProperty = false) => {
  const attr = useProperty ? "property" : "name";
  const re = new RegExp(`<meta\\s+${attr}="${escapeRegExp(key)}"[^>]*>`, "i");
  const tag = `<meta ${attr}="${escapeHtml(key)}" content="${escapeHtml(content)}" />`;
  if (re.test(html)) return html.replace(re, tag);
  return insertBeforeHeadEnd(html, `    ${tag}`);
};

const removeMeta = (html, key, useProperty = false) => {
  const attr = useProperty ? "property" : "name";
  const re = new RegExp(`[ \\t]*<meta\\s+${attr}="${escapeRegExp(key)}"[^>]*>\\r?\\n?`, "i");
  return html.replace(re, "");
};

const insertBeforeHeadEnd = (html, snippet) => {
  if (!/<\/head>/i.test(html)) throw new Error('dist/index.html has no closing </head> tag');
  return html.replace(/[ \t]*<\/head>/i, `${snippet}\n  </head>`);
};

const upsertCanonical = (html, href) => {
  const re = /<link\s+rel="canonical"[^>]*>/i;
  const tag = `<link rel="canonical" href="${escapeHtml(href)}" />`;
  if (href == null) return html.replace(/[ \t]*<link\s+rel="canonical"[^>]*>\r?\n?/i, "");
  if (re.test(html)) return html.replace(re, tag);
  return insertBeforeHeadEnd(html, `    ${tag}`);
};

const renderHead = (template, page, constants) => {
  const { SITE_URL, SITE_NAME, SITE_OG_IMAGE } = constants;
  const url = page.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${page.path}`;

  let html = template;

  if (!/<title>[^<]*<\/title>/i.test(html)) throw new Error("dist/index.html has no <title> tag");
  html = html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(page.title)}</title>`);

  html = upsertMeta(html, "description", page.description);
  html = upsertMeta(html, "robots", page.noindex ? "noindex, follow" : "index, follow");
  if (page.keywords?.length) {
    html = upsertMeta(html, "keywords", page.keywords.join(", "));
  } else {
    html = removeMeta(html, "keywords");
  }

  html = upsertMeta(html, "og:title", page.title, true);
  html = upsertMeta(html, "og:description", page.description, true);
  html = upsertMeta(html, "og:url", url, true);
  html = upsertMeta(html, "og:type", "website", true);
  html = upsertMeta(html, "og:site_name", SITE_NAME, true);
  html = upsertMeta(html, "og:image", SITE_OG_IMAGE, true);
  html = upsertMeta(html, "og:image:width", "1200", true);
  html = upsertMeta(html, "og:image:height", "630", true);
  html = upsertMeta(html, "og:image:alt", "XANTECHS INNOVATION logo", true);
  html = upsertMeta(html, "og:locale", "en_US", true);

  html = upsertMeta(html, "twitter:card", "summary_large_image");
  html = upsertMeta(html, "twitter:title", page.title);
  html = upsertMeta(html, "twitter:description", page.description);
  html = upsertMeta(html, "twitter:image", SITE_OG_IMAGE);
  html = upsertMeta(html, "twitter:image:alt", "XANTECHS INNOVATION logo");

  html = upsertCanonical(html, page.noindex ? null : url);

  // Replace any JSON-LD from an earlier pass so the script is idempotent.
  html = html.replace(
    /[ \t]*<script\s+type="application\/ld\+json"\s+id="page-jsonld"[^>]*>[\s\S]*?<\/script>\r?\n?/i,
    "",
  );
  if (page.jsonLd) {
    const json = JSON.stringify(page.jsonLd).replace(/</g, "\\u003c");
    html = insertBeforeHeadEnd(
      html,
      `    <script type="application/ld+json" id="page-jsonld">${json}</script>`,
    );
  }

  return html;
};

const main = async () => {
  console.log("→ Basing per-route HTML metadata on src/lib/seo.ts\n");

  let template;
  try {
    template = readFileSync(TEMPLATE, "utf-8");
  } catch {
    throw new Error("dist/index.html not found — run `npm run build` (or vite build) first");
  }

  const seo = await loadSeoModule();
  const constants = {
    SITE_URL: seo.SITE_URL,
    SITE_NAME: seo.SITE_NAME,
    SITE_OG_IMAGE: seo.SITE_OG_IMAGE,
  };

  // Every exported PageSEO object with a route path, minus noindex pages
  // (a noindex page should never get a pre-rendered file of its own).
  const pages = Object.entries(seo)
    .filter(
      ([, value]) =>
        value &&
        typeof value === "object" &&
        typeof value.path === "string" &&
        typeof value.title === "string" &&
        typeof value.description === "string",
    )
    .map(([name, page]) => ({ name, ...page }))
    .filter((page) => !page.noindex)
    .sort((a, b) => (a.path === "/" ? -1 : b.path === "/" ? 1 : a.path.localeCompare(b.path)));

  const seen = new Set();
  for (const page of pages) {
    if (seen.has(page.path)) throw new Error(`Duplicate SEO path: ${page.path}`);
    seen.add(page.path);
  }

  const written = [];
  for (const page of pages) {
    const html = renderHead(template, page, constants);
    const slug = page.path.replace(/^\/+|\/+$/g, "");
    if (slug.includes("/")) {
      throw new Error(`Nested route ${page.path} is not supported by flat HTML output`);
    }
    const outFile = slug ? resolve(DIST, `${slug}.html`) : resolve(DIST, "index.html");

    if (!outFile.startsWith(DIST)) throw new Error(`Refusing to write outside dist: ${outFile}`);
    mkdirSync(dirname(outFile), { recursive: true });
    writeFileSync(outFile, html, "utf-8");
    written.push(`${page.path.padEnd(42)} → ${relative(ROOT, outFile)}`);
  }

  if (!seen.has("/")) throw new Error("Homepage SEO (path: \"/\") was not found in src/lib/seo.ts");

  for (const line of written) console.log(`  ${line}`);
  console.log(`\n✓ Wrote ${written.length} pre-rendered HTML files`);
};

main().catch((err) => {
  console.error("\nFatal:", err);
  process.exitCode = 1;
});
