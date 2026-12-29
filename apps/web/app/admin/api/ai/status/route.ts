import { NextResponse } from "next/server";
import { requireSuperAdmin } from "../../../../lib/ai/auth";
import { aiEnabled } from "../../../../lib/ai/env";
import { geminiConfigured } from "../../../../lib/ai/gemini";
import { workersAiConfigured } from "../../../../lib/ai/workers-ai";
import { usageToday } from "../../../../lib/ai/guard";

export const dynamic = "force-dynamic";

// Sirf haan/naa — key ki value kabhi bahar nahi jaati.
export async function GET() {
  if (!(await requireSuperAdmin())) {
    return NextResponse.json({ success: false, error: "Login zaroori hai." }, { status: 401 });
  }
  const usage = await usageToday();
  return NextResponse.json({
    success: true,
    enabled: aiEnabled(),
    geminiConfigured: geminiConfigured(),
    workersAiConfigured: workersAiConfigured(),
    callsToday: usage.calls,
    dailyCap: usage.cap,
  });
}
