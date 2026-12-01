// How the site search ranks what it finds (components/learn/SiteSearch.tsx).
// Kept apart from the search box so it has no React in it and can be tried
// on its own.
//
// A query is split into words. Small words that carry no topic ("what is",
// "the", "of", "meaning") are set aside, unless they are all the query has.
// Each remaining word is matched against whole words of an entry, strongest
// first: its title and other names, then the key terms of a concept (the
// words set in bold on its page), then its line of context, then the rest of
// its text. A word matches another word when the two are the same, when one
// is the plural or a simple inflection of the other ("theories", "theory";
// "budgets", "budgeting"), when the query word is the start of it ("motiv",
// "elast"), or, for longer words, when it is off by one or two letters
// ("motivaton", "heirarchy"). Joined and split spellings meet ("breakeven",
// "break-even"), and initials stand for their words ("ipo", "npv").
//
// Entries that match every word come first. If none does, entries that match
// all but one are shown, so one stray word does not empty the list. Among
// equals, a title that holds the whole query as a phrase, or starts with it,
// wins, then shorter titles, then the kind of entry (a page or a chapter over
// a single passage).

import type { SearchEntry, SearchKind } from "./search";

const KIND: Record<SearchKind, number> = { page: 27, setting: 27, chapter: 24, text: 21, concept: 18, term: 15, passage: 9 };

const STOP = new Set(
  "a an the of in on at to for from by with and or is are was were be been being what whats which who whom how why when where does do did doing done "
    .concat("meaning means mean define defined definition definitions explain explained explanation describe concept concepts about between vs versus ")
    .concat("difference differences its it this that these those into as than me my i you your please tell give list")
    .split(" "),
);

/** Plain letters only, so "kautilya" finds Kauṭilya and "gita" finds Gītā. */
export const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

// Single letters stay: "Theory X", "Plan B".
const words = (s: string) => fold(s).split(/[^a-z0-9]+/).filter(Boolean);

/** A light English stem: enough to meet plurals and common endings. */
export function stem(w: string): string {
  if (w.length <= 3 || /\d/.test(w)) return w;
  if (w.endsWith("ies") && w.length > 4) return `${w.slice(0, -3)}y`;
  if (w.endsWith("sses")) return w.slice(0, -2);
  if (/(xes|ches|shes|zes)$/.test(w)) return w.slice(0, -2);
  if (w.endsWith("s") && !/(ss|us|is|ys)$/.test(w)) w = w.slice(0, -1);
  if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
  if (w.length > 4 && w.endsWith("ed") && !w.endsWith("eed")) return w.slice(0, -2);
  if (w.length > 5 && w.endsWith("ation")) return w.slice(0, -5);
  if (w.length > 4 && w.endsWith("al")) return w.slice(0, -2);
  if (w.length > 4 && w.endsWith("e")) return w.slice(0, -1);
  return w;
}

/** Whether a and b are within `max` edits of each other (insert, delete, swap a letter). */
function near(a: string, b: string, max: number): boolean {
  if (Math.abs(a.length - b.length) > max) return false;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let low = i;
    for (let j = 1; j <= b.length; j++) {
      const v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      cur.push(v);
      if (v < low) low = v;
    }
    if (low > max) return false;
    prev = cur;
  }
  return prev[b.length] <= max;
}

type Field = { words: string[]; stems: Set<string>; joined: Set<string> };

const field = (s: string): Field => {
  const ws = words(s);
  const joined = new Set<string>();
  for (let i = 0; i + 1 < ws.length; i++) joined.add(ws[i] + ws[i + 1]);
  return { words: ws, stems: new Set(ws.map(stem)), joined };
};

export type Prepared = SearchEntry & {
  ft: string;
  title: Field;
  alias: Field;
  key: Field;
  sub: Field;
  body: Field;
  initials: string;
};

