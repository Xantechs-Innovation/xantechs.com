export default async () => {
  const buildHook = process.env.NETLIFY_BUILD_HOOK;

  if (!buildHook) {
    console.error("NETLIFY_BUILD_HOOK is not configured.");
    return Response.json(
      { ok: false, error: "Daily sync is not configured." },
      { status: 500 },
    );
  }

  try {
    const response = await fetch(buildHook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ trigger_title: "Daily Play Store metadata sync" }),
    });

    if (!response.ok) {
      console.error(`Netlify build hook returned HTTP ${response.status}.`);
      return Response.json(
        { ok: false, error: "Could not queue the daily build." },
        { status: 502 },
      );
    }

    console.log("Daily Play Store sync build queued.");
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Could not trigger the daily Play Store sync build.", error);
    return Response.json(
      { ok: false, error: "Could not queue the daily build." },
      { status: 502 },
    );
  }
};

export const config = {
  schedule: "0 6 * * *",
};
