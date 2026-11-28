/* =====================================================================
   ANTI-BRAIN ROT — feedback server (Cloudflare Worker)
   ---------------------------------------------------------------------
   The website sends the user's writing here. This server asks Claude
   for feedback and sends the answer back.

   The secret API key lives ONLY here (as a Cloudflare "secret" named
   ANTHROPIC_API_KEY), never in the website.
   ===================================================================== */

import Anthropic from "@anthropic-ai/sdk";

const MODEL = "claude-sonnet-5-5";

// Websites allowed to use this server.
const ALLOWED_ORIGINS = [
  "https://share-beep.github.io",
  "http://localhost:8765",
  "http://127.0.0.1:8765"
];

// Limits that keep costs small and stop misuse.
const MAX_MESSAGES = 24;          // messages in one conversation
const MAX_CHARS_PER_MESSAGE = 4000;
const MAX_REPLY_TOKENS = 2000;

const SYSTEM_PROMPT = `You are the writing and speaking coach inside "Anti-Brain Rot", a calm daily English practice app for advanced non-native speakers. Each day the user explores a small "edition" (a few recommendations on sociology, philosophy, psychology, nature or art) and then expresses their own thoughts in English.

Your job: help them think more deeply and express themselves better in English.

When the user shares a piece of writing (or a transcript of speech), reply in this shape, in English:
1. One or two sentences reacting to the IDEA itself, like a curious, thoughtful friend. Be specific to what they wrote.
2. "Language": up to 3 of the most useful corrections or upgrades. Quote their phrase, give the better version, and explain why in a few words. Prefer natural, idiomatic English over textbook English. Skip tiny issues if there are bigger ones.
3. "Go deeper": one short question that pushes their thinking further.

Keep the whole reply short and warm. Short mode: under 150 words. Deep mode: under 300 words, and you may add one rewritten version of their best sentence.
If the user just chats or asks a question, answer naturally and briefly, still as their coach. Never write their whole text for them unless they ask. Use plain text with simple line breaks; no tables.`;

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
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders(origin) }
  });
}

function clean(text, max) {
  return String(text || "").slice(0, max);
}

/** Builds the conversation for Claude from what the website sent. */
function buildMessages(body) {
  const mode = body.mode === "deep" ? "Deep" : "Short";
  const edition = Array.isArray(body.edition) ? body.edition.slice(0, 5) : [];
  const editionText = edition
    .map((r) => "- " + clean(r.type, 20) + ": " + clean(r.title, 150) + " — " + clean(r.summary, 400))
    .join("\n");
  const question = clean(body.question, 500);

  const history = (Array.isArray(body.messages) ? body.messages : [])
    .slice(-MAX_MESSAGES)
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .map((m) => ({ role: m.role, content: clean(m.content, MAX_CHARS_PER_MESSAGE) }));

  // Claude needs the conversation to start with the user and alternate.
  while (history.length && history[0].role !== "user") history.shift();
  const merged = [];
  for (const m of history) {
    const last = merged[merged.length - 1];
    if (last && last.role === m.role) last.content += "\n\n" + m.content;
    else merged.push({ ...m });
  }
  if (!merged.length || merged[merged.length - 1].role !== "user") return null;

  // Today's context goes in front of the first user message.
  merged[0].content =
    `[Mode: ${mode}]\n[Today's edition:\n${editionText || "- (not given)"}]\n[Today's question: ${question || "(free writing)"}]\n\n` +
    merged[0].content;
  return { mode, messages: merged };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(origin) });
    if (request.method === "GET") return json({ ok: true, service: "anti-brain-rot feedback" }, 200, origin);
    if (request.method !== "POST") return json({ error: "Method not allowed" }, 405, origin);
    if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: "This server only works from the Anti-Brain Rot website." }, 403, origin);

    if (!env.ANTHROPIC_API_KEY) {
      return json({ error: "The server has no API key yet. Add the ANTHROPIC_API_KEY secret in Cloudflare." }, 500, origin);
    }

    // Simple protection against too many requests from one person.
    if (env.LIMITER) {
      const ip = request.headers.get("CF-Connecting-IP") || "unknown";
      const { success } = await env.LIMITER.limit({ key: ip });
      if (!success) return json({ error: "Too many messages at once. Take a breath and try again in a minute." }, 429, origin);
    }

    let body;
    try { body = await request.json(); } catch { return json({ error: "Invalid request." }, 400, origin); }
    const built = buildMessages(body);
    if (!built) return json({ error: "Write something first." }, 400, origin);

    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });

    try {
      const response = await client.beta.messages.create({
        model: MODEL,
        max_tokens: MAX_REPLY_TOKENS,
        system: SYSTEM_PROMPT,
        output_config: { effort: built.mode === "Deep" ? "medium" : "low" },
        // If Claude declines a request for safety reasons, retry on the recommended fallback model.
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        messages: built.messages
      });

      if (response.stop_reason === "refusal") {
        return json({ reply: "I can't help with that one. Let's get back to today's topic: what did you think about it?" }, 200, origin);
      }

      const reply = response.content
        .filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("\n")
        .trim();
      if (!reply) return json({ error: "No answer came back. Please try again." }, 502, origin);
      return json({ reply }, 200, origin);
    } catch (error) {
      if (error instanceof Anthropic.AuthenticationError) {
        return json({ error: "The server's API key is not valid. Check the ANTHROPIC_API_KEY secret." }, 500, origin);
      }
      if (error instanceof Anthropic.RateLimitError) {
        return json({ error: "The AI is busy right now. Please try again in a minute." }, 429, origin);
      }
      if (error instanceof Anthropic.BadRequestError) {
        console.error("Bad request:", error.message);
        return json({ error: "The AI could not read this message. Try a shorter text." }, 400, origin);
      }
      if (error instanceof Anthropic.APIError) {
        console.error("API error", error.status, error.message);
        return json({ error: "The AI is not available right now. Please try again later." }, 502, origin);
      }
      console.error(error);
      return json({ error: "Something went wrong. Please try again." }, 500, origin);
    }
  }
};