/** Works out, once, what each entry is matched against. */
export function prepare(all: SearchEntry[]): Prepared[] {
  return all.map(e => {
    const title = field(e.t);
    // Initials of the title's topic words: "Initial Public Offering" is "ipo".
    const initials = title.words.filter(w => !STOP.has(w)).map(w => w[0]).join("");
    return { ...e, ft: fold(e.t), title, alias: field(e.a ?? ""), key: field(e.w ?? ""), sub: field(e.s), body: field(e.x), initials };
  });
}

/** How well one query word matches a field: 0 for not at all, up to 1. */
function matchIn(f: Field, tok: string, st: string, last: boolean): number {
  if (!f.words.length) return 0;
  if (f.stems.has(st)) return 1;
  if (f.joined.has(tok)) return 0.95;
  // The start of a word: always for the word being typed, and for others of
  // three letters or more.
  if ((last && tok.length >= 2) || tok.length >= 3) {
    for (const w of f.words) if (w.length > tok.length && w.startsWith(tok)) return tok.length >= 4 ? 0.85 : 0.75;
  }
  // "motivate" meets "motivation" through their shared stem.
  if (st.length >= 5) for (const w of f.words) if (w.startsWith(st)) return 0.85;
  if (tok.length >= 5) {
    const max = tok.length >= 8 ? 2 : 1;
    for (const w of f.words) if (w.length >= 4 && near(tok, w, max)) return 0.7;
  }
  return 0;
}

function score(r: Prepared, tok: string, last: boolean): number {
  const st = stem(tok);
  const t = matchIn(r.title, tok, st, last);
  if (t === 1) return 100;
  const a = matchIn(r.alias, tok, st, last);
  if (a === 1) return 95;
  if (tok.length >= 2 && tok.length <= 6 && r.initials === tok) return 95;
  const best = Math.max(t * 100, a * 95, matchIn(r.key, tok, st, last) * 70);
  if (best) return best;
  return Math.max(matchIn(r.sub, tok, st, last) * 30, matchIn(r.body, tok, st, last) * 18);
}

/** The best matches for a query, at most `limit`. */
export function rank(rows: Prepared[], query: string, limit = 10): Prepared[] {
  // "4 ps" is written "4Ps" on the site: a number and a short word after it
  // are read as one.
  const all = words(query).reduce<string[]>((out, w) => {
    const prev = out[out.length - 1];
    if (prev && /^\d+$/.test(prev) && /^[a-z]{1,3}$/.test(w)) out[out.length - 1] = prev + w;
    else out.push(w);
    return out;
  }, []);
  if (!all.length) return [];
  const topic = all.filter(w => !STOP.has(w));
  const tokens = topic.length ? topic : all;
  const lastTyped = !/\s$/.test(query);
  const phrase = tokens.join(" ");
  const need = tokens.length;
  // The query's words in any order, to meet "what is management" with the
  // concept titled "What management is".
  const asked = [...all].sort().join(" ");

  const full: [Prepared, number][] = [];
  const partial: [Prepared, number][] = [];
  for (const r of rows) {
    let total = 0;
    let hit = 0;
    for (let i = 0; i < tokens.length; i++) {
      const m = score(r, tokens[i], lastTyped && i === tokens.length - 1);
      if (m) { hit++; total += m; }
      // One word may be missed when there are several; a second miss, or a
      // miss in a one-word query, rules the entry out.
      else if (need === 1 || i + 1 - hit > 1) { total = -1; break; }
    }
    if (total <= 0) continue;
    const titleText = r.title.words.join(" ");
    if (titleText === phrase || (all.length > 1 && [...r.title.words].sort().join(" ") === asked)) total += 150;
    else if (titleText.startsWith(phrase)) total += 70;
    else if (need > 1 && titleText.includes(phrase)) total += 50;
    // Shorter titles first among equals: "Inflation" before "Running inflation".
    total += KIND[r.k] - Math.min(r.title.words.length, 12) * 2;
    (hit === need ? full : partial).push([r, total]);
  }
  const pick = full.length ? full : need > 1 ? partial : [];
  return pick.sort((a, b) => b[1] - a[1]).slice(0, limit).map(x => x[0]);
}
