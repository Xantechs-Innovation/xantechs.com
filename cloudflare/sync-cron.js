/**
 * Daily Play Store sync — Cloudflare Cron Worker.
 *
 * Workers Builds only rebuilds when a commit is pushed (or a Deploy Hook is
 * called). This Worker supplies the missing clock: once a day it POSTs to the
 * Deploy Hook, which starts a normal build. That build runs `prebuild`, so
 * `scripts/sync-apps.mjs` refetches every Play listing and the new install
 * bands get compiled into the site.
 *
 * Deploy (dashboard, no CLI needed):
 *   1. Workers & Pages -> Create application -> Start with Hello World!
 *   2. Name it `xantechs-sync-cron`, Deploy
 *   3. Edit code, paste this file, Deploy
 *   4. Settings -> Variables and Secrets -> add secret DEPLOY_HOOK_URL
 *   5. Settings -> Triggers -> Cron Triggers -> add `0 6 * * *` (06:00 UTC)
 *
 * Visiting the Worker's URL only reports status; it never triggers a build, so
 * the URL can be opened safely and nobody can burn build minutes by hitting it.
 */

const CRON = "0 6 * * *";

const run = async (env) => {
  const hook = env.DEPLOY_HOOK_URL;
  if (!hook) return { ok: false, error: "DEPLOY_HOOK_URL is not set" };

  const res = await fetch(hook, { method: "POST" });
  const body = await res.text();

  if (!res.ok) return { ok: false, error: `deploy hook returned ${res.status}`, body };

  let parsed;
  try {
    parsed = JSON.parse(body);
  } catch {
    parsed = null;
  }

  const result = parsed?.result ?? {};
  return {
    ok: true,
    // already_exists:true means a build was still queued/initializing — Workers
    // Builds deduplicates instead of queueing a second one.
    status: result.already_exists ? "build already running" : "build started",
    build: result.build_uuid ?? null,
    branch: result.branch ?? null,
  };
};

export default {
  async scheduled(_event, env) {
    const out = await run(env);
    if (out.ok) {
      console.log(`${out.status}: ${out.build ?? "unknown"}`);
    } else {
      console.error(`Sync failed: ${out.error}${out.body ? ` — ${out.body}` : ""}`);
    }
  },

  async fetch(_request, env) {
    const configured = Boolean(env?.DEPLOY_HOOK_URL);
    return new Response(
      [
        "XANTECHS daily Play Store sync",
        "",
        `Schedule: ${CRON} (06:00 UTC)`,
        `Deploy hook: ${configured ? "configured" : "MISSING — set DEPLOY_HOOK_URL"}`,
        "",
        "This Worker has no public action. It POSTs to the Workers Builds",
        "Deploy Hook on schedule; the build refetches Google Play data.",
      ].join("\n"),
      { headers: { "content-type": "text/plain; charset=utf-8" } }
    );
  },
};
