// Tells Bing and the other IndexNow search engines (Yandex, Naver, Seznam, Yep)
// which public pages are new or changed, so they can visit them now instead of
// on their next crawl. Google does not take part in IndexNow; it keeps finding
// pages through the sitemap submitted in Search Console (DEPLOY.md section 6).
//
// The key is the file public/<key>.txt, whose name and contents are the same
// 32 hexadecimal characters. It is public by design: search engines fetch it
// from https://myvedaverse.in/<key>.txt to confirm the request came from the
// site's owner.
//
// Usage, after a production deploy:
//   node scripts/indexnow.mjs            pages changed in the last 2 days
//   node scripts/indexnow.mjs --days 7   pages changed in the last 7 days
//   node scripts/indexnow.mjs --all      every page in the sitemap (first run)
//   node scripts/indexnow.mjs --dry-run  list the pages without sending them
//
// It reads the live sitemap, so run it once the deploy is serving. The GitHub
// workflow in .github/workflows/indexnow.yml runs it after each production
// deploy that Vercel reports to GitHub.

import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_URLS = 10_000; // the protocol's limit per request

const args = process.argv.slice(2);
const all = args.includes("--all");
const dryRun = args.includes("--dry-run");
const daysAt = args.indexOf("--days");
const days = daysAt >= 0 ? Number(args[daysAt + 1]) : 2;
if (!Number.isFinite(days) || days <= 0) fail("--days needs a positive number");

const site = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://myvedaverse.in").replace(/\/+$/, "");
const host = new URL(site).host;

const publicDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
const keyFile = readdirSync(publicDir).find(f => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) fail("no IndexNow key file (32 hexadecimal characters + .txt) in public/");
const key = keyFile.slice(0, -4);
if (readFileSync(join(publicDir, keyFile), "utf8").trim() !== key) fail(`public/${keyFile} must contain exactly its own name, without .txt`);

const sitemapRes = await fetch(`${site}/sitemap.xml`).catch(e => fail(`could not reach ${site}/sitemap.xml (${e.cause?.code ?? e.message})`));
if (!sitemapRes.ok) fail(`could not read ${site}/sitemap.xml (HTTP ${sitemapRes.status})`);
const xml = await sitemapRes.text();

const since = Date.now() - days * 86_400_000;
const urls = [];
for (const [, entry] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const loc = entry.match(/<loc>([\s\S]*?)<\/loc>/)?.[1]?.trim();
  if (!loc) continue;
  // Only this site's own pages: IndexNow rejects a request that mixes hosts.
  if (new URL(loc).host !== host) continue;
  const lastmod = entry.match(/<lastmod>([\s\S]*?)<\/lastmod>/)?.[1]?.trim();
  if (all || !lastmod || Date.parse(lastmod) >= since) urls.push(loc);
}

if (urls.length === 0) {
  console.log(`No pages changed in the last ${days} day(s); nothing sent.`);
  process.exit(0);
}
if (urls.length > MAX_URLS) fail(`${urls.length} pages is more than IndexNow takes in one request (${MAX_URLS})`);

console.log(`${dryRun ? "Would send" : "Sending"} ${urls.length} page(s) for ${host}:`);
for (const u of urls) console.log(`  ${u}`);
if (dryRun) process.exit(0);

const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `${site}/${keyFile}`, urlList: urls }),
});
// 200 means received; 202 means received and the key is still being checked.
if (res.status === 200 || res.status === 202) {
  console.log(`IndexNow accepted the list (HTTP ${res.status}).`);
} else {
  fail(`IndexNow answered HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

function fail(message) {
  console.error(`indexnow: ${message}`);
  process.exit(1);
}
