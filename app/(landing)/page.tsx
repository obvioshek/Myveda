import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/landing/SiteHeader";
import PageTransition from "@/components/landing/PageTransition";
import BrandMark from "@/components/landing/Brand";
import ContinueBand from "@/components/landing/ContinueBand";
import HeroTry from "@/components/landing/HeroTry";
import UnitTabs from "@/components/landing/UnitTabs";
import DevaWhenNear from "@/components/landing/DevaWhenNear";
import ClassicsAdd from "@/components/landing/ClassicsAdd";
import Toast from "@/components/landing/Toast";
import Arrow from "@/components/landing/Arrow";
import Shortcuts from "@/components/landing/Shortcuts";
import ReportProblem from "@/components/learn/ReportProblem";
import TextSize from "@/components/learn/TextSize";
import Theme from "@/components/learn/Theme";
import { siteUrl } from "@/lib/site";
import ThreadPreview from "@/components/landing/ThreadPreview";
import { COMMUNITY_HREF, COMMUNITY_NOTES, CONTACT_EMAIL, FAQ, ROUTES, SITE_ABOUT, SOCIAL_PROFILES } from "@/content/landing";
import { buildPracticeBank } from "@/content/learn/practice";
import { allConnections } from "@/content/learn/connections";
import { buildFormulaSheet } from "@/content/learn/formulas";
import { GAPS } from "@/content/learn/review-gaps";
import { CHAPTERS, GLOSSARY, GLOSSARY_PATH, LEARN_PATH, UNITS, chapterPath, deva, pendingUnits } from "@/content/learn";
import { TEXTS, TEXTS_PATH } from "@/content/learn/texts";
import { THEMES, pairView } from "@/content/learn/readings";
import { ABOUT_LINKS, SITE_MAP } from "@/content/nav";

// The six steps every concept is taught in, with the names the lessons use.
const STEPS = [
  { t: "Before you read", l: "Make a guess before the idea is named." },
  { t: "Core idea", l: "Plain words, with a diagram or a worked calculation where one helps." },
  { t: "Check yourself", l: "Questions that show what has stuck." },
  { t: "Ancient lens", l: "A cited passage on the same problem." },
  { t: "Reflect & discuss", l: "Apply it to your own work in a line or two." },
  { t: "One-page summary", l: "The whole concept on a single page." },
];
// The two studies behind spaced practice, on PubMed.
const TESTING_STUDY = "https://pubmed.ncbi.nlm.nih.gov/16507066/";
const SPACING_STUDY = "https://pubmed.ncbi.nlm.nih.gov/16719566/";

// A section's eyebrow: a big Devanagari numeral, then the label.
function Eyebrow({ num, children }: { num: string; children: React.ReactNode }) {
  return (
    <span className="eyebrow"><span className="numeral" lang="sa" aria-hidden="true">{num}</span>{children}</span>
  );
}

const YEAR = new Date().getFullYear();
const fmt = (n: number) => n.toLocaleString("en-IN");

// The home page's own title and summary, for search results and link previews.
// Kept under about 60 and 160 characters, and counted from the content.
const TITLE = "Veda Verse: modern management, old arguments, free to learn";
const SUMMARY = `${fmt(CHAPTERS.length)} short chapters of management, ${fmt(buildPracticeBank().questions.length)} practice questions, and cited passages from India’s classical texts. Free, no account.`;
export const metadata: Metadata = {
  title: TITLE,
  description: SUMMARY,
  openGraph: { title: TITLE, description: SUMMARY, url: "/", siteName: "Veda Verse", locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: SUMMARY },
};

