import { CHAPTERS, GLOSSARY_PATH, LEARN_PATH, REVISION_PATH, chapterPath } from "@/content/learn";
import { MENU_PATH } from "@/content/learn/menu";
import ChapterPanel from "./ChapterPanel";

const MORE = [
  { href: LEARN_PATH, label: "All chapters" },
  { href: GLOSSARY_PATH, label: "Glossary, A to Z" },
  { href: REVISION_PATH, label: "Revision sheets" },
];

// Every chapter's address, so the "Chapters" control can show that the reader
// is on a chapter before the menu's data has loaded.
const HREFS = CHAPTERS.map(c => chapterPath(c.slug)).join(" ");

// Every chapter, for the header: the wide-screen menu, which brings its own
// "Chapters" control (a link to the chapter index on narrow screens). The
// chapters themselves load when the menu is first reached for (see menu.ts).
export default function ChaptersMenu({ href = LEARN_PATH }: { href?: string }) {
  return <ChapterPanel src={MENU_PATH} hrefs={HREFS} href={href} more={MORE} />;
}
