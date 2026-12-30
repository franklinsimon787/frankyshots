import { aiEnv } from "./env";
import { SYSTEM_PROMPT } from "./prompts";

// Cloudflare Workers AI backup — free plan par roz 10,000 Neurons free,
// limit khatam ho to request fail hoti hai, bill nahi aata.
export function workersAiConfigured(): boolean {
  return Boolean(aiEnv().AI);
}

export async function askWorkersAi(userText: string): Promise<string> {
  const ai = aiEnv().AI;
  if (!ai) throw new Error("Workers AI binding nahi hai");
  const result = await ai.run("@cf/google/gemma-4-26b-a4b-it", {
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userText },
    ],
    chat_template_kwargs: { enable_thinking: false },
  });
  const text = (
    result.response ||
    result.choices?.[0]?.message?.content ||
    ""
  ).trim();
  if (!text) throw new Error("Workers AI se khaali jawab aaya");
  return text;
}
