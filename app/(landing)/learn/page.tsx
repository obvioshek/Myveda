import Link from "next/link";
import type { Metadata } from "next";
import PageShell from "@/components/landing/PageShell";
import Arrow from "@/components/landing/Arrow";
import ContinueBand from "@/components/landing/ContinueBand";
import Progress from "@/components/learn/Progress";
import ReviewBand from "@/components/learn/ReviewBand";
import OpenOnHash from "@/components/learn/OpenOnHash";
import { SaveOffline } from "@/components/learn/Offline";
import { TEXTS, TEXTS_PATH, textPath } from "@/content/learn/texts";
import { READING_GUIDE_PATH } from "@/content/learn/reading-guide";
import { CHAPTERS, FORMULAS_PATH, GLOSSARY, GLOSSARY_PATH, HOW, PLAN_PATH, PRACTICE_PATH, PROGRESS_PATH, START_WALK_PATH, TRANSFER_PATH, REVISION_PATH, UNITS, chapterBySlug, chapterPath, conceptIds, deva, pendingUnits, revisionPath } from "@/content/learn";
import { CONTACT_EMAIL } from "@/content/landing";
import { PROBLEMS, START_PATH } from "@/content/learn/paths";
import { siteUrl } from "@/lib/site";
import { buildFormulaSheet } from "@/content/learn/formulas";
import { DEFAULT_OG_IMAGES } from "@/lib/meta";

// Units with at least one formula get a link to their part of the formula sheet.
const WITH_FORMULAS = new Set(buildFormulaSheet().filter(u => u.formulas > 0).map(u => u.id));

