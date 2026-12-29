import { aiEnv } from "./env";
import { SYSTEM_PROMPT } from "./prompts";

// Gemini call — key sirf server par, Cloudflare Secret se.
// Free tier par billing band rakho: limit khatam ho to request rukti hai, bill nahi aata.
export function geminiConfigured(): boolean {
  return Boolean(aiEnv().GEMINI_API_KEY);
}

export async function askGemini(userText: string): Promise<string> {
  const key = aiEnv().GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY set nahi hai");
  const model = aiEnv().GEMINI_MODEL || "gemini-2.5-flash";

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": key,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: [{ role: "user", parts: [{ text: userText }] }],
        generationConfig: { maxOutputTokens: 1200, temperature: 0.7 },
      }),
    }
  );

  if (!response.ok) {
    // Key kabhi error/log mein nahi jaati.
    throw new Error(`Gemini call fail hui (status ${response.status})`);
  }

  const data = (await response.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  const text = data.candidates?.[0]?.content?.parts
    ?.map((part) => part.text || "")
    .join("")
    .trim();
  if (!text) throw new Error("Gemini se khaali jawab aaya");
  return text;
}
