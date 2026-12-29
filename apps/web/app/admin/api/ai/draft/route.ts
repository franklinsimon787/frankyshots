import { NextResponse } from "next/server";
import { requireSuperAdmin } from "../../../../lib/ai/auth";
import { askAi } from "../../../../lib/ai/provider";
import { AiGuardError, cleanInput } from "../../../../lib/ai/guard";
import { draftPrompt } from "../../../../lib/ai/prompts";
import { ensureAiTables, newId, nowIso } from "../../../../lib/ai/db";
import { aiEnv } from "../../../../lib/ai/env";

export const dynamic = "force-dynamic";

const TYPES = ["article", "caption", "pitch"];

// Draft banta hai aur "approval baaki" haalat mein save hota hai.
// Publish kabhi khud nahi hota — Franklin ki haan ke baad hi aage badhega.
export async function POST(request: Request) {
  if (!(await requireSuperAdmin())) {
    return NextResponse.json({ success: false, error: "Login zaroori hai." }, { status: 401 });
  }
  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const type = TYPES.includes(String(body.type)) ? String(body.type) : "article";
    const topic = cleanInput(body.topic, 1000);
    if (!topic) {
      return NextResponse.json({ success: false, error: "Topic khaali hai." }, { status: 400 });
    }
    const result = await askAi(draftPrompt(type, topic));
    await ensureAiTables();
    const id = newId();
    const now = nowIso();
    await aiEnv()
      .frankyshots_db.prepare(
        `INSERT INTO "AiDraft" ("id", "type", "topic", "content", "status", "createdAt", "updatedAt")
         VALUES (?, ?, ?, ?, 'pending', ?, ?)`
      )
      .bind(id, type, topic, result.text, now, now)
      .run();
    return NextResponse.json({
      success: true,
      draft: { id, type, topic, content: result.text, status: "pending", createdAt: now },
      provider: result.provider,
      calls: result.calls,
      cap: result.cap,
    });
  } catch (error) {
    const status = error instanceof AiGuardError ? error.status : 500;
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Draft nahi bana." },
      { status }
    );
  }
}

export async function GET() {
  if (!(await requireSuperAdmin())) {
    return NextResponse.json({ success: false, error: "Login zaroori hai." }, { status: 401 });
  }
  await ensureAiTables();
  const { results } = await aiEnv()
    .frankyshots_db.prepare(
      `SELECT "id", "type", "topic", "content", "status", "createdAt" FROM "AiDraft" ORDER BY "createdAt" DESC LIMIT 50`
    )
    .all();
  return NextResponse.json({ success: true, drafts: results });
}

// Sirf approve/reject — publish ka koi raasta yahan nahi hai.
export async function PATCH(request: Request) {
  if (!(await requireSuperAdmin())) {
    return NextResponse.json({ success: false, error: "Login zaroori hai." }, { status: 401 });
  }
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const id = cleanInput(body.id, 100);
  const status = body.status === "approved" || body.status === "rejected" ? body.status : "";
  if (!id || !status) {
    return NextResponse.json({ success: false, error: "Draft ya status galat hai." }, { status: 400 });
  }
  await ensureAiTables();
  await aiEnv()
    .frankyshots_db.prepare(`UPDATE "AiDraft" SET "status" = ?, "updatedAt" = ? WHERE "id" = ?`)
    .bind(status, nowIso(), id)
    .run();
  return NextResponse.json({ success: true });
}
