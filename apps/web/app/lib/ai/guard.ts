import { aiDailyCap, aiEnabled, aiEnv } from "./env";
import { ensureAiTables, istDay, nowIso } from "./db";

// Bill guard: roz ka cap. Limit khatam ho to AI rukta hai, bill nahi aata.
// Koi auto-retry loop nahi hai.
export async function usageToday(): Promise<{ day: string; calls: number; cap: number }> {
  await ensureAiTables();
  const day = istDay();
  const row = await aiEnv()
    .frankyshots_db.prepare(`SELECT "calls" FROM "AiUsage" WHERE "day" = ?`)
    .bind(day)
    .first<{ calls: number }>();
  return { day, calls: row?.calls ?? 0, cap: aiDailyCap() };
}

export class AiGuardError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

// Call se pehle cap check + ginna. Cap paar ho to saaf message ke saath rukna.
export async function claimAiCall(): Promise<{ calls: number; cap: number }> {
  if (!aiEnabled()) {
    throw new AiGuardError("AI abhi band hai (kill switch on hai).", 503);
  }
  const usage = await usageToday();
  if (usage.calls >= usage.cap) {
    throw new AiGuardError(
      "Aaj ki free limit khatam ho gayi hai. Kal phir try karna — bill nahi aayega, AI bas aaj ke liye ruka hai.",
      429
    );
  }
  await aiEnv()
    .frankyshots_db.prepare(
      `INSERT INTO "AiUsage" ("day", "calls", "updatedAt") VALUES (?, 1, ?)
       ON CONFLICT("day") DO UPDATE SET "calls" = "calls" + 1, "updatedAt" = excluded."updatedAt"`
    )
    .bind(usage.day, nowIso())
    .run();
  return { calls: usage.calls + 1, cap: usage.cap };
}

export function cleanInput(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}
