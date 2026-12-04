import { createHash, timingSafeEqual } from "node:crypto";

// Vercel Cron calls a scheduled route with "Authorization: Bearer <CRON_SECRET>".
// The caller's header is compared in constant time, so timing can't reveal it.
const digest = (s: string) => createHash("sha256").update(s).digest();

export function cronAuthorized(req: Request, secret: string) {
  const given = req.headers.get("authorization");
  return !!given && timingSafeEqual(digest(given), digest(`Bearer ${secret}`));
}
