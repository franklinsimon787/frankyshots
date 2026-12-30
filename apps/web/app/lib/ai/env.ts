import { env } from "cloudflare:workers";

// Site AI (Phase 1) ke server-side bindings.
// GEMINI_API_KEY sirf Cloudflare Secret mein rehti hai — code mein kabhi nahi,
// browser tak kabhi nahi jaati.
export type AiEnv = {
  frankyshots_db: D1Database;
  AI?: {
    run: (
      model: string,
      input: {
        messages: { role: string; content: string }[];
        chat_template_kwargs?: { enable_thinking: boolean };
      }
    ) => Promise<{
      response?: string;
      choices?: { message?: { content?: string } }[];
    }>;
  };
  GEMINI_API_KEY?: string;
  GEMINI_MODEL?: string;
  AI_ENABLED?: string;
  AI_DAILY_CAP?: string;
};

export function aiEnv(): AiEnv {
  return env as unknown as AiEnv;
}

export function aiEnabled(): boolean {
  // Kill switch: Cloudflare mein AI_ENABLED=false karte hi AI band,
  // website baaki sab chalti rahegi.
  return aiEnv().AI_ENABLED !== "false";
}

export function aiDailyCap(): number {
  const parsed = Number(aiEnv().AI_DAILY_CAP || "20");
  if (!Number.isFinite(parsed) || parsed < 1) return 20;
  return Math.min(Math.floor(parsed), 200);
}
