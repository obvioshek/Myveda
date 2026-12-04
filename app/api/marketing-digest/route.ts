import { mailConfigured, sendMail } from "@/lib/mail";
import { cronAuthorized } from "@/lib/cron-auth";
import { thisWeek } from "@/content/learn/weekly";
import { checkDrafts, draftsMarkdown, weekDrafts } from "@/lib/marketing/drafts";

// Every Sunday morning Vercel Cron (vercel.json) calls this, and it emails the
// coming week's social post drafts to the site's owner for review. It posts
// nothing anywhere: the email goes only to MARKETING_DIGEST_TO, an address the
// owner sets in Vercel. Without that address, CRON_SECRET and email set up, it
// does nothing.
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  const to = process.env.MARKETING_DIGEST_TO?.trim();
  if (!secret || !to || !mailConfigured()) return Response.json({ ok: false, reason: "not configured" }, { status: 503 });
  if (!cronAuthorized(req, secret)) return Response.json({ ok: false }, { status: 401 });

  // Run on Sunday, "next week" is the one that starts tomorrow.
  const week = weekDrafts(thisWeek() + 1);
  const problems = checkDrafts(week);
  const errors = problems.filter(p => p.level === "error").length;
  const body = draftsMarkdown(week, problems);
  const subject = `${errors ? "Check first: " : ""}Posts for ${week.label}, ${week.dates}: ${week.title}`;
  const text = `${body}\n\nThese are drafts. Nothing has been posted; edit and post each one yourself.\n`;
  const html = `<div style="font-family:Arial,sans-serif;max-width:640px;color:#201e1d;line-height:1.5;white-space:pre-wrap">${esc(text)}</div>`;
  await sendMail({ to, subject, text, html });
  return Response.json({ ok: true, week: week.week, label: week.label, drafts: week.drafts.length, errors });
}
