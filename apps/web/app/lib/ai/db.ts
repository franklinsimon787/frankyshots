import { aiEnv } from "./env";

// Phase 1 ke tables. Pehli baar istemal par khud ban jaate hain
// (CREATE TABLE IF NOT EXISTS), taaki alag se live migration chalaye
// bina feature kaam kare. Wahi SQL prisma/migrations mein bhi hai.
let ensured: Promise<void> | null = null;

export function ensureAiTables(): Promise<void> {
  if (!ensured) {
    const db = aiEnv().frankyshots_db;
    ensured = (async () => {
      await db.batch([
        db.prepare(
          `CREATE TABLE IF NOT EXISTS "AiTask" (
            "id" TEXT NOT NULL PRIMARY KEY,
            "title" TEXT NOT NULL,
            "reminderAt" TEXT,
            "done" INTEGER NOT NULL DEFAULT 0,
            "createdAt" TEXT NOT NULL,
            "updatedAt" TEXT NOT NULL
          )`
        ),
        db.prepare(
          `CREATE TABLE IF NOT EXISTS "AiDraft" (
            "id" TEXT NOT NULL PRIMARY KEY,
            "type" TEXT NOT NULL,
            "topic" TEXT NOT NULL,
            "content" TEXT NOT NULL,
            "status" TEXT NOT NULL DEFAULT 'pending',
            "createdAt" TEXT NOT NULL,
            "updatedAt" TEXT NOT NULL
          )`
        ),
        db.prepare(
          `CREATE TABLE IF NOT EXISTS "AiMemory" (
            "id" TEXT NOT NULL PRIMARY KEY,
            "note" TEXT NOT NULL,
            "createdAt" TEXT NOT NULL,
            "updatedAt" TEXT NOT NULL
          )`
        ),
        db.prepare(
          `CREATE TABLE IF NOT EXISTS "AiUsage" (
            "day" TEXT NOT NULL PRIMARY KEY,
            "calls" INTEGER NOT NULL DEFAULT 0,
            "updatedAt" TEXT NOT NULL
          )`
        ),
      ]);
    })().catch((error) => {
      ensured = null;
      throw error;
    });
  }
  return ensured;
}

export function newId(): string {
  return crypto.randomUUID();
}

export function nowIso(): string {
  return new Date().toISOString();
}

// Roz ka cap IST din par gina jaata hai.
export function istDay(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
