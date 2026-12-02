import Link from "next/link";
import SiteHeader from "@/components/landing/SiteHeader";
import PageTransition from "@/components/landing/PageTransition";
import BrandMark from "@/components/landing/Brand";
import ContinueBand from "@/components/landing/ContinueBand";
import HeroTry from "@/components/landing/HeroTry";
import UnitTabs from "@/components/landing/UnitTabs";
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
import { SCENARIOS } from "@/content/learn/scenarios";
import { CHAPTERS, GLOSSARY, GLOSSARY_PATH, LEARN_PATH, START_WALK_PATH, UNITS, chapterPath, conceptIds, deva, pendingUnits } from "@/content/learn";
import { TEXTS, TEXTS_PATH } from "@/content/learn/texts";
import { THEMES, pairView } from "@/content/learn/readings";
import { ABOUT_LINKS, SITE_MAP } from "@/content/nav";

// A section's eyebrow: a big Devanagari numeral, then the label.
function Eyebrow({ num, children }: { num: string; children: React.ReactNode }) {
  return (
    <span className="eyebrow"><span className="numeral" lang="sa" aria-hidden="true">{num}</span>{children}</span>
  );
}

const YEAR = new Date().getFullYear();
const fmt = (n: number) => n.toLocaleString("en-IN");

