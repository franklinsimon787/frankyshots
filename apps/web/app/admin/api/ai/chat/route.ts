import { NextResponse } from "next/server";
import { requireSuperAdmin } from "../../../../lib/ai/auth";
import { askAi } from "../../../../lib/ai/provider";
import { AiGuardError, cleanInput } from "../../../../lib/ai/guard";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!(await requireSuperAdmin())) {
    return NextResponse.json({ success: false, error: "Login zaroori hai." }, { status: 401 });
  }
  try {
    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const message = cleanInput(body.message, 4000);
    if (!message) {
      return NextResponse.json({ success: false, error: "Message khaali hai." }, { status: 400 });
    }
    const result = await askAi(message);
    return NextResponse.json({ success: true, ...result });
  } catch (error) {
    const status = error instanceof AiGuardError ? error.status : 500;
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "AI fail ho gaya." },
      { status }
    );
  }
}
