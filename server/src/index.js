/* =====================================================================
   ANTI-BRAIN ROT — optional AI coach server (Cloudflare Worker)
   ---------------------------------------------------------------------
   Only needed if the coach should work for other people without their
   own key. The coach's instructions live in shared/coach-core.mjs.
   The secret API key lives ONLY here (Cloudflare secret ANTHROPIC_API_KEY).
   ===================================================================== */

import Anthropic from "@anthropic-ai/sdk";
import { runCoach, CoachError } from "../../shared/coach-core.mjs";

// Websites allowed to use this server.
const ALLOWED_ORIGINS = [
  "https://share-beep.github.io",
  "http://localhost:8765",
  "http://127.0.0.1:8765"
];

function corsHeaders(origin) {
  const allowed = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    "Access-Control-Allow-Origin": allowed,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}
function json(body, status, origin) {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...corsHeaders(origin) } });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(origin) });
    if (request.method === "GET") return json({ ok: true, service: "anti-brain-rot coach" }, 200, origin);
    if (request.method !== "POST") return json({ error: "Method not allowed" }, 405, origin);
    if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: "This server only works from the Anti-Brain Rot website." }, 403, origin);
    if (!env.ANTHROPIC_API_KEY) return json({ error: "The server has no API key yet. Add the ANTHROPIC_API_KEY secret in Cloudflare." }, 500, origin);

    // Simple protection against too many requests from one person.
    if (env.LIMITER) {
      const ip = request.headers.get("CF-Connecting-IP") || "unknown";
      const { success } = await env.LIMITER.limit({ key: ip });
      if (!success) return json({ error: "Too many requests at once. Take a breath and try again in a minute." }, 429, origin);
    }

    let body;
    try { body = await request.json(); } catch { return json({ error: "Invalid request." }, 400, origin); }
    try {
      const result = await runCoach(Anthropic, new Anthropic({ apiKey: env.ANTHROPIC_API_KEY }), body);
      return json({ result }, 200, origin);
    } catch (e) {
      if (e instanceof CoachError) return json({ error: e.message }, e.status, origin);
      console.error(e);
      return json({ error: "Something went wrong. Please try again." }, 500, origin);
    }
  }
};
