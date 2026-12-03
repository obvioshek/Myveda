// Keeps the design system and the house vocabulary from drifting, and runs
// before every deploy (package.json, "vercel-build"). Seven checks:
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
// 6. Timings come from tokens. A transition or animation in any stylesheet
//    must not write out a duration that a timing token (--t-press, --t-hover,
//    --t-move, --t-enter) already names: it uses the token, so the site's one
//    set of timings can change in one place.
// 7. The component catalogue is current. design/components.md lists every
//    component by level, with what it is (from the comment above it), what it
//    takes and where it is used, so a designer or developer can find a piece
//    before building it again. Every component needs that comment. `--write`
//    regenerates the catalogue along with tokens.json.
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
// The tokens in the Design Tokens Format Module 2025.10 and its Color Module.
// Sizes, timings, curves and type families are the same in both themes and go
// in "base"; colours and shadows go in "light" and "dark", each complete, so a
// tool can take one theme whole. Colours are srgb objects with a hex fallback.
// A colour the CSS mixes with transparent is that colour with an alpha, and a
// colour that is only another token is a reference to it. The format has no
// fluid size, so a clamp() is kept, as the CSS says it, in the root
// $extensions rather than given a false single value. $extensions on a token
// keeps the CSS it came from wherever the value had to be translated.
function typeOf(name, value) {
  if (name.startsWith("--fs-")) return "dimension";
  if (/^--(t|ease)(-|$)/.test(name)) return /^cubic-bezier/.test(value) ? "cubicBezier" : "duration";
  if (name.startsWith("--font")) return "fontFamily";
  if (/shadow|sheet/.test(name)) return "shadow";
  if (/^#|^rgb|^color-mix|^var\(--color|^var\(--on/.test(value) || /color|accent|scrim|soft|body|faint|on-accent/.test(name)) return "color";
  if (/^-?[\d.]+(px|rem|em)$|^clamp/.test(value)) return "dimension";
  return undefined;
}
const round = n => Math.round(n * 10000) / 10000;
const hex2 = n => Math.round(n * 255).toString(16).padStart(2, "0");
function srgb(r, g, b, alpha = 1) {
  const c = [r, g, b].map(x => round(x / 255));
  return { colorSpace: "srgb", components: c, ...(alpha < 1 ? { alpha: round(alpha) } : {}), hex: `#${c.map(hex2).join("")}` };
}
function px(v) {
  const m = String(v).match(/^(-?[\d.]+)(px)?$/);
  if (!m) throw new Error(`not a pixel length: ${v}`);
  return { value: Number(m[1]), unit: "px" };
}
function dtcg() {
  const all = { light: {}, dark: {} };
  for (const theme of Object.keys(THEMES)) for (const site of Object.keys(SHEETS)) {
    for (const [k, v] of Object.entries(found[site][theme])) {
      all[theme][k] ??= { value: v, in: [] };
      all[theme][k].in.push(site);
    }
  }
  // A token's CSS in a theme: the dark sheet's if it declares one, else light's.
  const css = (theme, k) => (all[theme][k] ?? all.light[k])?.value;
  function color(theme, v, seen = []) {
    v = v.trim();
    let m;
    if ((m = v.match(/^var\((--[\w-]+)\)$/))) {
      if (seen.includes(m[1]) || !css(theme, m[1])) throw new Error(`cannot resolve ${v}`);
      return color(theme, css(theme, m[1]), [...seen, m[1]]);
    }
    if ((m = v.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i))) {
      const h = m[1].length === 3 ? [...m[1]].map(x => x + x).join("") : m[1];
      return srgb(...[0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)));
    }
    if ((m = v.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*(?:[/,]\s*([\d.]+)(%?))?\s*\)$/))) {
      const a = m[4] === undefined ? 1 : Number(m[4]) / (m[5] ? 100 : 1);
      return srgb(Number(m[1]), Number(m[2]), Number(m[3]), a);
    }
    if ((m = v.match(/^color-mix\(in srgb,\s*(.+?)\s+([\d.]+)%,\s*transparent\)$/))) {
      const base = color(theme, m[1], seen);
      return srgb(...base.components.map(x => x * 255), (base.alpha ?? 1) * Number(m[2]) / 100);
    }
    if (v === "white") return srgb(255, 255, 255);
    if (v === "black") return srgb(0, 0, 0);
    throw new Error(`cannot translate colour ${v}`);
  }
  function shadow(theme, v) {
    const m = v.match(/^(-?[\d.]+(?:px)?)\s+(-?[\d.]+(?:px)?)\s+([\d.]+(?:px)?)(?:\s+(-?[\d.]+(?:px)?))?\s+(.+)$/);
    if (!m) throw new Error(`cannot translate shadow ${v}`);
    return { color: color(theme, m[5]), offsetX: px(m[1]), offsetY: px(m[2]), blur: px(m[3]), spread: px(m[4] ?? "0") };
  }
  const unexpressed = {};
  const token = (theme, k) => {
    const value = css(theme, k);
    const where = (all[theme][k] ?? all.light[k]).in;
    const t = typeOf(k, value);
    if (!t) throw new Error(`no type for ${k}`);
    let v, translated = true, note;
    const ref = value.match(/^var\(--([\w-]+)\)$/);
    if (t === "color" && ref) v = `{${theme}.${ref[1]}}`;
    else if (t === "color") {
      v = color(theme, value);
      translated = !/^#[0-9a-f]{6}$/i.test(value);
      const mix = value.match(/^color-mix\(in srgb,\s*var\((--[\w-]+)\)\s+([\d.]+)%/);
      if (mix) note = `${mix[1]} at ${mix[2]}% opacity.`;
    }
    else if (t === "shadow") v = shadow(theme, value);
    else if (t === "dimension") { v = px(value); translated = false; }
    else if (t === "duration") {
      const d = value.match(/^([\d.]+)(m?s)$/);
      v = { value: round(Number(d[1]) * (d[2] === "s" ? 1000 : 1)), unit: "ms" };
      translated = false;
    }
    else if (t === "cubicBezier") v = value.match(/\(([^)]*)\)/)[1].split(",").map(Number);
    else if (t === "fontFamily") v = value.split(",").map(x => x.trim().replace(/^"|"$/g, ""));
    const desc = [note, where.length < 2 ? `Declared in the ${where[0]} stylesheet only.` : ""].filter(Boolean).join(" ");
    return { $type: t, $value: v, ...(translated ? { $extensions: { "in.myvedaverse.css": value } } : {}), ...(desc ? { $description: desc } : {}) };
  };
  const out = { base: {}, light: {}, dark: {} };
  for (const k of Object.keys(all.light).sort()) {
    const t = typeOf(k, all.light[k].value);
    if (/^clamp\(/.test(all.light[k].value)) { unexpressed[k.slice(2)] = all.light[k].value; continue; }
    if (t === "color" || t === "shadow") for (const theme of ["light", "dark"]) out[theme][k.slice(2)] = token(theme, k);
    else out.base[k.slice(2)] = token("light", k);
  }
  for (const k of Object.keys(all.dark)) if (!(k in all.light)) throw new Error(`${k} is declared for the dark theme only`);
  return {
    $description: "Veda Verse design tokens in the Design Tokens Format Module 2025.10, generated from the stylesheets by scripts/check-design.mjs. Edit the CSS, then run it with --write. base holds what both themes share; light and dark each hold every colour and shadow.",
    $extensions: { "in.myvedaverse.fluid": unexpressed },
    ...out,
  };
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

// ---- 6. Timings ----
{
  const ms = v => { const m = String(v).match(/^(\d*\.?\d+)(m?s)$/); return m ? Number(m[1]) * (m[2] === "s" ? 1000 : 1) : null; };
  const named = new Map(Object.entries(found.learning.light).filter(([k]) => /^--t-/.test(k)).map(([k, v]) => [ms(v), k]));
  const cssFiles = (function list(dir, out = []) {
    for (const name of readdirSync(join(ROOT, dir))) {
      const p = join(dir, name);
      if (statSync(join(ROOT, p)).isDirectory()) list(p, out); else if (p.endsWith(".css")) out.push(p);
    }
    return out;
  })("app");
  for (const file of cssFiles) {
    const src = read(file).replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, " "));
    for (const m of src.matchAll(/(?<![\w-])(?:transition|animation)(?:-duration|-delay)?\s*:([^;{}]*);/g)) {
      for (const d of m[1].matchAll(/(?<![\w.-])(\d*\.?\d+m?s)(?![\w])/g)) {
        const k = named.get(ms(d[1]));
        if (k) failures.push(`${file}:${src.slice(0, m.index).split("\n").length} writes ${d[1]}; use var(${k}).`);
      }
    }
  }
}

