// Drafts the social posts for one or more weeks of "One idea a week", from the
// site's own content (lib/marketing/drafts.ts), and checks them. Nothing is
// posted: the drafts go to the terminal, a file or a GitHub job summary, for a
// person to review.
//
//   npx tsx scripts/marketing/drafts.ts                 next week, as Markdown
//   npx tsx scripts/marketing/drafts.ts --week this     this week
//   npx tsx scripts/marketing/drafts.ts --week 8        site week 8
//   npx tsx scripts/marketing/drafts.ts --weeks 4       next four weeks
//   npx tsx scripts/marketing/drafts.ts --json          as JSON
//   npx tsx scripts/marketing/drafts.ts --out dir       also write one file a week
//   npx tsx scripts/marketing/drafts.ts --check 52      only check the next 52 weeks
//
// Exits 1 when a draft has an error (a word the site keeps out of its public
// voice, a passage not quoted exactly, a link off the site or untagged, a
// post over its limit), so a scheduled run fails and GitHub emails the owner.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { thisWeek } from "../../content/learn/weekly";
import { checkDrafts, draftsMarkdown, weekDrafts, type Problem } from "../../lib/marketing/drafts";

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(`--${name}`);
const value = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};

const now = thisWeek();
const which = value("week") ?? "next";
const start = which === "this" ? now : which === "next" ? now + 1 : Number(which);
if (!Number.isInteger(start) || start < 1) {
  console.error(`--week must be "this", "next" or a week number, not "${which}".`);
  process.exit(2);
}

const checkOnly = value("check");
const count = Number(checkOnly ?? value("weeks") ?? 1);
const weeks = Array.from({ length: count }, (_, i) => start + i).map(weekDrafts);
const problems: Problem[] = weeks.flatMap(w => checkDrafts(w));
const errors = problems.filter(p => p.level === "error");

if (checkOnly) {
  for (const p of problems) console.log(`${p.level === "error" ? "ERROR" : "note "} week ${p.week} ${p.id}: ${p.message}`);
  console.log(`Checked ${weeks.length} weeks: ${errors.length} errors, ${problems.length - errors.length} notes.`);
} else if (flag("json")) {
  console.log(JSON.stringify({ weeks, problems }, null, 2));
} else {
  console.log(weeks.map(w => draftsMarkdown(w, problems.filter(p => p.week === w.week))).join("\n---\n\n"));
}

const out = value("out");
if (out) {
  mkdirSync(out, { recursive: true });
  for (const w of weeks) {
    const mine = problems.filter(p => p.week === w.week);
    writeFileSync(join(out, `${w.label}-${w.campaign.replace(/^[^-]+-/, "")}.md`), draftsMarkdown(w, mine));
    writeFileSync(join(out, `${w.label}.json`), JSON.stringify({ ...w, problems: mine }, null, 2));
  }
}

if (errors.length) {
  if (!checkOnly) console.error(`\n${errors.length} draft errors; see "Check before posting" above.`);
  process.exit(1);
}