export default function LandingPage() {
  const base = siteUrl();
  const concepts = CHAPTERS.reduce((a, c) => a + c.blocks.length, 0);
  // A passage is a pairing that quotes a text, counted as the texts page counts them.
  const passages = CHAPTERS.reduce((a, c) => a + c.pairings.filter(p => p.quote).length, 0);
  const pending = pendingUnits();
  const first = CHAPTERS[0];
  const languages = new Set(TEXTS.flatMap(t => (t.original ? [t.original.lang] : []))).size;
  const questions = buildPracticeBank().questions.length;
  // The four things the site offers, each counted from the content itself.
  const offer = [
    { href: "#chapters", k: "Read", n: fmt(CHAPTERS.length), unit: "chapters", line: `${fmt(concepts)} concepts in ${UNITS.length} units, each read in a few minutes.` },
    { href: "#practise", k: "Practise", n: fmt(questions), unit: "questions", line: "Timed tests, term cards, and spaced review of what you miss." },
    { href: "#texts", k: "Compare", n: fmt(passages), unit: "cited passages", line: `From ${TEXTS.length} classical texts and poets, in ${languages} languages.` },
    { href: "#community", k: "Ask", n: "4", unit: "ways to say how you know", line: "Lived, Told, My view or Documented: every answer in the community says which." },
  ];
  // The study tools, each with what it does and one fact about it.
  const tools = [
    { href: "/learn/practice", name: "Practice and review", line: "Mixed questions and timed tests across every unit. What you miss returns when it is due for review.", meta: `${fmt(questions)} questions` },
    { href: "/learn/check", name: "Level check", line: "Shows what to skim and what to read first in each unit.", meta: "10 minutes" },
    { href: "/learn/revision", name: "Revision sheets", line: "Each chapter on one page: the key points and one line to remember.", meta: `${fmt(CHAPTERS.length)} sheets` },
    { href: "/learn/formulas", name: "Formula sheet", line: "Every formula the chapters use, with worked examples.", meta: "Worked examples" },
    { href: GLOSSARY_PATH, name: "Glossary", line: "Every term defined in a line, with Anki and spreadsheet downloads.", meta: `${fmt(GLOSSARY.length)} terms` },
    { href: "/learn/apply", name: "Workplace situations", line: "Situations from working life: choose the idea that helps most.", meta: `${SCENARIOS.length} situations` },
    { href: "/learn/plan", name: "Study plan", line: "A week-by-week plan to your target date, ready for your calendar.", meta: "Week by week" },
    { href: "/learn/quiz", name: "Quiz maker", line: "Choose questions for a class or study group, and share them as one link.", meta: "For teachers" },
  ];
  const tabs = UNITS.map(u => ({
    id: u.id, n: u.n, title: u.title, blurb: u.blurb,
    chapters: u.chapters.map(c => ({ slug: c.slug, href: chapterPath(c.slug), n: deva(c.n), title: c.title, minutes: c.minutes, ids: conceptIds(c) })),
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
        "@type": "WebPage", "@id": `${base}/#page`, url: `${base}/`, name: "Veda Verse: learn management beside India’s classical texts",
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
      <main id="main" tabIndex={-1}>
        <ContinueBand />

        <section className="wrap hero" aria-labelledby="hero-h">
          <h1 id="hero-h"><span>Management is new.</span><span className="red">Its questions are not.</span></h1>
          <div className="split intro">
            <p className="lede">Ten units of management, explained one idea at a time in plain words. Practise what you read, compare it with a cited passage wherever India’s classical texts met the same problem, and ask about it in a community where every answer says how the writer knows.</p>
            <div className="hero-actions">
              <div className="btn-row">
                <Link href={LEARN_PATH} className="btn btn-primary btn-lg wide">Start reading<Arrow /></Link>
                <a href={COMMUNITY_HREF} className="btn btn-secondary btn-lg">Join the community<Arrow /></a>
              </div>
              <ul className="promise" aria-label="What to expect">
                <li>No fee, no account to read</li>
                <li>No likes, no follower counts</li>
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
              <h2 id="chapters-h">{CHAPTERS.length} chapters, one idea at a time.</h2>
              <p className="sub">Each concept takes a few minutes: a question before you read, the core idea in plain words, a quick check, and the Ancient lens wherever a classical text meets it.</p>
            </div>
            <div className="chap-cta">
              <Link href={LEARN_PATH} className="btn btn-primary btn-lg wide">Open all chapters<Arrow /></Link>
              <p className="tally">{concepts} concepts · {passages} cited passages · <Link className="link" href={GLOSSARY_PATH}>{GLOSSARY.length} glossary terms</Link></p>
              {/* The tabs below skip the unwritten units; say so beside them. */}
              {pending && <p className="tally">{pending}.</p>}
            </div>
          </div>
          <UnitTabs units={tabs} />
        </section>

        <section className="wrap sec ruled" id="practise" aria-labelledby="practise-h">
          <div className="split end">
            <div className="sec-copy">
              <Eyebrow num="२">Practise</Eyebrow>
              <h2 id="practise-h">Practise until it holds.</h2>
              <p className="sub">Reading an idea once is not knowing it. These tools turn every chapter into practice, and bring back what you missed when it is due for review.</p>
            </div>
            <div className="chap-cta">
              <Link href="/learn/study" className="btn btn-primary btn-lg wide">See all study tools<Arrow /></Link>
              <p className="tally">No account needed. Progress stays on your device, works offline, and moves to another with a backup link.</p>
            </div>
          </div>
          <ul className="tools">
            {tools.map(t => (
              <li key={t.href}>
                <Link href={t.href} prefetch={false}>
                  <span className="tool-m">{t.meta}</span>
                  <span className="tool-n">{t.name}</span>
                  <span className="tool-l">{t.line}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap sec ruled" id="texts" aria-labelledby="texts-h">
          <div className="split end">
            <div className="sec-copy">
              <Eyebrow num="३">Read two ways</Eyebrow>
              <h2 id="texts-h">Classical texts, read as arguments, not scripture.</h2>
            </div>
            <p className="sub">Each modern idea sits beside a passage that met the same question in its own time: what the passage adds, and where the two differ. Choose a theme.</p>
          </div>
          <ClassicsAdd themes={themes} />
          <p className="ca-walk">New to reading classical texts this way? <Link className="link" href={START_WALK_PATH}>Take the five-step walk</Link><span>About 15 minutes.</span></p>
          <p className="ca-walk">Quoted so far: {TEXTS.length} texts and poets, in {languages} languages. <Link className="link" href={TEXTS_PATH}>Meet the texts</Link></p>
        </section>

        <section className="talk" id="community" aria-labelledby="community-h">
          <div className="wrap talk-in">
            <div className="talk-head">
              <Eyebrow num="४">Community</Eyebrow>
              <h2 id="community-h">Ask, answer, and say how you know.</h2>
              <p className="sub">No endless scrolling: notifications wait out the night, and each day’s Edition ends.</p>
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
                <a className="btn btn-primary btn-lg wide" href={COMMUNITY_HREF}>Join the community<Arrow /></a>
                <span className="talk-fine">Reading never needs an account. Asking and answering do: sign in with your email address, with no password to create.</span>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap sec" id="begin" aria-labelledby="begin-h">
          <div className="split end">
            <div className="sec-copy">
              <Eyebrow num="५">Begin</Eyebrow>
              <h2 id="begin-h">Start where you are.</h2>
            </div>
            <p className="sub">Four ways in, depending on why you came. Every one is open now, with no account.</p>
          </div>
          <ul className="routes">
            {ROUTES.map(r => (
              <li key={r.href}>
                <span className="route-who">{r.who}</span>
                <h3 className="route-t">{r.title}</h3>
                <p className="route-l">{r.line}</p>
                <Link href={r.href} prefetch={false} className="btn btn-secondary">{r.cta}<Arrow /></Link>
              </li>
            ))}
          </ul>
          <p className="ca-walk">Prefer one idea at a time? <Link className="link" href="/learn/weekly">One idea a week</Link><span>Each Monday, on the site, by email or by feed.</span></p>
        </section>

        <section className="wrap sec ruled" id="faq" aria-labelledby="faq-h">
          <div className="split">
            <div className="sec-copy">
              <span className="eyebrow">Questions</span>
              <h2 id="faq-h">Before you begin.</h2>
              <p className="sub">Something not answered here? Write to <a className="link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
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
              <h2 id="closing-h">Read one idea. Then ask about it.</h2>
              <div className="btn-row">
                <Link href={chapterPath(first.slug)} className="btn btn-light btn-lg">Start with Chapter 1<Arrow /></Link>
                <a href={COMMUNITY_HREF} className="btn btn-outline-light btn-lg">Join the community</a>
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