// ---- 7. Component catalogue ----
{
  const LEVELS = ["atom", "molecule", "organism", "template", "behaviour"];
  const inv = JSON.parse(read("design/components.json"));
  const srcFiles = ["app", "components"].flatMap(d => walk(d));
  // Who imports each component: routes in app/, other components in components/.
  const users = new Map();
  for (const f of srcFiles) {
    for (const m of read(f).matchAll(/from\s+"([^"]+)"/g)) {
      const spec = m[1];
      const target = spec.startsWith("@/components/") ? spec.slice("@/components/".length)
        : spec.startsWith(".") && f.startsWith("components/") ? join(f.slice("components/".length), "..", spec).replace(/\\/g, "/") : null;
      if (!target) continue;
      const key = `${target}.tsx`;
      if (!users.has(key)) users.set(key, new Set());
      users.get(key).add(f);
    }
  }
  // What it is: the first comment block at the top level of the file, before its
  // main export (the default export, or else the first exported component).
  const describe = (file, src) => {
    const lines = src.split("\n");
    let at = lines.findIndex(l => /^export default /.test(l));
    if (at < 0) at = lines.findIndex(l => /^export (async )?function [A-Z]/.test(l));
    const start = lines.findIndex((l, i) => i < at && /^(\/\/|\/\*)/.test(l));
    const block = [];
    for (let i = start; start >= 0 && i < at && /^(\/\/|\/\*|\s*\*)/.test(lines[i]); i++) block.push(lines[i]);
    const text = block.join(" ").replace(/\/\*\*?|\*\/|^\s*\*|\/\/|\s\*\s/g, " ").replace(/\s+/g, " ").trim();
    if (!text) { failures.push(`components/${file} has no comment saying what it is; add one above its export (design/components.md is built from it).`); return ""; }
    const first = text.match(/^.*?\.(?=\s+[A-Z("“]|$)/)?.[0] ?? text;
    return first.replace(/\|/g, "\\|");
  };
  const takes = src => {
    const d = src.match(/export default (?:async )?function \w*\s*\(\s*\{([^}]*)\}/);
    if (d) return d[1].split(",").map(x => x.trim().split(/[\s:=]/)[0]).filter(Boolean).map(x => `\`${x}\``).join(", ") || "nothing";
    if (/export default (?:async )?function \w*\s*\(\s*\)/.test(src)) return "nothing";
    if (/export default (?:async )?function \w*\s*\(\s*\w+/.test(src)) return "its props";
    const named = [...src.matchAll(/^export (?:async )?function ([A-Z]\w*)/gm)].map(m => m[1]);
    return named.length ? `exports ${named.map(n => `\`${n}\``).join(", ")}` : "";
  };
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
  const rows = LEVELS.map(l => {
    const list = (inv[l] ?? []).slice().sort((a, b) => a.split("/").pop().localeCompare(b.split("/").pop()));
    const body = list.map(f => {
      const src = read(`components/${f}`);
      const by = [...(users.get(f) ?? [])].filter(u => u !== `components/${f}`);
      const routes = by.filter(u => u.startsWith("app/")).length;
      const comps = by.filter(u => u.startsWith("components/")).map(u => u.slice("components/".length, -4).split("/").pop()).sort();
      const usedBy = [routes ? plural(routes, "route") : "", comps.length ? comps.join(", ") : ""].filter(Boolean).join("; ") || "not imported";
      return `| \`${f.slice(0, -4)}\` | ${describe(f, src)} | ${takes(src)} | ${usedBy} |`;
    });
    return [`## ${l[0].toUpperCase() + l.slice(1)}s (${list.length})`, "", "| Component | What it is | Takes | Used by |", "|---|---|---|---|", ...body, ""].join("\n");
  });
  const md = [
    "# Component catalogue",
    "",
    "Generated by scripts/check-design.mjs from design/components.json and the comment above each component. Do not edit by hand: edit the comment, then run `node scripts/check-design.mjs --write`.",
    "",
    "Levels follow Brad Frost's atomic design (Atomic Design, chapter 2): atoms cannot be broken down further, molecules do one job, organisms are sections, templates place them on a page. Behaviour components add behaviour, not something to read. Paths are under components/. \"Takes\" is what the main component is given; \"Used by\" counts the routes in app/ and names the components that import it.",
    "",
    ...rows,
  ].join("\n");
  const CAT = "design/components.md";
  if (process.argv.includes("--write")) writeFileSync(join(ROOT, CAT), md);
  else {
    let current = "";
    try { current = read(CAT); } catch { /* missing counts as stale */ }
    if (current !== md) failures.push(`${CAT} is out of date with the components. Run: node scripts/check-design.mjs --write`);
  }
}

if (failures.length) {
  console.error(`Design check failed (${failures.length}):\n- ${failures.join("\n- ")}`);
  process.exit(1);
}
console.log(`Design check passed: ${Object.keys(found.learning.light).length + Object.keys(found.community.light).length} light and ${Object.keys(found.learning.dark).length + Object.keys(found.community.dark).length} dark token declarations agree, tokens.json is current, no retired words, the content date is current, every component keeps its atomic level, timings use their tokens, and the component catalogue is current.`);
