import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "@/components/landing/PageShell";
import PrintButton from "@/components/learn/PrintButton";
import Arrow from "@/components/landing/Arrow";
import { PRACTICE_PATH, REVISION_PATH, UNITS, chapterPath, deva, lessonsFor, revisionPath, unitById } from "@/content/learn";
import { DEFAULT_OG_IMAGES } from "@/lib/meta";
import { summaryCard } from "@/content/learn/summary-card";

export const dynamicParams = false;

export function generateStaticParams() {
  return UNITS.map(u => ({ unit: u.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ unit: string }> }): Promise<Metadata> {
  const u = unitById((await params).unit);
  if (!u) return {};
  const title = `Revision sheets, Unit ${u.n}: ${u.title} · Veda Verse`;
  const description = `The one-page summary of every concept in ${u.title}, chapter by chapter, with a line to remember. Ready to print or save as a PDF.`;
  const path = revisionPath(u.id);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { images: DEFAULT_OG_IMAGES, title, description, url: path, siteName: "Veda Verse", locale: "en_IN", type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

// One unit's revision sheets: every concept's one-page summary, chapter by
// chapter. Each chapter's "revision sheet" link lands on its #rv-<slug> section
// here, so a reader downloads one unit rather than all ten.
export default async function UnitRevisionPage({ params }: { params: Promise<{ unit: string }> }) {
  const u = unitById((await params).unit);
  if (!u) notFound();
  const i = UNITS.indexOf(u);
  const prev = UNITS[i - 1];
  const next = UNITS[i + 1];
  return (
    <PageShell wide note="Spotted a mistake?">
      <header className="wrap ci-hero rv-hero">
        <nav className="ch-crumbs no-print" aria-label="Breadcrumb"><Link href={REVISION_PATH} prefetch={false}>Revision sheets</Link><span aria-hidden="true">/</span><span>Unit {u.n}</span></nav>
        <h1><span>Unit {u.n}: {u.title}.</span><span className="red">Every concept on one page.</span></h1>
        <p className="lede">The one-page summary of each concept in this unit, chapter by chapter, with the line to remember. Read it on screen, or print it.</p>
        <div className="btn-row no-print">
          <PrintButton />
          <Link className="btn btn-secondary" href={`${REVISION_PATH}/pack`} prefetch={false}>Make a pack: several units, your weak spots</Link>
        </div>
      </header>

      <section id={u.id} className="wrap rv-unit" aria-label={`Unit ${u.n} chapters`}>
        {u.chapters.map(c => {
          const lessons = lessonsFor(c.slug);
          return (
            <section key={c.slug} className="rv-ch" aria-labelledby={`rv-${c.slug}`}>
              <h2 id={`rv-${c.slug}`} className="rv-ch-h">
                <span className="rv-n" lang="sa" aria-hidden="true">{deva(c.n)}</span>
                <Link href={chapterPath(c.slug)} prefetch={false}>{c.title}</Link>
              </h2>
              {lessons ? (
                <div className="rv-grid">
                  {lessons.map(l => ({ l, card: summaryCard(l) })).map(({ l, card }) => (
                    <article key={l.blockId} className="rv-card">
                      <h3><Link href={`${chapterPath(c.slug)}#${l.blockId}`} prefetch={false}>{l.name}</Link></h3>
                      {card.lead && <p className="rv-lead">{card.lead}</p>}
                      <ul>{card.points.map(p => <li key={p}>{p}</li>)}</ul>
                      <p className="rv-mem"><b>Remember:</b> {l.summary.memory}</p>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="ci-fine">Summaries for this chapter are on the way. <Link className="link" href={chapterPath(c.slug)}>Read the chapter</Link>.</p>
              )}
            </section>
          );
        })}
      </section>

      <div className="wrap rv-after no-print">
        <nav className="ch-next" aria-label="Units">
          {prev ? (
            <Link href={revisionPath(prev.id)} className="cell" rel="prev" prefetch={false}>
              <span className="label"><Arrow size={14} dir="back" />Previous · Unit {prev.n}</span><b>{prev.title}</b>
            </Link>
          ) : (
            <Link href={REVISION_PATH} className="cell" prefetch={false}>
              <span className="label"><Arrow size={14} dir="back" />All units</span><b>Revision sheets</b>
            </Link>
          )}
          {next ? (
            <Link href={revisionPath(next.id)} className="cell ch-fwd" rel="next" prefetch={false}>
              <span className="label">Next · Unit {next.n}</span><b>{next.title}</b><span className="ch-go"><Arrow /></span>
            </Link>
          ) : (
            <Link href={PRACTICE_PATH} className="cell ch-fwd" prefetch={false}>
              <span className="label">Last unit read</span><b>Test yourself in practice</b><span className="ch-go"><Arrow /></span>
            </Link>
          )}
        </nav>
        <p className="ci-fine fx-foot">Read it through? <Link className="link" href={`${PRACTICE_PATH}?unit=${u.id}`}>Test yourself on this unit</Link>: what you miss comes back for review until it sticks.</p>
      </div>
    </PageShell>
  );
}
