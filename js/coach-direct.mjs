/* =====================================================================
   COACH — DIRECT MODE (personal use)
   The app talks to Claude straight from your browser, with your own
   API key. The key is kept only on this device (browser storage) and is
   never written into the website's files.

   js/vendor/anthropic-sdk.mjs is the official Anthropic JavaScript SDK
   (@anthropic-ai/sdk 1.8.0), packed into one file with esbuild:
     cd server && npx esbuild node_modules/@anthropic-ai/sdk/index.mjs \
       --bundle --format=esm --platform=browser --minify \
       --outfile=../js/vendor/anthropic-sdk.mjs
   ===================================================================== */

import Anthropic from "./vendor/anthropic-sdk.mjs";
import { runCoach, CoachError } from "../shared/coach-core.mjs";

function client(key) {
  // Allowed here because the key is the user's own and stays on their device.
  return new Anthropic({ apiKey: key, dangerouslyAllowBrowser: true, maxRetries: 1 });
}

/** Sends one coach task. Resolves with the result object. */
export async function ask(key, payload) {
  try {
    return await runCoach(Anthropic, client(key), payload);
  } catch (e) {
    throw new Error(e instanceof CoachError ? e.message : "Something went wrong. Please try again.");
  }
}

/** Checks that a key works, without spending anything (lists the models). */
export async function verify(key) {
  try {
    await client(key).models.list({ limit: 1 });
    return { ok: true };
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) return { ok: false, message: "This key is not valid. Copy it again from the Anthropic Console." };
    if (e instanceof Anthropic.PermissionDeniedError) return { ok: false, message: "This key is not allowed to use the API. Check your Anthropic account." };
    if (e instanceof Anthropic.APIConnectionError) return { ok: false, message: "No connection to Claude. Check your internet and try again." };
    return { ok: false, message: "The key could not be checked right now. Please try again." };
  }
}
