const TARGET_URL = "https://api.finicore.dpdns.org/swagger/index.html";
export default {
  async scheduled(event, env, ctx) {
    ctx.waitUntil(pingApi());
  },
  // Optional:test manually by visiting the worker URL
  async fetch() {
    const result = await pingApi();
    return new Response(JSON.stringify(result), {
      headers: { "content-type": "application/json" },
    });
  },
};
async function pingApi() {
  const start = Date.now();
  try {
    const res = await fetch(TARGET_URL, {
      method: "GET",
      headers: { "User-Agent": "finicore-keepalive/1.0" },
    });
    const info = {
      ok: res.ok,
      status: res.status,
      durationMs: Date.now() - start,
      timestamp: new Date().toISOString(),
    };
    console.log("Keepalive ping:", JSON.stringify(info));
    return info;
  } catch (err) {
    const info = {
      ok: false,
      error: err.message,
      durationMs: Date.now() - start,
      timestamp: new Date().toISOString(),
    };
    console.error("Keepalive failed:", JSON.stringify(info));
    return info;
  }
}
