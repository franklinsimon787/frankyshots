import { prisma } from "../lib/prisma";

// Dynamic sitemap: static pages + published database pages.
// Naya species/article/project publish hote hi ye khud update ho jata hai.
// Admin/API/private hisse ismein kabhi nahi aate.

const BASE_URL = "https://www.frankyshots.com";

const STATIC_PATHS = [
  "/",
  "/about",
  "/contact",
  "/documentaries",
  "/documentaries/eyes-in-the-wild",
  "/documentaries/the-unbeatable-castle-asirgarh",
  "/photography",
  "/projects",
  "/knowledge",
  "/articles/wildlife-photographer-burhanpur",
  "/wildlife",
  "/wildlife/animals",
  "/wildlife/birds",
  "/wildlife/snakes",
  "/wildlife/reptiles",
  "/wildlife/insects",
  "/wildlife/fishes",
  "/wildlife/other",
  "/franky",
  "/vickverse",
];

type SitemapEntry = {
  path: string;
  lastModified?: Date | string | null;
};

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toIsoDate(value: Date | string | null | undefined) {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

export async function GET() {
  const entries: SitemapEntry[] = STATIC_PATHS.map((path) => ({ path }));

  // Har query alag try/catch mein hai: ek table fail ho to baaki sitemap
  // phir bhi bane, poora sitemap kabhi band na ho.
  try {
    const species = await prisma.species.findMany({
      where: { status: "published" },
      select: { slug: true, updatedAt: true },
      orderBy: { name: "asc" },
    });
    for (const item of species) {
      if (item.slug) {
        entries.push({
          path: `/wildlife/category/${encodeURIComponent(item.slug)}`,
          lastModified: item.updatedAt,
        });
      }
    }
  } catch (error) {
    console.error("Sitemap: species load failed", error);
  }

  try {
    const posts = await prisma.knowledgePost.findMany({
      where: { status: "published" },
      select: { slug: true, updatedAt: true },
      orderBy: { createdAt: "desc" },
    });
    for (const item of posts) {
      if (item.slug) {
        entries.push({
          path: `/knowledge/${encodeURIComponent(item.slug)}`,
          lastModified: item.updatedAt,
        });
      }
    }
  } catch (error) {
    console.error("Sitemap: knowledge load failed", error);
  }

  try {
    const projects = await prisma.project.findMany({
      select: { id: true, updatedAt: true },
      orderBy: { createdAt: "desc" },
    });
    // Dono film ke naam wale page STATIC_PATHS mein hain; unke purane
    // ID wale URL sitemap mein dobara nahi aane chahiye.
    const filmProjectIds = new Set([
      "cmvfajda50000psp7al6d8f9c",
      "cmvfamdxd0000psp7k2qbm95w",
    ]);
    for (const item of projects) {
      if (item.id && !filmProjectIds.has(item.id)) {
        entries.push({
          path: `/projects/${encodeURIComponent(item.id)}`,
          lastModified: item.updatedAt,
        });
      }
    }
  } catch (error) {
    console.error("Sitemap: projects load failed", error);
  }

  // Note: /pages/<slug> aur /vickverse/<slug> abhi sitemap mein nahi hain —
  // unmein test/junk published records hain (jaise /pages/s, /vickverse/y).
  // Woh saaf ho jayein to yahan unki query jod dena.

  const seen = new Set<string>();
  const urls = entries
    .filter((entry) => {
      if (seen.has(entry.path)) return false;
      seen.add(entry.path);
      return true;
    })
    .map((entry) => {
      const lastmod = toIsoDate(entry.lastModified);
      return [
        "  <url>",
        `    <loc>${escapeXml(BASE_URL + entry.path)}</loc>`,
        ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
