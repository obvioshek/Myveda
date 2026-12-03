// The learning content, joined across units. Each unit lives in units/unit-N
// (chapters, glossary and guided lessons); this module puts them together for
// the pages, adds what pages need (reading time, unit names on chapters, chapter
// names on glossary terms) and checks the whole set when the site is built.
//
// Concept text is trusted HTML from the units' chapters.json (paragraphs,
// tables, lists, formulas and small SVG figures); nothing user-supplied reaches
// it. Every passage is marked either "documented" (it exists in a named text and
// the modern concept is a fair reading of it) or "view" (an interpretive
// parallel, offered for reflection). Keep that distinction when adding to it.

import { lessonProblems, type Lesson } from "./lesson-kit";
import { UNNAMED_TERMS } from "./glossary-review";
import { pendingUnitsLabel } from "./pending";
import { typesetDeep } from "./typeset";
import type { Chapter, Term, Unit } from "./types";
import { UNIT_SOURCES } from "./units";

export type { Block, Chapter, GroupInfo, Kind, Pairing, Term, Unit } from "./types";
export type { Check, Lesson, LensNote } from "./lesson-kit";

// How references are numbered, for the texts whose numbering needs saying.
const REF_STYLE: [string, string][] = [
  ["arthashastra", "Arthaśāstra references follow Kangle’s critical edition"],
  ["bhagavad-gita", "Bhagavad Gītā references are chapter.verse"],
  ["tirukkural", "Tirukkuṟaḷ references are couplet numbers"],
];

/**
 * The note on translations and references. Given the texts a chapter quotes,
 * it explains the numbering of those texts only, so a chapter that quotes the
 * Ṛgveda does not explain how the Arthaśāstra is cited (principle 19,
 * coherence). With no list it covers every text, for pages about all of them.
 */
export function translationNote(ids?: string[]): string {
  const styles = REF_STYLE.filter(([id]) => !ids || ids.includes(id)).map(([, s]) => s);
  return [
    "Translations are paraphrases.",
    styles.length ? `${styles.join("; ")}.` : "",
    "Check each reference against your own edition before quoting it in submitted work.",
  ].filter(Boolean).join(" ");
}

// How passages are marked, shown on every chapter.
export const HOW = {
  documented: "The passage exists in a named text, and the modern concept is a fair reading of what it says.",
  view: "An interpretive parallel. The text does not discuss the modern concept; the link is a reading offered for reflection, not a claim about what the authors meant.",
  translations: translationNote(),
};

// The date chapter text last changed. Every chapter's "Cite this" and the
// sitemap's last-modified date show it, so bump it in the same commit as any
// change under content/learn/units. scripts/check-design.mjs fails the deploy
// when the units were committed later than this date.
export const CONTENT_UPDATED = "2026-12-03";

export const LEARN_PATH = "/learn";
export const GLOSSARY_PATH = "/learn/glossary";
export const REVISION_PATH = "/learn/revision";
// One revision page per unit; a chapter's sheet is the #rv-<slug> section on it.
export const revisionPath = (unitId: string) => `${REVISION_PATH}/${unitId}`;
export const PRACTICE_PATH = "/learn/practice";
export const FORMULAS_PATH = "/learn/formulas";
export const PLAN_PATH = "/learn/plan";
export const TRANSFER_PATH = "/learn/transfer";
export const PROGRESS_PATH = "/learn/progress";
export const START_WALK_PATH = "/learn/start";
export const chapterPath = (slug: string) => `/learn/${slug}`;

// Words in a chapter, for a reading-time estimate at about 200 words a minute.
const words = (s: string) => s.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
function minutesFor(c: { blocks: { html: string }[]; pairings: { text: string[]; quote: string | null }[] }, lessons: Lesson[] | undefined) {
  let n = c.blocks.reduce((a, b) => a + words(b.html), 0);
  n += c.pairings.reduce((a, p) => a + words(p.text.join(" ")) + words(p.quote ?? ""), 0);
  for (const l of lessons ?? []) n += words([l.lead, l.before.q, ...l.check.map(k => k.q), ...l.summary.points].join(" "));
  return Math.max(1, Math.round(n / 200));
}

const LESSONS = new Map<string, Lesson[]>();
const chapters: Chapter[] = [];
const terms: Term[] = [];
const units: Unit[] = [];

// Everything readers see is typeset on the way in (typographic quotes; see
// typeset.ts), so chapters written at different times read as one hand. Ids,
// slugs and the like are left alone, and a question keeps its first wording
// as `k`, which its place in the review list is worked out from.
const KEEP = new Set(["id", "slug", "group", "kind", "blockId", "key", "letter", "k"]);
function typesetLessons(lessons: Lesson[]): Lesson[] {
  return lessons.map(l => {
    const t = typesetDeep(l, KEEP);
    return { ...t, check: t.check.map((c, i) => (c.q === l.check[i].q ? c : { ...c, k: l.check[i].q })) };
  });
}

