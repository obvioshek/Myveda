import Link from "next/link";
import type { Metadata } from "next";
import PageShell from "@/components/landing/PageShell";
import Arrow from "@/components/landing/Arrow";
import MapExplorer, { type MapNode } from "@/components/learn/MapExplorer";
import { CHAPTERS, PLAN_PATH, UNITS, chapterPath } from "@/content/learn";
import { allConnections } from "@/content/learn/connections";
import { DEFAULT_OG_IMAGES } from "@/lib/meta";

const MAP_PATH = "/learn/map";
const title = "Map of the chapters: how they connect · Veda Verse";
const description = "Which chapters build on which, from the terms they share and the links in their text: how the units lean on each other, the chapters most build on, and each chapter’s neighbours.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: MAP_PATH },
  openGraph: { images: DEFAULT_OG_IMAGES, title, description, url: MAP_PATH, siteName: "Veda Verse", locale: "en_IN", type: "website" },
};

// A chapter "builds on" another when its text uses at least two of the other
// chapter's glossary terms, or when the text of either names the other as a
// link (content/learn/connections.ts).
export default function MapPage() {
  const links = allConnections();
  const unitOf = new Map(CHAPTERS.map(c => [c.slug, c.unitN]));
  const cell = (from: number, to: number) => links.filter(l => unitOf.get(l.from) === from && unitOf.get(l.to) === to).length;
  const max = Math.max(1, ...UNITS.flatMap(a => UNITS.map(b => cell(a.n, b.n))));
  const degree = new Map<string, number>();
  for (const l of links) degree.set(l.to, (degree.get(l.to) ?? 0) + 1);
  const hubs = [...degree].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([slug, n]) => ({ c: CHAPTERS.find(x => x.slug === slug)!, n }));
  const order = (a: { n: number; why?: string }, b: { n: number; why?: string }) => Number(!!b.why) - Number(!!a.why) || b.n - a.n;
  const nodes: MapNode[] = CHAPTERS.map(c => ({
    slug: c.slug, title: c.short ?? c.title, unitN: c.unitN,
    uses: links.filter(l => l.from === c.slug).sort(order).map(l => ({ slug: l.to, n: l.n, terms: l.terms, why: l.why })),
    usedBy: links.filter(l => l.to === c.slug).sort(order).map(l => ({ slug: l.from, n: l.n, terms: l.terms, why: l.why })),
  }));

  return (
    <PageShell wide note="Spotted a mistake?">
      <header className="wrap ci-hero">
        <span className="eyebrow"><i className="sq" aria-hidden="true" />Map of the chapters</span>
        <h1><span>How the chapters connect.</span><span className="red">What builds on what.</span></h1>
        <p className="lede">A chapter builds on another when it uses that chapter’s ideas: when its text uses at least two of the other chapter’s glossary terms, or when the text of either names the other. Each link says how: the sentence that names the chapter, or the terms the two share. {links.length} links join the {CHAPTERS.length} chapters. Use the map to see what to read first, and where an idea leads.</p>
      </header>

      <section className="wrap tx-sec" aria-labelledby="mx-explore-h">
        <h2 id="mx-explore-h" className="h-xs">Any chapter’s neighbours</h2>
        <MapExplorer nodes={nodes} start={hubs[0]?.c.slug ?? CHAPTERS[0].slug} />
      </section>

      <section className="wrap tx-sec" aria-labelledby="mx-hubs-h">
        <h2 id="mx-hubs-h" className="h-xs">The chapters most others build on</h2>
        <p className="ci-fine">Good chapters to read early: many later ideas lean on them.</p>
        <ol className="grid g2 mx-hubs">
          {hubs.map(({ c, n }) => (
            <li key={c.slug} className="cell"><Link href={chapterPath(c.slug)} prefetch={false}><span className="label">Unit {c.unitN}</span><b>{c.short ?? c.title}<Arrow /></b><span className="ci-fine">{n} chapters build on it</span></Link></li>
          ))}
        </ol>
      </section>

      <section className="wrap tx-sec" aria-labelledby="mx-units-h">
        <h2 id="mx-units-h" className="h-xs">How the units lean on each other</h2>
        <p className="ci-fine">Each number counts links from a chapter in the row’s unit to a chapter in the column’s unit. The diagonal is links within a unit.</p>
        <div className="prose"><div className="tb" tabIndex={0} role="region" aria-label="Links between units">
          <table className="mx-m">
            <thead><tr><th scope="col">Chapters in…</th>{UNITS.map(u => <th key={u.id} scope="col">build on Unit {u.n}</th>)}</tr></thead>
            <tbody>
              {UNITS.map(a => (
                <tr key={a.id}>
                  <th scope="row">Unit {a.n} · {a.short}</th>
                  {UNITS.map(b => { const v = cell(a.n, b.n); return <td key={b.id} style={{ "--mx": v / max } as React.CSSProperties} className={v ? "on" : ""}>{v || "–"}</td>; })}
                </tr>
              ))}
            </tbody>
          </table>
        </div></div>
      </section>
      <p className="wrap ci-fine fx-foot">Choosing what to read next? Start with the chapters most others build on, listed above, then <Link className="link" href={PLAN_PATH}>make a study plan</Link> to pace the rest.</p>
    </PageShell>
  );
}
