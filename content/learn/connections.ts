// How chapters connect: which other chapters' ideas a chapter uses, and where
// its own ideas are used later. Worked out from the glossary terms each
// chapter's text links (term-links.ts): a chapter "uses ideas from" another when
// its text uses at least two of the other chapter's glossary terms. One shared
// term is too often a passing example (a kirana store) to mean much.
//
// Authors also name related chapters in the text, as links ("Pricing decisions
// (Unit 7) turns these numbers into pricing strategy."). Such a link always
// counts, and the sentence it sits in says how the two chapters relate: a
// labelled link, as in a concept map. A link in the text joins two chapters
// either way round, so the later chapter in the syllabus is taken to build on
// the earlier one.

import { CHAPTERS, GLOSSARY, GLOSSARY_PATH, chapterBySlug } from "./index";
import { linkTerms } from "./term-links";

export type Link = { slug: string; title: string; unitN: number; terms: string[]; why?: string };

const MIN_TERMS = 2;
const MAX_LINKS = 5;

let graph: Map<string, Map<string, Set<string>>> | null = null;

// chapter slug → (other chapter slug → ids of that chapter's terms it uses)
function build() {
  if (graph) return graph;
  const home = new Map(GLOSSARY.map(t => [t.id, t.chapterSlug]));
  graph = new Map();
  for (const c of CHAPTERS) {
    const uses = new Map<string, Set<string>>();
    for (const b of c.blocks) {
      for (const id of linkTerms(b.html, GLOSSARY, c.slug, b.title, x => `${GLOSSARY_PATH}#${x}`).ids) {
        const from = home.get(id);
        if (!from || from === c.slug) continue;
        if (!uses.has(from)) uses.set(from, new Set());
        uses.get(from)!.add(id);
      }
    }
    graph.set(c.slug, uses);
  }
  return graph;
}

let named: Map<string, Map<string, string>> | null = null;

const plain = (h: string) => h.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

// later chapter slug → (earlier chapter → the sentence the link sits in)
function authored() {
  if (named) return named;
  const at = new Map(CHAPTERS.map((c, i) => [c.slug, i]));
  const m2 = new Map<string, Map<string, string>>(CHAPTERS.map(c => [c.slug, new Map()]));
  const put = (a: string, b: string, why: string) => {
    if (!at.has(a) || !at.has(b)) return;
    const [later, earlier] = at.get(a)! > at.get(b)! ? [a, b] : [b, a];
    // The later chapter's own sentence says best how it builds on the earlier.
    if (!m2.get(later)!.has(earlier) || later === a) m2.get(later)!.set(earlier, why);
  };
  const found: [string, string, string][] = [];
  for (const c of CHAPTERS) {
    const out = new Map<string, string>();
    for (const b of c.blocks) {
      for (const p of b.html.match(/<p[^>]*>[\s\S]*?<\/p>/g) ?? []) {
        for (const m of p.matchAll(/<a class="xr" href="\/learn\/([a-z0-9-]+)[^"]*">([^<]+)<\/a>/g)) {
          if (m[1] === c.slug || out.has(m[1])) continue;
          const text = plain(p).replace(/^Links\.\s*/, "");
          const sentence = text.split(/(?<=[.;])\s+(?=[A-Z])/).find(x => x.includes(m[2])) ?? text;
          // Pointers such as "(Unit 7)" or "(this unit)" read wrongly away from
          // their chapter, and the map shows the unit anyway.
          out.set(m[1], sentence.replace(/\s*\((?:this unit|this chapter|(?:the )?next chapter|Unit \d+)\)/g, "").replace(/,\s*(?:this unit|this chapter|Unit \d+)\)/g, ")").replace(/\s+([,.;:])/g, "$1"));
        }
      }
    }
    for (const [to, why] of out) found.push([c.slug, to, why]);
  }
  for (const [a, b, why] of found) put(a, b, why);
  named = m2;
  return named;
}

const names = new Map(GLOSSARY.map(t => [t.id, t.term]));

// Links named in the text first, then those with the most shared terms.
function rank(pairs: [string, Set<string>][], why: (slug: string) => string | undefined) {
  return pairs
    .filter(([slug, ids]) => ids.size >= MIN_TERMS || why(slug))
    .sort((a, b) => Number(!!why(b[0])) - Number(!!why(a[0])) || b[1].size - a[1].size);
}

function toLink([slug, ids]: [string, Set<string>], why: string | undefined): Link {
  const c = chapterBySlug(slug)!;
  return { slug, title: c.short ?? c.title, unitN: c.unitN, terms: [...ids].map(id => names.get(id) ?? id), why };
}

// Every pair a chapter has: by shared terms, by a link in its text, or both.
function pairsFrom(slug: string): [string, Set<string>][] {
  const uses = new Map(build().get(slug) ?? []);
  for (const to of authored().get(slug)?.keys() ?? []) if (!uses.has(to)) uses.set(to, new Set());
  return [...uses];
}

function pairsInto(slug: string): [string, Set<string>][] {
  const pairs: [string, Set<string>][] = [];
  for (const c of CHAPTERS) {
    const hit = pairsFrom(c.slug).find(([to]) => to === slug);
    if (hit) pairs.push([c.slug, hit[1]]);
  }
  return pairs;
}

let shown: Set<string> | null = null;

// Which "from>to" relations the chapter pages show. Each page keeps its five
// strongest each way, and a relation either page keeps is shown on both, so
// that "uses ideas from" on one chapter always has its "ideas used in" on the
// other: a relation and its inverse are one fact, and a reader who follows it
// back should find it there.
function shownPairs() {
  if (shown) return shown;
  const s = new Set<string>();
  for (const c of CHAPTERS) {
    for (const [to] of rank(pairsFrom(c.slug), to => authored().get(c.slug)?.get(to)).slice(0, MAX_LINKS)) s.add(`${c.slug}>${to}`);
    for (const [from] of rank(pairsInto(c.slug), from => authored().get(from)?.get(c.slug)).slice(0, MAX_LINKS)) s.add(`${from}>${c.slug}`);
  }
  shown = s;
  return s;
}

/** Chapters whose ideas this one uses, most used first. */
export function usesIdeasFrom(slug: string): Link[] {
  const why = (to: string) => authored().get(slug)?.get(to);
  return rank(pairsFrom(slug), why).filter(([to]) => shownPairs().has(`${slug}>${to}`)).map(p => toLink(p, why(p[0])));
}

/** Chapters that use this one's ideas, most used first. */
export function ideasUsedIn(slug: string): Link[] {
  const why = (from: string) => authored().get(from)?.get(slug);
  return rank(pairsInto(slug), why).filter(([from]) => shownPairs().has(`${from}>${slug}`)).map(p => toLink(p, why(p[0])));
}

/** Every link between chapters, with how many of the other chapter's terms it uses, for the map. */
export type Connection = { from: string; to: string; n: number; terms: string[]; why?: string };

export function allConnections(): Connection[] {
  const out: Connection[] = [];
  for (const c of CHAPTERS) {
    for (const [to, ids] of pairsFrom(c.slug)) {
      const why = authored().get(c.slug)?.get(to);
      if (ids.size >= MIN_TERMS || why) out.push({ from: c.slug, to, n: ids.size, terms: [...ids].map(id => names.get(id) ?? id), why });
    }
  }
  return out;
}
