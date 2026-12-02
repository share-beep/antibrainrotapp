/* =====================================================================
   ANTI-BRAIN ROT — AI coach server (Cloudflare Worker)
   ---------------------------------------------------------------------
   Two tasks:
   - "speech":  analyses what the user said about today's book page
                (vocabulary, 1–2 corrections, 2 new words, 1 expression)
   - "writing": analyses what the user wrote (typed or a photo of paper)

   The secret API key lives ONLY here (a Cloudflare secret named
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

const MAX_TEXT = 6000;                       // characters of speech or writing
const MAX_IMAGE_BASE64 = 6 * 1024 * 1024;    // about 4.5 MB photo
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

const COACH_VOICE = `You are the warm, precise English coach inside "Anti-Brain Rot", a calm daily practice app for advanced non-native English speakers. Each day the user reads one page of a book they chose, speaks about it for two minutes, then writes about it for five minutes. Your goal: help them think more deeply and express themselves more richly and naturally in English. Be kind and specific, never patronising. Always write in English.`;

const SPEECH_INSTRUCTIONS = `${COACH_VOICE}

You receive an automatic transcript of what the user SAID out loud. It has no reliable punctuation and may contain words the speech recogniser misheard: ignore punctuation and capitalisation, and do not correct likely mishearings.

Return:
- reaction: 1–2 sentences responding to their IDEAS about the page, like a curious friend. Specific to what they said.
- vocabulary_note: 1–2 sentences on their vocabulary range (e.g. repeated words, vague words, strong choices). Honest and encouraging.
- corrections: 0 to 2 items, only real and useful errors in grammar or word choice. "said" quotes their words, "better" gives the natural version, "why" explains in a few words. An empty list is fine if there is nothing important.
- words: exactly 2 words that would have made THEIR description of this page richer and more precise. Advanced but natural, not obscure. Give a plain meaning and an example sentence connected to what they talked about.
- phrase: exactly 1 idiom, phrasal expression or collocation that fits the topic. "kind" is "idiom", "phrasal verb", "collocation" or "expression".`;

const WRITING_INSTRUCTIONS = `${COACH_VOICE}

You receive what the user WROTE about today's page, either as text or as a photo of handwriting. They were asked to use some target words and an expression.

Return:
- transcription: if there is a photo, copy the handwritten text exactly as written (keep their mistakes). If the text was typed, return an empty string. If the photo has no readable writing, say so here.
- reaction: 1–2 warm sentences about their IDEAS.
- targets_used: one item per target. "used" is true if they used it (any natural form). "comment" says in a few words whether it was used naturally, or how it could fit.
- corrections: 0 to 3 gentle corrections of real errors. "wrote" quotes them, "better" gives the natural version, "why" explains briefly.
- suggestions: 1 or 2 constructive suggestions to make the writing clearer, richer or better organised.
- pattern: 1 useful sentence pattern that would enrich their writing (e.g. "Not only…, but also…"), with meaning and an example based on their topic.
- idioms: 1 or 2 idioms that fit naturally and correctly in what they wrote, with meaning and an example.`;

const SPEECH_SCHEMA = {
  type: "object",
  properties: {
    reaction: { type: "string" },
    vocabulary_note: { type: "string" },
    corrections: {
      type: "array",
      items: {
        type: "object",
        properties: { said: { type: "string" }, better: { type: "string" }, why: { type: "string" } },
        required: ["said", "better", "why"], additionalProperties: false
      }
    },
    words: {
      type: "array",
      items: {
        type: "object",
        properties: { word: { type: "string" }, meaning: { type: "string" }, example: { type: "string" } },
        required: ["word", "meaning", "example"], additionalProperties: false
      }
    },
    phrase: {
      type: "object",
      properties: {
        text: { type: "string" },
        kind: { type: "string", enum: ["idiom", "phrasal verb", "collocation", "expression"] },
        meaning: { type: "string" },
        example: { type: "string" }
      },
      required: ["text", "kind", "meaning", "example"], additionalProperties: false
    }
  },
  required: ["reaction", "vocabulary_note", "corrections", "words", "phrase"],
  additionalProperties: false
};

const WRITING_SCHEMA = {
  type: "object",
  properties: {
    transcription: { type: "string" },
    reaction: { type: "string" },
    targets_used: {
      type: "array",
      items: {
        type: "object",
        properties: { term: { type: "string" }, used: { type: "boolean" }, comment: { type: "string" } },
        required: ["term", "used", "comment"], additionalProperties: false
      }
    },
    corrections: {
      type: "array",
      items: {
        type: "object",
        properties: { wrote: { type: "string" }, better: { type: "string" }, why: { type: "string" } },
        required: ["wrote", "better", "why"], additionalProperties: false
      }
    },
    suggestions: { type: "array", items: { type: "string" } },
    pattern: {
      type: "object",
      properties: { pattern: { type: "string" }, meaning: { type: "string" }, example: { type: "string" } },
      required: ["pattern", "meaning", "example"], additionalProperties: false
    },
    idioms: {
      type: "array",
      items: {
        type: "object",
        properties: { idiom: { type: "string" }, meaning: { type: "string" }, example: { type: "string" } },
        required: ["idiom", "meaning", "example"], additionalProperties: false
      }
    }
  },
  required: ["transcription", "reaction", "targets_used", "corrections", "suggestions", "pattern", "idioms"],
  additionalProperties: false
};

/* ---------------- helpers ---------------- */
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
function clean(v, max) { return String(v == null ? "" : v).slice(0, max); }

