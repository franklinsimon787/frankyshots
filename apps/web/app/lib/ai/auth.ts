import { cookies } from "next/headers";
import { jwtVerify } from "jose";

// Middleware pehle se /admin bachata hai; ye doosri parat hai —
// AI sirf SUPER_ADMIN ke liye, VickVerse admin ke liye bhi nahi.
export async function requireSuperAdmin(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get("frankyshots_admin_session")?.value;
  const secret = process.env.AUTH_SECRET;
  if (!token || !secret) return false;
  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(secret)
    );
    return payload.role === "SUPER_ADMIN";
  } catch {
    return false;
  }
}
