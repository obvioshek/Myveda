// Keeps the design system and the house vocabulary from drifting, and runs
// before every deploy (package.json, "vercel-build"). Five checks:
//
// 1. Tokens agree. The learning site (app/(landing)/landing.css) and the
//    community (app/(app)/product.css) each declare the system's tokens in
//    :root and again for the dark theme. A token both declare must have the
//    same value in both, in each theme, or the two halves of the site drift.
// 2. design/tokens.json is current. It is the tokens in the W3C Design Tokens
//    Community Group format (2025.10), for design tools and anyone building a
//    new surface. `node scripts/check-design.mjs --write` regenerates it.
// 3. Retired words stay retired. The words the site has chosen not to use on
//    screen (README.md, "Words, seen as groups") must not come back in the
//    interface's text. Comments are skipped.
//
// 4. The content date is current. CONTENT_UPDATED (content/learn/index.ts) is
//    shown on every chapter and in the sitemap, so it must not be older than
//    the last commit that changed chapter text (content/learn/units). Skipped
//    where git or its history is not available.
// 5. Components keep their levels. design/components.json sorts every
//    component in components/ by atomic design level (Brad Frost, Atomic
//    Design, chapter 2). Every component must be listed once, and a component
//    may render only components at its own level or below: an atom renders no
//    molecule, a molecule no organism. Behaviour components may be rendered
//    anywhere and render only each other.
//
// It reads files only (and git's log, for check 4), needs nothing installed,
// and exits non-zero on a failure, naming each one.

import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = new URL("..", import.meta.url).pathname;
const read = p => readFileSync(join(ROOT, p), "utf8");
const SHEETS = { learning: "app/(landing)/landing.css", community: "app/(app)/product.css" };
const THEMES = { light: ":root", dark: 'html[data-theme="dark"]' };
const failures = [];

