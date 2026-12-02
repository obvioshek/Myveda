import { UNITS, chapterPath, conceptIds } from "./index";
import type { MenuUnit } from "@/components/learn/ChapterPanel";

// What the header's chapter menu shows: short titles, groups and the concept
// ids that progress is counted from. It is served as a static file
// (/learn/chapters.json) that the menu fetches the first time a reader reaches
// for it, so the list of all 119 chapters isn't sent with every page. Phones
// never fetch it: on narrow screens "Chapters" is a plain link.
export const MENU_PATH = "/learn/chapters.json";

export const MENU: MenuUnit[] = UNITS.map(u => ({
  id: u.id, n: u.n, short: u.short,
  groups: u.groups.map(g => ({ key: g.key, label: g.label })),
  chapters: u.chapters.map(c => ({ slug: c.slug, href: chapterPath(c.slug), n: c.n, title: c.short ?? c.title, group: c.group, ids: conceptIds(c) })),
}));
