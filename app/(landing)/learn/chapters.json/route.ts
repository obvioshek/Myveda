import { MENU } from "@/content/learn/menu";

// The header menu's data, built once with the site and cached by the browser.
export const dynamic = "force-static";

export function GET() {
  return Response.json(MENU, { headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" } });
}
