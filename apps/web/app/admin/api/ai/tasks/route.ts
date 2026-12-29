import { NextResponse } from "next/server";
import { requireSuperAdmin } from "../../../../lib/ai/auth";
import { cleanInput } from "../../../../lib/ai/guard";
import { ensureAiTables, newId, nowIso } from "../../../../lib/ai/db";
import { aiEnv } from "../../../../lib/ai/env";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await requireSuperAdmin())) {
    return NextResponse.json({ success: false, error: "Login zaroori hai." }, { status: 401 });
  }
  await ensureAiTables();
  const { results } = await aiEnv()
    .frankyshots_db.prepare(
      `SELECT "id", "title", "reminderAt", "done", "createdAt" FROM "AiTask" ORDER BY "done" ASC, "createdAt" DESC LIMIT 100`
    )
    .all();
  return NextResponse.json({ success: true, tasks: results });
}

export async function POST(request: Request) {
  if (!(await requireSuperAdmin())) {
    return NextResponse.json({ success: false, error: "Login zaroori hai." }, { status: 401 });
  }
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const title = cleanInput(body.title, 300);
  const reminderAt = cleanInput(body.reminderAt, 40) || null;
  if (!title) {
    return NextResponse.json({ success: false, error: "Task khaali hai." }, { status: 400 });
  }
  await ensureAiTables();
  const id = newId();
  const now = nowIso();
  await aiEnv()
    .frankyshots_db.prepare(
      `INSERT INTO "AiTask" ("id", "title", "reminderAt", "done", "createdAt", "updatedAt")
       VALUES (?, ?, ?, 0, ?, ?)`
    )
    .bind(id, title, reminderAt, now, now)
    .run();
  return NextResponse.json({
    success: true,
    task: { id, title, reminderAt, done: 0, createdAt: now },
  });
}

export async function PATCH(request: Request) {
  if (!(await requireSuperAdmin())) {
    return NextResponse.json({ success: false, error: "Login zaroori hai." }, { status: 401 });
  }
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const id = cleanInput(body.id, 100);
  if (!id) {
    return NextResponse.json({ success: false, error: "Task galat hai." }, { status: 400 });
  }
  await ensureAiTables();
  await aiEnv()
    .frankyshots_db.prepare(`UPDATE "AiTask" SET "done" = ?, "updatedAt" = ? WHERE "id" = ?`)
    .bind(body.done ? 1 : 0, nowIso(), id)
    .run();
  return NextResponse.json({ success: true });
}
