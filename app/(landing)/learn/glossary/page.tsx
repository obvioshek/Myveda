import Link from "next/link";
import type { Metadata } from "next";
import PageShell from "@/components/landing/PageShell";
import GlossaryList, { type GlossaryChapter, type GlossaryItem } from "@/components/learn/GlossaryList";
import { GLOSSARY, GLOSSARY_PATH, PRACTICE_PATH, UNITS, chapterBySlug, chapterPath } from "@/content/learn";
import { HI_GLOSSARY_PATH } from "@/content/hi";
import { siteUrl } from "@/lib/site";
import { DEFAULT_OG_IMAGES } from "@/lib/meta";

const title = "Management glossary: economics, HR and finance terms · Veda Verse";
const description = `${GLOSSARY.length.toLocaleString("en-IN")} management, economics, HR, accounting and finance terms in plain words, from agency theory to WACC, each linked to the chapter that explains it.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: GLOSSARY_PATH, languages: { "en-IN": GLOSSARY_PATH, "hi-IN": HI_GLOSSARY_PATH } },
  openGraph: { images: DEFAULT_OG_IMAGES, title, description, url: GLOSSARY_PATH, siteName: "Veda Verse", locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function GlossaryPage() {
  const base = siteUrl();
  // Each chapter is sent once and each term points to it by position, since
  // 1,500 terms repeating their chapter's title and address made the page
  // heavier to download than it needed to be (principle 38, friction).
  const chapters: GlossaryChapter[] = [];
  const at = new Map<string, number>();
  const items: GlossaryItem[] = GLOSSARY.map(t => {
    if (!at.has(t.chapterSlug)) {
      const c = chapterBySlug(t.chapterSlug)!;
      at.set(t.chapterSlug, chapters.push({ n: c.n, title: c.title, href: chapterPath(c.slug), unitN: UNITS.length > 1 ? c.unitN : undefined }) - 1);
    }
    return { id: t.id, letter: t.letter, term: t.term, def: t.def, ch: at.get(t.chapterSlug)! };
  });
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DefinedTermSet", "@id": `${base}${GLOSSARY_PATH}#set`, url: `${base}${GLOSSARY_PATH}`, name: "Management, economics, OB, HRM, accounting and finance glossary",
        inLanguage: "en-IN", publisher: { "@id": `${base}/#org` },
        // Names and addresses only: each definition is on the page itself, and
        // in each chapter's data under the same @id. With definitions here too,
        // the page carried every definition twice more (the data is sent again
        // with the page's own payload), about a megabyte in all.
        hasDefinedTerm: GLOSSARY.map(t => ({ "@type": "DefinedTerm", "@id": `${base}${GLOSSARY_PATH}#${t.id}`, name: t.term })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Veda Verse", item: `${base}/` },
          { "@type": "ListItem", position: 2, name: "Chapters", item: `${base}/learn` },
          { "@type": "ListItem", position: 3, name: "Glossary", item: `${base}${GLOSSARY_PATH}` },
        ],
      },
    ],
  };

  return (
    <PageShell wide note="Spotted a mistake?">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <header className="wrap ci-hero">
        <span className="eyebrow"><i className="sq" aria-hidden="true" />Glossary</span>
        <h1><span>{GLOSSARY.length.toLocaleString("en-IN")} terms, A to Z.</span><span className="red">Each in plain words.</span></h1>
        <div className="split intro">
          <p className="lede">Short definitions, each linked to the chapter that explains it.</p>
        </div>
      </header>
      <div className="wrap gl">
        <GlossaryList items={items} chapters={chapters} />
      </div>
      <div className="wrap gl-more">
        <p className="ci-fine"><Link className="link" href={`${PRACTICE_PATH}?mode=terms`} prefetch={false}>Practise the terms as cards</Link> · Download them <a className="link" href="/glossary-anki.txt" download>for Anki</a> (File, then Import) or <a className="link" href="/glossary.csv" download>as a spreadsheet</a> · Unit 1’s terms <Link className="link" href={HI_GLOSSARY_PATH} prefetch={false}>in Hindi</Link> (<span className="hi-ui" lang="hi">हिंदी में</span>)</p>
      </div>
    </PageShell>
  );
}
