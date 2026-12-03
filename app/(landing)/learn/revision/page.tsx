import Link from "next/link";
import type { Metadata } from "next";
import PageShell from "@/components/landing/PageShell";
import { PRACTICE_PATH, REVISION_PATH, UNITS, lessonsFor, revisionPath } from "@/content/learn";
import { DEFAULT_OG_IMAGES } from "@/lib/meta";

const title = "Revision sheets: every concept on one page · Veda Verse";
const description = "The one-page summary of every concept, one page per unit, chapter by chapter, with a line to remember. Ready to print or save as a PDF for revision.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: REVISION_PATH },
  openGraph: { images: DEFAULT_OG_IMAGES, title, description, url: REVISION_PATH, siteName: "Veda Verse", locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

const fmt = (n: number) => n.toLocaleString("en-IN");

// The way into the revision sheets: one page per unit (revision/[unit]), so a
// reader downloads one unit's summaries rather than all of them. Each chapter
// below opens straight at its own sheet. The print pack keeps every unit.
export default function RevisionPage() {
  return (
    <PageShell wide note="Spotted a mistake?">
      <header className="wrap ci-hero rv-hero">
        <span className="eyebrow"><i className="sq" aria-hidden="true" />Revision sheets</span>
        <h1><span>Every concept on one page.</span><span className="red">Ready the night before.</span></h1>
        <p className="lede">The one-page summary of each concept, with the line to remember, one page per unit. Open a unit to read it on screen or print it.</p>
        <div className="btn-row">
          <Link className="btn btn-secondary" href={`${REVISION_PATH}/pack`} prefetch={false}>Print several units: make a pack</Link>
        </div>
      </header>

      <ol className="wrap rv-units" aria-label="Units">
        {UNITS.map(u => {
          const concepts = u.chapters.reduce((a, c) => a + (lessonsFor(c.slug)?.length ?? 0), 0);
          return (
            <li key={u.id} id={u.id} className="rv-u">
              <h2 className="rv-u-h">
                <span className="label red">Unit {u.n}</span>
                <Link href={revisionPath(u.id)} prefetch={false}>{u.title}</Link>
              </h2>
              <p className="ci-fine">{fmt(u.chapters.length)} chapters · {fmt(concepts)} concept sheets</p>
              <ol className="rv-u-ch">
                {u.chapters.map(c => <li key={c.slug}><Link href={`${revisionPath(u.id)}#rv-${c.slug}`} prefetch={false}>{c.title}</Link></li>)}
              </ol>
            </li>
          );
        })}
      </ol>
      <p className="wrap ci-fine fx-foot">Read a unit through? <Link className="link" href={PRACTICE_PATH}>Test yourself in practice</Link>: what you miss comes back for review until it sticks.</p>
    </PageShell>
  );
}
