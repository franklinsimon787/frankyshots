import { askGemini, geminiConfigured } from "./gemini";
import { askWorkersAi, workersAiConfigured } from "./workers-ai";
import { claimAiCall } from "./guard";

// Ek darwaza, do AI: pehle Gemini (Hinglish/draft mein behtar),
// limit ya error par Cloudflare Workers AI backup.
// Kal ko Ollama bhi yahin judega (Phase 3).
export async function askAi(
  userText: string
): Promise<{ text: string; provider: string; calls: number; cap: number }> {
  const usage = await claimAiCall();
  const errors: string[] = [];

  if (geminiConfigured()) {
    try {
      const text = await askGemini(userText);
      return { text, provider: "gemini", ...usage };
    } catch (error) {
      errors.push(error instanceof Error ? error.message : "Gemini fail");
    }
  }

  if (workersAiConfigured()) {
    try {
      const text = await askWorkersAi(userText);
      return { text, provider: "workers-ai", ...usage };
    } catch (error) {
      errors.push(error instanceof Error ? error.message : "Workers AI fail");
    }
  }

  if (!geminiConfigured() && !workersAiConfigured()) {
    throw new Error(
      "AI abhi set nahi hai: Cloudflare mein GEMINI_API_KEY secret ya Workers AI binding chahiye."
    );
  }
  throw new Error(`AI jawab nahi de paaya. ${errors.join(" | ")}`);
}