for (const src of UNIT_SOURCES) {
  const u = { ...typesetDeep({ ...src, lessons: {} }, KEEP), lessons: Object.fromEntries(Object.entries(src.lessons).map(([slug, ls]) => [slug, typesetLessons(ls)])) };
  const list: Chapter[] = u.chapters.map(c => {
    const lessons = u.lessons[c.slug];
    if (lessons) LESSONS.set(c.slug, lessons);
    return { ...c, unit: u.id, unitN: u.n, unitShort: u.short, total: u.chapters.length, minutes: minutesFor(c, lessons) };
  });
  chapters.push(...list);
  for (const t of u.glossary) {
    const c = list.find(x => x.n === t.chapter);
    terms.push({ ...t, unit: u.id, unitN: u.n, chapterSlug: c?.slug ?? "", chapterTitle: c?.title ?? "" });
  }
  units.push({
    id: u.id, n: u.n, title: u.title, short: u.short, blurb: u.blurb, groups: u.groups, textsUsed: u.textsUsed,
    chapters: list,
    terms: u.glossary.length,
    concepts: list.reduce((a, c) => a + c.blocks.length, 0),
  });
}

export const UNITS = units;
export const CHAPTERS = chapters;
export const GLOSSARY = [...terms].sort((a, b) => a.letter.localeCompare(b.letter) || a.term.localeCompare(b.term, "en", { sensitivity: "base" }));

// "Units 3 and 5 are being written", or null when no unit number is missing.
export const pendingUnits = () => pendingUnitsLabel(UNITS.map(u => u.n));

export const unitById = (id: string) => UNITS.find(u => u.id === id);
export const chapterBySlug = (slug: string) => CHAPTERS.find(c => c.slug === slug);
export const lessonsFor = (slug: string): Lesson[] | null => LESSONS.get(slug) ?? null;
export const termsForChapter = (slug: string) => GLOSSARY.filter(t => t.chapterSlug === slug);

// Previous and next chapter within the same unit.
export const neighbours = (c: Chapter) => {
  const list = unitById(c.unit)?.chapters ?? [];
  return { prev: list.find(x => x.n === c.n - 1) ?? null, next: list.find(x => x.n === c.n + 1) ?? null };
};

// The lesson that sets out a chapter's passage, for linking straight to it.
export function passageHref(slug: string, pairing: number) {
  const lesson = lessonsFor(slug)?.find(l => l.lens.some(n => n.pairing === pairing));
  return lesson ? `${chapterPath(slug)}#${lesson.blockId}` : chapterPath(slug);
}

export function evidence(c: Chapter) {
  const documented = c.pairings.filter(p => p.kind === "documented").length;
  return { documented, view: c.pairings.length - documented, total: c.pairings.length };
}

// The ids progress is kept under: one per concept, "<chapter slug>#<block id>".
export const conceptIds = (c: Chapter) => c.blocks.map(b => `${c.slug}#${b.id}`);

// Chapter numbers in Devanagari, matching the numerals used on the home page.
export const deva = (n: number) => String(n).replace(/\d/g, d => "०१२३४५६७८९"[Number(d)]);

// The page title: a descriptive form when it fits in about 65 characters,
// otherwise the chapter name alone. A chapter with no classical passage doesn't
// claim to be explained with classical texts.
export function chapterTitle(c: Chapter) {
  if (c.pairings.length === 0) return `${c.title} · Veda Verse`;
  const long = `${c.title}, explained with classical texts · Veda Verse`;
  return long.length <= 65 ? long : `${c.title} · Veda Verse`;
}

// ---------- Checks, run once when the site is built ----------
// A slip in the data (two chapters at one address, a glossary term pointing at a
// missing chapter, a lesson that doesn't match its chapter) fails the build
// instead of publishing a broken page.
const RESERVED = new Set(["glossary", "revision", "practice", "formulas", "plan", "transfer", "progress", "start", "texts", "reading-guide", "corrections", "quiz", "apply", "check", "map", "weekly"]);

