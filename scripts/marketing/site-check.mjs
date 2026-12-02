// A weekly look at the live site as search engines see it: every page in the
// sitemap answers 200, has a title, a description and a canonical address of
// its own, and is not marked noindex; robots.txt names the sitemap and lets
// crawlers in; the IndexNow key and the feed are served. It changes nothing.
//
//   node scripts/marketing/site-check.mjs           check every sitemap page
//   node scripts/marketing/site-check.mjs --limit 20  only the first 20
//
// Prints a Markdown report (and appends it to the GitHub job summary when run
// in Actions). Exits 1 if anything is broken, so a scheduled run fails and
// GitHub emails the repository's owner.

import { appendFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const site = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://myvedaverse.in").replace(/\/+$/, "");
const args = process.argv.slice(2);
const limitAt = args.indexOf("--limit");
const limit = limitAt >= 0 ? Number(args[limitAt + 1]) : Infinity;
const errors = [];
const notes = [];

async function get(url, tries = 2) {
  for (let i = 0; ; i++) {
    try {
      const res = await fetch(url, { redirect: "manual", headers: { "user-agent": "VedaVerseSiteCheck/1.0" }, signal: AbortSignal.timeout(20_000) });
      return { status: res.status, location: res.headers.get("location"), body: res.status === 200 ? await res.text() : "" };
    } catch (e) {
      if (i + 1 >= tries) return { status: 0, error: e.cause?.code ?? e.message, body: "" };
      await new Promise(r => setTimeout(r, 2000));
    }
  }
}

const attr = (html, re) => html.match(re)?.[1]?.trim() ?? "";
const meta = (html, name) =>
  attr(html, new RegExp(`<meta[^>]+name="${name}"[^>]+content="([^"]*)"`, "i")) ||
  attr(html, new RegExp(`<meta[^>]+content="([^"]*)"[^>]+name="${name}"`, "i"));

// robots.txt
const robots = await get(`${site}/robots.txt`);
if (robots.status !== 200) errors.push(`robots.txt answers ${robots.status || robots.error}.`);
else {
  if (!/^sitemap:\s*\S+/im.test(robots.body)) errors.push("robots.txt does not name the sitemap.");
  const star = robots.body.split(/^user-agent:/im).find(b => /^\s*\*/.test(b)) ?? "";
  if (/^disallow:\s*\/\s*$/im.test(star)) errors.push("robots.txt shuts every crawler out (Disallow: /).");
}

// IndexNow key, read from public/ as scripts/indexnow.mjs does.
const publicDir = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "public");
const keyFile = readdirSync(publicDir).find(f => /^[0-9a-f]{32}\.txt$/.test(f));
if (keyFile) {
  const k = await get(`${site}/${keyFile}`);
  if (k.status !== 200 || k.body.trim() !== keyFile.slice(0, -4)) errors.push(`The IndexNow key file answers ${k.status || k.error} or has the wrong contents.`);
}

// The feed.
const feed = await get(`${site}/feed.xml`);
if (feed.status !== 200 || !/<(rss|feed)\b/.test(feed.body)) errors.push(`feed.xml answers ${feed.status || feed.error} or is not a feed.`);

// Every page in the sitemap.
const map = await get(`${site}/sitemap.xml`);
let urls = [];
if (map.status !== 200) errors.push(`sitemap.xml answers ${map.status || map.error}.`);
else urls = [...map.body.matchAll(/<loc>([\s\S]*?)<\/loc>/g)].map(m => m[1].trim()).slice(0, limit);

const titles = new Map();
let ok = 0;
async function checkPage(url) {
  const r = await get(url);
  if (r.status !== 200) {
    errors.push(`${url} answers ${r.status || r.error}${r.location ? ` (to ${r.location})` : ""}.`);
    return;
  }
  const h = r.body;
  const title = attr(h, /<title[^>]*>([\s\S]*?)<\/title>/i);
  const desc = meta(h, "description");
  const canonical = attr(h, /<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i) || attr(h, /<link[^>]+href="([^"]*)"[^>]+rel="canonical"/i);
  const robotsMeta = meta(h, "robots");
  const problems = [];
  if (!title) problems.push("no title");
  if (!desc) problems.push("no meta description");
  if (/noindex/i.test(robotsMeta)) problems.push("marked noindex");
  if (!canonical) problems.push("no canonical link");
  else if (canonical.replace(/\/+$/, "") !== url.replace(/\/+$/, "")) problems.push(`canonical points to ${canonical}`);
  if (problems.length) errors.push(`${url}: ${problems.join(", ")}.`);
  else ok++;
  if (title) titles.set(title, [...(titles.get(title) ?? []), url]);
  if (desc && (desc.length < 50 || desc.length > 170)) notes.push(`${url}: description is ${desc.length} characters (search results show about 150 to 160).`);
}

const queue = [...urls];
await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await checkPage(queue.shift()); }));
for (const [t, list] of titles) if (list.length > 1) notes.push(`${list.length} pages share the title "${t}": ${list.slice(0, 3).join(", ")}${list.length > 3 ? ", …" : ""}`);

const report = [
  `## Site check · ${new Date().toISOString().slice(0, 10)}`,
  "",
  `${urls.length} pages in the sitemap; ${ok} fully in order. ${errors.length ? `${errors.length} problems.` : "Nothing broken."}`,
  "",
  ...(errors.length ? ["**Broken:**", "", ...errors.map(e => `- ${e}`), ""] : []),
  ...(notes.length ? ["**Worth a look:**", "", ...notes.slice(0, 40).map(n => `- ${n}`), notes.length > 40 ? `- …and ${notes.length - 40} more.` : "", ""] : []),
].join("\n");

console.log(report);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${report}\n`);
process.exit(errors.length ? 1 : 0);