function bookLine(body) {
  const b = body.book || {};
  const title = clean(b.title, 200) || "(unknown book)";
  const author = clean(b.author, 120);
  return `Book: "${title}"${author ? " by " + author : ""}`;
}

/** Turns the website's request into a Claude request. Returns null if invalid. */
function buildRequest(body) {
  if (body.task === "speech") {
    const transcript = clean(body.transcript, MAX_TEXT).trim();
    if (!transcript) return null;
    const p = body.pages || {};
    const pages = p.from ? `Pages read today: ${Number(p.from) || "?"}–${Number(p.to) || Number(p.from) || "?"}` : "";
    const content = `${bookLine(body)}\n${pages}\nQuestion they answered: ${clean(body.prompt, 600)}\nSpoken for about ${Math.round(Number(body.seconds) || 0)} seconds.\n\nTranscript of what they said:\n"""${transcript}"""`;
    return { system: SPEECH_INSTRUCTIONS, schema: SPEECH_SCHEMA, effort: "low", content };
  }

  if (body.task === "writing") {
    const text = clean(body.text, MAX_TEXT).trim();
    const targets = (Array.isArray(body.targets) ? body.targets : []).slice(0, 5).map((t) => clean(t, 120)).filter(Boolean);
    const img = body.image && typeof body.image === "object" ? body.image : null;
    if (!text && !img) return null;
    const intro = `${bookLine(body)}\nTarget words and expression: ${targets.length ? targets.map((t) => `"${t}"`).join(", ") : "(none today)"}`;
    const content = [];
    if (img) {
      if (!IMAGE_TYPES.includes(img.media_type) || typeof img.data !== "string" || img.data.length > MAX_IMAGE_BASE64) return null;
      content.push({ type: "image", source: { type: "base64", media_type: img.media_type, data: img.data } });
      content.push({ type: "text", text: `${intro}\n\nThe photo shows what they wrote by hand.` });
    } else {
      content.push({ type: "text", text: `${intro}\n\nWhat they wrote:\n"""${text}"""` });
    }
    return { system: WRITING_INSTRUCTIONS, schema: WRITING_SCHEMA, effort: img ? "medium" : "low", content };
  }
  return null;
}

/* ---------------- server ---------------- */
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
    const req = buildRequest(body || {});
    if (!req) return json({ error: "Nothing to analyse. Speak or write something first." }, 400, origin);

    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });

    try {
      const response = await client.beta.messages.create({
        model: MODEL,
        max_tokens: 4000,
        system: req.system,
        output_config: { effort: req.effort, format: { type: "json_schema", schema: req.schema } },
        // If Claude declines a request for safety reasons, retry on the recommended fallback model.
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        messages: [{ role: "user", content: req.content }]
      });

      if (response.stop_reason === "refusal") {
        return json({ error: "The coach can't comment on this one. Try talking or writing about the book's ideas." }, 422, origin);
      }
      if (response.stop_reason === "max_tokens") {
        return json({ error: "The answer was too long. Please try again with a shorter text." }, 502, origin);
      }
      const text = response.content.filter((b) => b.type === "text").map((b) => b.text).join("");
      let result;
      try { result = JSON.parse(text); } catch { return json({ error: "The coach's answer could not be read. Please try again." }, 502, origin); }
      return json({ result }, 200, origin);
    } catch (error) {
      if (error instanceof Anthropic.AuthenticationError) {
        return json({ error: "The server's API key is not valid. Check the ANTHROPIC_API_KEY secret." }, 500, origin);
      }
      if (error instanceof Anthropic.RateLimitError) {
        return json({ error: "The coach is busy right now. Please try again in a minute." }, 429, origin);
      }
      if (error instanceof Anthropic.BadRequestError) {
        console.error("Bad request:", error.message);
        return json({ error: "The coach could not read this. Try a shorter text or a clearer photo." }, 400, origin);
      }
      if (error instanceof Anthropic.APIError) {
        console.error("API error", error.status, error.message);
        return json({ error: "The coach is not available right now. Please try again later." }, 502, origin);
      }
      console.error(error);
      return json({ error: "Something went wrong. Please try again." }, 500, origin);
    }
  }
};