// The text is rendered as HTML, so it may only use markup for formatting:
// nothing that runs code or loads something from elsewhere.
const UNSAFE = [
  [/<\s*\/?\s*(script|iframe|object|embed|style|link|meta|base|form|input|button|textarea|frame|frameset)\b/i, "a disallowed tag"],
  [/\son[a-z]+\s*=/i, "an event-handler attribute"],
  [/(href|src|xlink:href|action)\s*=\s*["']?\s*(javascript|data|vbscript):/i, "a script or data URL"],
] as const;
// The content holds what a thing is, not how it looks (principle 35): no inline
// styles, and no runs of non-breaking spaces standing in for layout. Two formulas
// are two lines, so the formula sheet can list them apart.
const PRESENTATION = [
  [/\sstyle\s*=/i, "a style attribute"],
  [/&nbsp;|\u00a0{2,}/, "spacing made of non-breaking spaces"],
  // House style (README, "Editorial standards"): say "for example" or "that is".
  [/\b(e\.g\.|i\.e\.|etc\.)/i, "a Latin abbreviation (e.g., i.e., etc.)"],
] as const;
function strings(v: unknown, out: string[] = []): string[] {
  if (typeof v === "string") out.push(v);
  else if (Array.isArray(v)) for (const x of v) strings(x, out);
  else if (v && typeof v === "object") for (const x of Object.values(v)) strings(x, out);
  return out;
}
function unsafe(where: string, value: unknown, out: string[]) {
  for (const text of strings(value)) {
    for (const [re, what] of UNSAFE) if (re.test(text)) out.push(`${where} contains ${what}: ${text.slice(0, 80)}`);
    for (const [re, what] of PRESENTATION) if (re.test(text)) out.push(`${where} contains ${what}: ${text.slice(0, 80)}`);
  }
}

// A glossary term is named in the chapter it belongs to, by its name, its
// abbreviation or one of its aliases (principle 36). Terms that are not yet are
// listed in glossary-review.ts, a queue for the editor: a new term must be named
// in its chapter, and a term that now is named must leave the queue, so the list
// only shrinks.
const norm = (s: string) => ` ${s.toLowerCase().replace(/<[^>]+>/g, " ").replace(/&amp;|&/g, " and ").replace(/[’'`]s\b/g, "").replace(/[‐‑–—-]/g, " ").replace(/[^a-z0-9 ]/g, " ").replace(/\b(\w+?)s\b/g, "$1").replace(/\s+/g, " ").trim()} `;
export function unnamedTerms(): string[] {
  const text = new Map(CHAPTERS.map(c => [c.slug, norm([c.title, ...c.blocks.map(b => `${b.title ?? ""} ${b.html}`), ...c.pairings.flatMap(p => p.text)].join(" "))]));
  return GLOSSARY.filter(t => {
    const names = [t.term.replace(/\s*\(.*?\)/g, ""), ...(t.term.match(/\(([^)]*)\)/)?.slice(1) ?? []), ...(t.aliases ?? [])];
    const body = text.get(t.chapterSlug) ?? "";
    return !names.some(n => norm(n).trim() && body.includes(norm(n)));
  }).map(t => t.id);
}

function problems(): string[] {
  const out: string[] = [];
  const seen = (label: string, values: string[]) => {
    const s = new Set<string>();
    for (const v of values) { if (s.has(v)) out.push(`${label} "${v}" is used twice`); s.add(v); }
  };
  seen("unit id", UNIT_SOURCES.map(u => u.id));
  seen("unit number", UNIT_SOURCES.map(u => String(u.n)));
  seen("chapter slug", CHAPTERS.map(c => c.slug));
  seen("glossary id", GLOSSARY.map(t => t.id));
  for (const c of CHAPTERS) if (RESERVED.has(c.slug)) out.push(`chapter slug "${c.slug}" is reserved`);
  for (const u of UNIT_SOURCES) {
    const keys = new Set(u.groups.map(g => g.key));
    u.chapters.forEach((c, i) => { if (c.n !== i + 1) out.push(`${u.id}: chapter ${c.slug} is numbered ${c.n}, expected ${i + 1}`); });
    for (const c of u.chapters) {
      for (const p of c.pairings) if (p.kind !== "documented" && p.kind !== "view") out.push(`${u.id}/${c.slug}: a passage has unknown kind "${p.kind}"`);
      if (!keys.has(c.group)) out.push(`${u.id}: chapter ${c.slug} is in unknown group "${c.group}"`);
      seen(`${u.id}: block id in ${c.slug}`, c.blocks.map(b => b.id));
      const lessons = u.lessons[c.slug];
      if (lessons) for (const p of lessonProblems(c.blocks, c.pairings.length, lessons)) out.push(`${u.id}/${c.slug}: ${p}`);
      unsafe(`${u.id}/${c.slug}`, [c.blocks, c.pairings, lessons], out);
    }
    for (const slug of Object.keys(u.lessons)) if (!u.chapters.some(c => c.slug === slug)) out.push(`${u.id}: lessons for unknown chapter ${slug}`);
    for (const t of u.glossary) if (!u.chapters.some(c => c.n === t.chapter)) out.push(`${u.id}: term "${t.term}" points at missing chapter ${t.chapter}`);
    unsafe(`${u.id} glossary`, u.glossary, out);
  }
  const unnamed = new Set(unnamedTerms());
  for (const id of unnamed) if (!UNNAMED_TERMS.has(id)) out.push(`glossary term ${id} is not named in its chapter: use its name there, or give it an alias the chapter uses`);
  for (const id of UNNAMED_TERMS) if (!unnamed.has(id)) out.push(`glossary term ${id} is now named in its chapter (or gone): take it off glossary-review.ts`);
  return out;
}
const found = problems();
if (found.length) throw new Error(`Learning content has problems:\n- ${found.join("\n- ")}`);
