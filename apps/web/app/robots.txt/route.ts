// Origin robots.txt. Cloudflare ka managed robots iske upar apni
// content-signal lines jod sakta hai; sitemap wali line yahan se aati hai.
export async function GET() {
  const body = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin",
    "Disallow: /api/",
    "",
    "Sitemap: https://www.frankyshots.com/sitemap.xml",
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
