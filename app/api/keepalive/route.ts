import { createHash, timingSafeEqual } from "node:crypto";
import { db } from "@/src/prisma/db";
import { hasDatabase } from "@/lib/backend";

// Keeps the Supabase project awake. Free projects pause after about a week
// without database activity, and a paused project fails every production
// deploy (scripts/prepare-db.ts cannot migrate it). Vercel Cron calls this
// once a day (vercel.json); it reads one topic id and returns nothing else.
// When CRON_SECRET is set, only a caller holding it gets through; until then
// anyone may call it, which costs one tiny query and reveals no data.
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const digest = (s: string) => createHash("sha256").update(s).digest();
const matches = (given: string | null, secret: string) => !!given && timingSafeEqual(digest(given), digest(`Bearer ${secret}`));

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && !matches(req.headers.get("authorization"), secret)) return Response.json({ ok: false }, { status: 401 });
  if (!hasDatabase()) return Response.json({ ok: false, reason: "no database" }, { status: 503 });
  try {
    await db.orm.public.Topic.select("id").first();
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[keepalive] query failed:", err);
    return Response.json({ ok: false }, { status: 502 });
  }
}
