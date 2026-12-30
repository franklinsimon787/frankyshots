import { cookies } from "next/headers";
import { jwtVerify } from "jose";

export const dynamic = "force-dynamic";

// Admin ke har page ke upar navigation bar — login ke baad hi dikhta hai.
// AI Assistant ka saaf button yahin hai taaki link yaad na rakhna pade.

async function getAdminRole(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("frankyshots_admin_session")?.value;
  if (!token) return null;

  const secret = process.env.AUTH_SECRET;
  if (!secret) return null;

  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(secret)
    );
    return payload.role ? String(payload.role) : null;
  } catch {
    return null;
  }
}

const links = [
  { label: "Dashboard", href: "/admin" },
  { label: "Species", href: "/admin/species" },
  { label: "Projects", href: "/admin/projects" },
  { label: "Knowledge", href: "/admin/knowledge" },
  { label: "Pages", href: "/admin/pages" },
  { label: "VickVerse", href: "/admin/vickverse" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const role = await getAdminRole();

  if (role !== "SUPER_ADMIN" && role !== "VICKVERSE_ADMIN") {
    return <>{children}</>;
  }

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/95 text-white backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-5 gap-y-2 px-6 py-3">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-400">
            Frankyshots Admin
          </span>

          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-300 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}

          {role === "SUPER_ADMIN" && (
            <a
              href="/admin/ai"
              className="ml-auto bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-black transition hover:bg-gray-300"
            >
              AI Assistant
            </a>
          )}
        </div>
      </nav>
      {children}
    </>
  );
}