export default function LandingPage() {
  const base = siteUrl();
  const concepts = CHAPTERS.reduce((a, c) => a + c.blocks.length, 0);
  // A passage is a pairing that quotes a text, counted as the texts page counts them.
  const passages = CHAPTERS.reduce((a, c) => a + c.pairings.filter(p => p.quote).length, 0);
  const pending = pendingUnits();
  const first = CHAPTERS[0];
  const languages = new Set(TEXTS.flatMap(t => (t.original ? [t.original.lang] : []))).size;
  const questions = buildPracticeBank().questions.length;
  const links = allConnections().length;
  const sheet = buildFormulaSheet();
  const worked = sheet.reduce((a, u) => a + u.worked, 0);
  // One short worked line from the formula sheet, shown on its card as a sample.
  const sample = sheet.flatMap(u => u.chapters.flatMap(c => c.concepts.flatMap(k => k.items)))
    .find(i => i.worked && i.html.includes("₹") && i.html.replace(/<[^>]+>/g, "").length <= 60);
  // The chapters most others build on, for the small map in the Read section.
  const degree = new Map<string, number>();
  for (const l of allConnections()) degree.set(l.to, (degree.get(l.to) ?? 0) + 1);
  const hubs = [...degree].sort((a, b) => b[1] - a[1]).slice(0, 3)
    .map(([slug, n]) => ({ c: CHAPTERS.find(x => x.slug === slug)!, n }));
  const hubMax = Math.max(1, ...hubs.map(h => h.n));
  // The four things the site offers, each counted from the content itself.
  const offer = [
    { href: "#chapters", k: "Read", n: fmt(CHAPTERS.length), unit: "chapters", line: `${fmt(concepts)} concepts across ${UNITS.length} units, each one readable in a few minutes.` },
    { href: "#practise", k: "Practise", n: fmt(questions), unit: "questions", line: "Test yourself, then meet what you missed again on a spaced schedule." },
    { href: "#texts", k: "Compare", n: fmt(passages), unit: "cited passages", line: `From ${TEXTS.length} classical texts and poets, quoted in ${languages} original languages.` },
    { href: "#community", k: "Ask", n: "4", unit: "answer labels", line: "Lived, Told, My view or Documented: every answer says what it rests on." },
  ];
  // The study tools, each with what it does and one fact about it.
  // The study tools. Level check, the study plan, workplace situations and the
  // quiz maker are offered under Begin, so they are not repeated here.
  const tools = [
    { href: "/learn/practice", name: "Practice and review", line: "Mixed questions and timed tests across every unit, and the ones you missed, each on the day it is due.", meta: "Spaced review" },
    { href: GLOSSARY_PATH, name: "Glossary", line: "Every term defined in one line. Download the set for Anki or a spreadsheet.", meta: `${fmt(GLOSSARY.length)} terms` },
    { href: "/learn/revision", name: "Revision sheets", line: "Every chapter on a single page: the key points, and the one line worth remembering.", meta: `${fmt(CHAPTERS.length)} sheets` },
    { href: "/learn/formulas", name: "Formula sheet", line: "Every formula the chapters use, in one place, each linked to the concept that explains it.", meta: `${fmt(worked)} worked examples` },
  ];
  // Each unit's tab shows its first six chapters; the rest are a link away.
  const SHOWN = 6;
  const tabs = UNITS.map(u => ({
    id: u.id, n: u.n, title: u.title, blurb: u.blurb,
    count: u.chapters.length, hrefs: u.chapters.map(c => chapterPath(c.slug)).join(" "),
    chapters: u.chapters.slice(0, SHOWN).map(c => ({ slug: c.slug, n: deva(c.n), no: c.n, title: c.title, minutes: c.minutes, blocks: c.blocks.map(b => b.id) })),
  }));
  const themes = THEMES.map(t => ({ label: t.label, pairs: t.pairs.map(pairView) }));
  // What search engines read about the site itself: who publishes it, what it is
  // called (including the domain and the older "My Veda Verse" name people may
  // search for), and what this page is.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization", "@id": `${base}/#org`, name: "Veda Verse", alternateName: ["My Veda Verse", "myvedaverse.in"],
        url: `${base}/`, email: CONTACT_EMAIL, logo: { "@type": "ImageObject", url: `${base}/logo.png`, width: 512, height: 512 },
        description: "An independent team in India explaining management concepts beside India’s classical texts.",
        areaServed: "IN", knowsLanguage: ["en", "hi"],
        ...(SOCIAL_PROFILES.length ? { sameAs: [...SOCIAL_PROFILES] } : {}),
      },
      {
        "@type": "WebSite", "@id": `${base}/#site`, name: "Veda Verse", alternateName: ["My Veda Verse", "myvedaverse.in"],
        url: `${base}/`, publisher: { "@id": `${base}/#org` }, inLanguage: "en-IN",
      },
      {
        "@type": "WebPage", "@id": `${base}/#page`, url: `${base}/`, name: TITLE,
        isPartOf: { "@id": `${base}/#site` }, about: { "@id": `${base}/#org` }, inLanguage: "en-IN",
        description: "Management concepts in plain words, one idea at a time, beside cited passages from India’s classical texts, from the Arthashastra and the Thirukkural to Kabir and Basavanna, in their own languages.",
      },
      {
        "@type": "FAQPage", "@id": `${base}/#faq`, isPartOf: { "@id": `${base}/#page` },
        mainEntity: FAQ.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader />

      <PageTransition>
      <main id="main" tabIndex={-1} className="deva-later">
        <DevaWhenNear />
        <ContinueBand />

        <section className="wrap hero" aria-labelledby="hero-h">
          <h1 id="hero-h"><span>Learn management.</span>{" "}<span className="red">Then test it against the classical texts.</span></h1>
          <div className="split intro">
            <p className="lede">{CHAPTERS.length} short chapters that make management clear, one idea at a time. Practise until it sticks, see where India’s classical texts agreed or pushed back, and ask people who will tell you exactly how they know.</p>
            <div className="hero-actions">
              <div className="btn-row">
                <Link href={LEARN_PATH} className="btn btn-primary btn-lg wide" data-track="home-start-reading" data-track-at="hero">Start reading, free<Arrow /></Link>
                <a href={COMMUNITY_HREF} className="btn btn-secondary btn-lg" data-track="community-join" data-track-at="hero">Join the community<Arrow /></a>
              </div>
              <ul className="promise" aria-label="What to expect">
                <li>Free, with no account to read</li>
                <li>No ads, no likes, no follower counts</li>
                <li>Sign in by email, no password</li>
              </ul>
            </div>
          </div>
          <HeroTry href={`${chapterPath("values-learning-and-motivation")}#motivation`} chapter="Values, Learning and Motivation" />
        </section>

        <section className="wrap offer-sec" aria-labelledby="offer-h">
          <h2 id="offer-h" className="sr-only">What Veda Verse offers</h2>
          <ul className="offer">
            {offer.map(o => (
              <li key={o.k}>
                <a href={o.href}>
                  <span className="offer-k">{o.k}</span>
                  <span className="offer-n">{o.n}<span className="offer-u">{o.unit}</span></span>
                  <span className="offer-l">{o.line}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap sec ruled" id="chapters" aria-labelledby="chapters-h">
          <div className="split end">
            <div className="sec-copy">
              <Eyebrow num="१">Read</Eyebrow>
              <h2 id="chapters-h">Big ideas, in pieces small enough to finish.</h2>
              <p className="sub">Each of the {fmt(concepts)} concepts takes a few minutes and follows the same six steps, so you always know what comes next.</p>
            </div>
            <div className="chap-cta">
              <Link href={LEARN_PATH} className="btn btn-secondary btn-lg wide">Browse all {CHAPTERS.length} chapters<Arrow /></Link>
              <p className="tally">Stuck on a term? <Link className="link" href={GLOSSARY_PATH}>Look it up in the glossary</Link>.</p>
              {/* The tabs below skip the unwritten units; say so beside them. */}
              <div className="hubs">
                <p className="hubs-h">The chapters most others build on</p>
                <ol>
                  {hubs.map(({ c, n }) => (
                    <li key={c.slug}>
                      <Link href={chapterPath(c.slug)} prefetch={false}>{c.short ?? c.title}</Link>
                      <span className="hub-bar" aria-hidden="true"><i style={{ width: `${(n / hubMax) * 100}%` }} /></span>
                      <span className="hub-n">{n}</span>
                    </li>
                  ))}
                </ol>
                <p className="hubs-f"><Link className="link" href="/learn/map">See the whole map</Link>: {links} links join the {CHAPTERS.length} chapters.</p>
              </div>
              {pending && <p className="tally">{pending}.</p>}
            </div>
          </div>
          <ol className="steps" aria-label="The six steps of every concept">
            {STEPS.map((st, i) => (
              <li key={st.t}><span className="step-n" aria-hidden="true">{i + 1}</span><span className="step-t">{st.t}</span><span className="step-l">{st.l}</span></li>
            ))}
          </ol>
          <UnitTabs units={tabs} />
        </section>

        <section className="wrap sec ruled" id="practise" aria-labelledby="practise-h">
          <div className="split end">
            <div className="sec-copy">
              <Eyebrow num="२">Practise</Eyebrow>
              <h2 id="practise-h">Reading it once isn’t knowing it.</h2>
              <p className="sub">Testing yourself, then spacing the tests out, makes an idea last longer than rereading it. The tools below do both.</p>
            </div>
            <div className="chap-cta">
              <Link href="/learn/practice" className="btn btn-secondary btn-lg wide">Start practising<Arrow /></Link>
              <p className="tally">The evidence: <a className="link ext" href={TESTING_STUDY}>Roediger and Karpicke, 2006<Arrow size={14} dir="out" /><span className="sr-only"> (on PubMed)</span></a> on testing; <a className="link ext" href={SPACING_STUDY}>Cepeda and colleagues, 2006<Arrow size={14} dir="out" /><span className="sr-only"> (on PubMed)</span></a> on spacing.</p>
              <p className="tally">Your progress stays on this device and works offline. <Link className="link" href="/learn/study">All study tools</Link></p>
            </div>
          </div>
          <figure className="spaced">
            <figcaption>A question you miss goes on your review list and comes back the next day. Each right answer sends it further away, until it leaves the list.</figcaption>
            <ol>
              <li><b>Missed</b><span>Joins your list</span></li>
              {GAPS.map((d, i) => <li key={d}><b>{d === 1 ? "1 day" : `${d} days`}</b><span>{i === 0 ? "Comes back" : "If right last time"}</span></li>)}
              <li className="done"><b>Learned</b><span>Leaves your list</span></li>
            </ol>
          </figure>
          <ul className="tools">
            {tools.map(t => (
              <li key={t.href}>
                <Link href={t.href} prefetch={false}>
                  <span className="tool-m">{t.meta}</span>
                  <span className="tool-n">{t.name}</span>
                  <span className="tool-l">{t.line}</span>
                  {t.href === "/learn/formulas" && sample && <span className="tool-ex" dangerouslySetInnerHTML={{ __html: sample.html }} />}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap sec ruled" id="texts" aria-labelledby="texts-h">
          <div className="split end">
            <div className="sec-copy">
              <Eyebrow num="३">Compare</Eyebrow>
              <h2 id="texts-h">Classical texts. Sharp arguments. Every passage cited.</h2>
            </div>
            <p className="sub">Each modern idea sits beside a passage that faced the same question. See what it adds, and where the two part ways. Choose a theme.</p>
          </div>
          <ClassicsAdd themes={themes} />
          <p className="ca-walk">Each pairing is marked Documented or My view, and translations are paraphrased. <Link className="link" href="/learn/corrections">See every correction</Link></p>
          <p className="ca-walk">Quoted so far: {TEXTS.length} texts and poets, in {languages} languages. <Link className="link" href={TEXTS_PATH}>Meet the texts</Link></p>
        </section>

        <section className="talk" id="community" aria-labelledby="community-h">
          <div className="wrap talk-in">
            <div className="talk-head">
              <Eyebrow num="४">Ask</Eyebrow>
              <h2 id="community-h">Ask anything. Every answer shows its working.</h2>
            </div>
            <ThreadPreview />
            <div className="talk-notes">
              <ol className="notes" aria-label="What the numbers in the example mark">
                {COMMUNITY_NOTES.map((s, i) => (
                  <li key={s.name}>
                    <i className="tmark" aria-hidden="true">{i + 1}</i>
                    <div><span className="note-name">{s.name}</span><span className="note-line">{s.line}</span></div>
                  </li>
                ))}
              </ol>
              <div className="talk-cta">
                <a className="btn btn-primary btn-lg wide" href={COMMUNITY_HREF} data-track="community-join" data-track-at="ask">Join the community<Arrow /></a>
                <span className="talk-fine">To ask and answer, sign in with your email address. There is no password to create.</span>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap sec" id="begin" aria-labelledby="begin-h">
          <div className="split end">
            <div className="sec-copy">
              <Eyebrow num="५">Begin</Eyebrow>
              <h2 id="begin-h">What brought you here? Start there.</h2>
            </div>
            <p className="sub">Four ways in, one for each reason people come.</p>
          </div>
          <ul className="routes">
            {ROUTES.map(r => (
              <li key={r.href}>
                <span className="route-who">{r.who}</span>
                <h3 className="route-t">{r.title}</h3>
                <p className="route-l">{r.line}</p>
                <Link href={r.href} prefetch={false} className="btn btn-secondary" data-track="route-start" data-track-at={r.href.split("/").pop()}>{r.cta}<Arrow /></Link>
              </li>
            ))}
          </ul>
          <p className="ca-walk">Short on time? <Link className="link" href="/learn/weekly">One idea a week</Link><span>Every Monday, on the site, by email or by feed.</span></p>
        </section>

        <section className="wrap sec ruled" id="faq" aria-labelledby="faq-h">
          <div className="split">
            <div className="sec-copy">
              <Eyebrow num="६">Questions</Eyebrow>
              <h2 id="faq-h">Fair questions, straight answers.</h2>
              <p className="sub">Still wondering about something? Write to <a className="link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
            </div>
            <div className="faq">
              {FAQ.map(f => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="closing" aria-labelledby="closing-h">
          <div className="wrap closing-in">
            <div className="motto">
              <p className="motto-sa" lang="sa">आ नो भद्राः क्रतवो यन्तु विश्वतः</p>
              <p className="motto-en">“Let noble thoughts come to us from every side.” <span className="nowrap">Ṛgveda 1.89.1</span></p>
            </div>
            <div className="closing-cta">
              <h2 id="closing-h">Start with one idea. See where it takes you.</h2>
              <div className="btn-row">
                <Link href={chapterPath(first.slug)} className="btn btn-light btn-lg" data-track="home-start-reading" data-track-at="closing">Start with Chapter 1<Arrow /></Link>
                <a href={COMMUNITY_HREF} className="btn btn-outline-light btn-lg" data-track="community-join" data-track-at="closing">Join the community</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      </PageTransition>

      <footer className="foot" id="about">
        <div className="wrap foot-nav">
          <div className="foot-about">
            <span className="foot-brand"><BrandMark />Veda Verse</span>
            <p>{SITE_ABOUT}</p>
          </div>
          {SITE_MAP.map(g => (
            <nav key={g.id} className="foot-col" aria-labelledby={`ft-${g.id}`}>
              <span id={`ft-${g.id}`} className="label">{g.label}</span>
              <ul>
                {g.links.map(l => (
                  <li key={l.href}><Link href={l.href} prefetch={false} lang={l.lang} hrefLang={l.lang} className={l.lang ? "hi-ui" : undefined}>{l.label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="wrap wordmark-wrap"><span className="wordmark" aria-hidden="true">Veda Verse<span className="red">.</span></span></div>
        <div className="wrap">
          {/* Three groups, the same words as on every page: write to us,
              about the site, and how it shows on this device. */}
          <div className="foot-base">
            <div className="foot-g">
              <span>Spotted a mistake? <a className="link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></span>
              <ReportProblem what="This page" label="Report a problem" />
            </div>
            <div className="foot-g">
              {ABOUT_LINKS.filter(l => l.href !== "/").map(l => <Link key={l.href} href={l.href} prefetch={false}>{l.label}</Link>)}
              <span>© {YEAR} Veda Verse</span>
            </div>
            <div className="foot-g foot-prefs" id="display"><Shortcuts /><TextSize /><Theme /></div>
          </div>
        </div>
      </footer>

      <Toast />
    </>
  );
}