// ---- 1. Tokens ----
function tokens(css, selector) {
  const out = {};
  const esc = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  for (const m of css.matchAll(new RegExp(`(?:^|\\n)${esc}\\s*\\{([^}]*)\\}`, "g"))) {
    const body = m[1].replace(/\/\*[\s\S]*?\*\//g, "");
    for (const [, k, v] of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) if (!(k in out)) out[k] = v.trim().replace(/\s+/g, " ");
  }
  return out;
}
const found = {};
for (const [site, path] of Object.entries(SHEETS)) {
  const css = read(path);
  found[site] = Object.fromEntries(Object.entries(THEMES).map(([t, sel]) => [t, tokens(css, sel)]));
}
for (const theme of Object.keys(THEMES)) {
  const a = found.learning[theme], b = found.community[theme];
  for (const k of Object.keys(a)) if (k in b && a[k] !== b[k]) failures.push(`Token ${k} (${theme}) is "${a[k]}" in ${SHEETS.learning} but "${b[k]}" in ${SHEETS.community}.`);
}

// ---- 2. tokens.json, in the DTCG format ----
// Every token goes in, grouped by what it is. Values that are references to
// other tokens or colour mixes are kept as the CSS says them, as $value with
// $extensions noting the CSS, since the format has no mixing function.
function typeOf(name, value) {
  if (name.startsWith("--fs-")) return "dimension";
  if (/^--(t|ease)(-|$)/.test(name)) return /^cubic-bezier/.test(value) ? "cubicBezier" : "duration";
  if (name.startsWith("--font")) return "fontFamily";
  if (/shadow|sheet/.test(name)) return "shadow";
  if (/^#|^rgb|^color-mix|^var\(--color|^var\(--on/.test(value) || /color|accent|scrim|soft|body|faint|on-accent/.test(name)) return "color";
  if (/^-?[\d.]+(px|rem|em)$|^clamp/.test(value)) return "dimension";
  return undefined;
}
function dtcg() {
  const all = { light: {}, dark: {} };
  for (const theme of Object.keys(THEMES)) for (const site of Object.keys(SHEETS)) {
    for (const [k, v] of Object.entries(found[site][theme])) {
      all[theme][k] ??= { value: v, in: [] };
      all[theme][k].in.push(site);
    }
  }
  const group = (theme) => {
    const out = {};
    for (const k of Object.keys(all[theme]).sort()) {
      const { value, in: where } = all[theme][k];
      const t = typeOf(k, value);
      const plain = /^#[0-9a-f]{3,8}$/i.test(value) || /^[\d.]+(px|s|ms)$/.test(value);
      const v = t === "dimension" && /^[\d.]+px$/.test(value) ? { value: Number(value.slice(0, -2)), unit: "px" }
        : t === "duration" && /^[\d.]+s$/.test(value) ? { value: Number(value.slice(0, -1)) * 1000, unit: "ms" }
        : t === "cubicBezier" ? value.match(/[-\d.]+/g).map(Number)
        : value;
      out[k.slice(2)] = {
        ...(t ? { $type: t } : {}),
        $value: v,
        ...(plain && t !== "dimension" && t !== "duration" ? {} : { $extensions: { "in.myvedaverse.css": value } }),
        ...(where.length < 2 ? { $description: `Declared in the ${where[0]} stylesheet only.` } : {}),
      };
    }
    return out;
  };
  return { $description: "Veda Verse design tokens, generated from the stylesheets by scripts/check-design.mjs. Edit the CSS, then run it with --write.", light: group("light"), dark: group("dark") };
}
const json = JSON.stringify(dtcg(), null, 2) + "\n";
const TOKENS = "design/tokens.json";
if (process.argv.includes("--write")) writeFileSync(join(ROOT, TOKENS), json);
else {
  let current = "";
  try { current = read(TOKENS); } catch { /* missing counts as stale */ }
  if (current !== json) failures.push(`${TOKENS} is out of date with the stylesheets. Run: node scripts/check-design.mjs --write`);
}

// ---- 3. Retired words ----
// Each is a phrase the interface no longer uses, and what to say instead.
const RETIRED = [
  [/\bthe classics\b/i, "the classical texts"],
  [/\bold texts\b/i, "the classical texts"],
];
function walk(dir, files = []) {
  for (const name of readdirSync(join(ROOT, dir))) {
    const p = join(dir, name);
    if (statSync(join(ROOT, p)).isDirectory()) walk(p, files);
    else if ([".tsx", ".ts"].includes(extname(p))) files.push(p);
  }
  return files;
}
const stripComments = src => src.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, " ")).replace(/(^|[^:"'`])\/\/.*$/gm, (m, a) => a + " ".repeat(m.length - a.length));
for (const file of ["app", "components", "content/landing.ts", "content/nav.ts"].flatMap(d => d.endsWith(".ts") ? [d] : walk(d))) {
  const lines = stripComments(read(file)).split("\n");
  lines.forEach((line, i) => {
    for (const [re, instead] of RETIRED) if (re.test(line)) failures.push(`${file}:${i + 1} uses "${line.match(re)[0]}"; say "${instead}".`);
  });
}

// ---- 4. Content date ----
{
  const declared = read("content/learn/index.ts").match(/CONTENT_UPDATED = "(\d{4}-\d{2}-\d{2})"/)?.[1];
  let last = "";
  // A shallow clone (as on a deploy host) shows its one commit as touching every
  // file, which would give a false date, so only a full history is trusted.
  const git = args => execFileSync("git", args, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  try { if (git(["rev-parse", "--is-shallow-repository"]) === "false") last = git(["log", "-1", "--format=%cs", "--", "content/learn/units"]); } catch { /* no git here: skip */ }
  if (!declared) failures.push("content/learn/index.ts: CONTENT_UPDATED is missing or not a YYYY-MM-DD date.");
  else if (/^\d{4}-\d{2}-\d{2}$/.test(last) && last > declared) failures.push(`Chapter text was last committed on ${last}, but CONTENT_UPDATED says ${declared}: set it to ${last} in content/learn/index.ts.`);
}

// ---- 5. Atomic levels ----
{
  const LEVELS = ["behaviour", "atom", "molecule", "organism", "template"];
  const inv = JSON.parse(read("design/components.json"));
  const level = new Map();
  for (const l of LEVELS) for (const f of inv[l] ?? []) {
    if (level.has(f)) failures.push(`design/components.json lists ${f} twice.`);
    level.set(f, LEVELS.indexOf(l));
  }
  const files = walk("components").filter(f => f.endsWith(".tsx")).map(f => f.slice("components/".length));
  for (const f of files) if (!level.has(f)) failures.push(`components/${f} has no level in design/components.json.`);
  for (const f of level.keys()) if (!files.includes(f)) failures.push(`design/components.json lists ${f}, which is not in components/.`);
  // A child is a component file this one imports and renders as <Name.
  const resolve = (from, spec) => {
    let p = spec.startsWith("@/components/") ? spec.slice("@/components/".length)
      : spec.startsWith(".") ? join(from, "..", spec).replace(/\\/g, "/") : null;
    return p && files.includes(`${p}.tsx`) ? `${p}.tsx` : null;
  };
  for (const f of files) {
    if (!level.has(f)) continue;
    const src = stripComments(read(`components/${f}`));
    for (const m of src.matchAll(/import\s+(?!type\b)([^;]*?)\s+from\s+"([^"]+)"/g)) {
      const child = resolve(f, m[2]);
      if (!child || !level.has(child) || level.get(child) === 0) continue;
      const names = m[1].replace(/[{}]/g, ",").split(",").map(x => x.trim().split(/\s+as\s+/).pop()).filter(x => /^[A-Z]/.test(x ?? ""));
      if (!names.some(n => new RegExp(`<${n}[\\s/>.]`).test(src))) continue;
      if (level.get(child) > level.get(f)) failures.push(`components/${f} (${LEVELS[level.get(f)]}) renders ${child} (${LEVELS[level.get(child)]}); move one of them in design/components.json, or split the component.`);
    }
  }
}

if (failures.length) {
  console.error(`Design check failed (${failures.length}):\n- ${failures.join("\n- ")}`);
  process.exit(1);
}
console.log(`Design check passed: ${Object.keys(found.learning.light).length + Object.keys(found.community.light).length} light and ${Object.keys(found.learning.dark).length + Object.keys(found.community.dark).length} dark token declarations agree, tokens.json is current, no retired words, the content date is current, and every component keeps its atomic level.`);