const title = "Management chapters, from economics to marketing · Veda Verse";
const description = `${CHAPTERS.length} chapters on management, from economics and HR to finance and marketing, in plain words, with India’s classical texts where they met the same problem.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/learn" },
  openGraph: { images: DEFAULT_OG_IMAGES, title, description, url: "/learn", siteName: "Veda Verse", locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

// The problem index shows its first few; the rest open on request.
const FIRST_PROBLEMS = 5;

function Problems({ items }: { items: typeof PROBLEMS }) {
  return (
    <dl className="ci-probs">
      {items.map(p => (
        <div key={p.problem}>
          <dt>{p.problem}</dt>
          <dd>
            {p.slugs.map(slug => {
              const c = chapterBySlug(slug)!;
              return <Link key={slug} href={chapterPath(slug)}><span className="ci-pl">{c.short ?? c.title}</span><span className="ci-pu">Unit {c.unitN}</span></Link>;
            })}
          </dd>
        </div>
      ))}
    </dl>
  );
}

const hours = (min: number) => (min < 90 ? `about ${min} minutes` : `about ${Math.round(min / 60)} hours`);

export default function LearnIndex() {
  const base = siteUrl();
  const pending = pendingUnits();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage", "@id": `${base}/learn#page`, url: `${base}/learn`, name: "Management chapters",
        description, inLanguage: "en-IN", isPartOf: { "@id": `${base}/#site` }, publisher: { "@id": `${base}/#org` },
        mainEntity: { "@type": "ItemList", itemListElement: CHAPTERS.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.title, url: `${base}${chapterPath(c.slug)}` })) },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Veda Verse", item: `${base}/` },
          { "@type": "ListItem", position: 2, name: "Chapters", item: `${base}/learn` },
        ],
      },
    ],
  };

  return (
    <PageShell wide note="Spotted a mistake?">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <ContinueBand />
      <ReviewBand />

      <section className="wrap ci-hero" aria-labelledby="learn-h">
        <span className="eyebrow"><i className="sq" aria-hidden="true" />All chapters</span>
        <h1 id="learn-h"><span>{CHAPTERS.length} chapters.</span><span className="red">Every concept, with an ancient lens where one fits.</span></h1>
        <p className="lede">Chapters in plain words, with the terms, formulas and examples a course expects. Where a classical text met the same problem, its passage sits beside the concept, with its reference.</p>
        <nav className="ci-jump" aria-label="Units">
          {UNITS.map(u => <a key={u.id} href={`#${u.id}`}><b>Unit {u.n}</b>{u.short}</a>)}
          {pending && <span className="ci-soon">{pending}</span>}
        </nav>
      </section>

      <section className="wrap ci-walk" aria-labelledby="ci-walk-h">
        <span className="label red">Not sure where to start?</span>
        <h2 id="ci-walk-h" className="h-sm">Five ideas, read two ways.</h2>
        <p className="sub">A 15-minute walk: five modern ideas, each beside a passage that met the same problem, and what to notice in each pair.</p>
        <div className="btn-row">
          <Link className="btn btn-primary" href={START_WALK_PATH} prefetch={false}>Take the walk<Arrow /></Link>
          <Link className="btn btn-secondary" href="/learn/check" prefetch={false}>Take the level check</Link>
        </div>
      </section>

      <section className="wrap ci-ways" aria-label="Two ways in">
        <div className="ci-way">
          <div className="ci-way-h">
            <span className="label red">New to management</span>
            <h2 className="h-sm">Start with these six.</h2>
            <p className="sub">Each builds on the one before, from what managers do to how a firm chooses its market.</p>
          </div>
          <ol className="ci-path">
            {START_PATH.map((p, i) => {
              const c = chapterBySlug(p.slug)!;
              return (
                <li key={p.slug}>
                  <Link href={chapterPath(c.slug)}>
                    <span className="ci-pn">{i + 1}</span>
                    <span className="ci-pt"><b>{c.short ?? c.title}</b><span>{p.why}</span></span>
                    <span className="ci-pm">{c.minutes} min<Progress ids={conceptIds(c)} compact /></span>
                    <Arrow />
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="ci-way">
          <div className="ci-way-h">
            <span className="label red">Here with a problem</span>
            <h2 className="h-sm">Start from what you are facing.</h2>
            <p className="sub">The chapters that bear on it, across units.</p>
          </div>
          <Problems items={PROBLEMS.slice(0, FIRST_PROBLEMS)} />
          {PROBLEMS.length > FIRST_PROBLEMS && (
            <details className="ci-probs-more">
              <summary>{PROBLEMS.length - FIRST_PROBLEMS} more problems</summary>
              <Problems items={PROBLEMS.slice(FIRST_PROBLEMS)} />
            </details>
          )}
        </div>
      </section>

      {UNITS.map(u => {
        const ids = u.chapters.flatMap(conceptIds);
        const minutes = u.chapters.reduce((a, c) => a + c.minutes, 0);
        return (
          <section key={u.id} id={u.id} className="wrap ci-unit" aria-labelledby={`${u.id}-h`}>
            <div className="ci-unit-head">
              <div className="ci-unit-t">
                <span className="label red">Unit {u.n}</span>
                <h2 id={`${u.id}-h`} className="h-sm">{u.title}</h2>
                <p className="sub">{u.blurb}</p>
              </div>
              <div className="ci-unit-side">
                <p className="ci-stats">{u.chapters.length} chapters · {u.concepts} concepts · {u.terms} glossary terms · {hours(minutes)}</p>
                <Progress ids={ids} />
                <div className="btn-row">
                  <Link className="btn btn-secondary" href={revisionPath(u.id)}>Revision sheets</Link>
                  <Link className="btn btn-secondary" href={`${PRACTICE_PATH}?unit=${u.id}`} prefetch={false}>Practice questions</Link>
                </div>
                {/* Two kinds of action, two groups (principle 32): the buttons send
                    the reader to work, the links below are references to look up. */}
                <p className="ci-unit-refs">
                  {WITH_FORMULAS.has(u.id) && <Link className="link" href={`${FORMULAS_PATH}#${u.id}`} prefetch={false}>Formula sheet</Link>}
                  <Link className="link" href={GLOSSARY_PATH}>Glossary</Link>
                </p>
              </div>
            </div>

            <details className="ci-unit-list">
              <summary><span className="ci-unit-open">Show the {u.chapters.length} chapters</span><span className="ci-unit-close">Hide the chapters</span></summary>
            {u.groups.map(g => (
              <div key={g.key} className="ci-group">
                <div className="ci-group-h"><h3>{g.label}</h3><p>{g.blurb}</p></div>
                <div className="grid g3">
                  {u.chapters.filter(c => c.group === g.key).map(c => (
                    <Link key={c.slug} href={chapterPath(c.slug)} className="cell ci">
                      <span className="ci-top"><span className="ci-n" lang="sa" aria-hidden="true">{deva(c.n)}</span><Progress ids={conceptIds(c)} compact /></span>
                      <h4 className="ci-t">{c.title}</h4>
                      <p className="ci-s">{c.scope}</p>
                      <span className="ci-f">
                        <span>Chapter {c.n} · {c.blocks.length} concepts · {c.minutes} min</span>
                        <Arrow />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            </details>

          </section>
        );
      })}
      <OpenOnHash />

      {/* The tools beyond the chapters, in two groups by what the reader is
          after, most asked-for first. They wait here rather than at the top,
          so the page opens on one decision: where to start. */}
      <nav className="wrap ci-more" aria-labelledby="ci-more-h">
        <h2 id="ci-more-h" className="h-xs">More ways to study <Link className="link" href="/learn/study" prefetch={false}>See all study tools</Link></h2>
        <div className="ci-more-groups">
          <div className="ci-more-g">
            <h3 className="label red">To a date</h3>
            <div className="ci-more-grid">
              <Link href={PLAN_PATH} prefetch={false}><b>Study plan<Arrow /></b><span>Week by week to your target date</span></Link>
              <Link href={`${REVISION_PATH}/pack`} prefetch={false}><b>Revision pack<Arrow /></b><span>Your units, your weak spots, printed</span></Link>
              <Link href={PROGRESS_PATH} prefetch={false}><b>Your progress<Arrow /></b><span>What is done, what is due</span></Link>
            </div>
          </div>
          <div className="ci-more-g">
            <h3 className="label red">Going further</h3>
            <div className="ci-more-grid">
              <Link href="/learn/apply" prefetch={false}><b>Workplace situations<Arrow /></b><span>Which idea helps here?</span></Link>
              <Link href={TEXTS_PATH} prefetch={false}><b>The classical texts<Arrow /></b><span>What each is, and how to say the names</span></Link>
              <Link href="/learn/map" prefetch={false}><b>Map of the chapters<Arrow /></b><span>Which chapters build on which</span></Link>
              <Link href="/learn/weekly" prefetch={false}><b>One idea a week<Arrow /></b><span>A new pair each Monday, by email or feed</span></Link>
              <Link href="/learn/quiz" prefetch={false}><b>Quiz maker<Arrow /></b><span>For a class or a study group</span></Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="wrap ci-foot" id="offline" aria-label="Notes">
        <p className="ci-fine">{HOW.translations}</p>
        <SaveOffline chapters={CHAPTERS.map(c => chapterPath(c.slug))} extra={["/learn", GLOSSARY_PATH, REVISION_PATH, ...UNITS.map(u => revisionPath(u.id)), FORMULAS_PATH, PRACTICE_PATH, PLAN_PATH, TRANSFER_PATH, TEXTS_PATH, ...TEXTS.map(t => textPath(t.id)), READING_GUIDE_PATH, `${REVISION_PATH}/pack`, "/learn/quiz", "/learn/apply", "/learn/check", "/learn/map", "/practice-bank.json", "/search-index.json"]} />
        <p className="ci-fine">Your progress is kept on this device only. <Link className="link" href={TRANSFER_PATH} prefetch={false}>Back it up, or move it to another</Link>.</p>
        <p className="ci-fine">{pending ? `${pending}. ` : ""}{GLOSSARY.length.toLocaleString("en-IN")} terms so far are in the <Link className="link" href={GLOSSARY_PATH}>glossary</Link>. Found something wrong or missing? Write to <a className="link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
      </section>
    </PageShell>
  );
}
