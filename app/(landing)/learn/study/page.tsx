import Link from "next/link";
import type { Metadata } from "next";
import PageShell from "@/components/landing/PageShell";
import Arrow from "@/components/landing/Arrow";
import { SITE_MAP, type NavLink } from "@/content/nav";
import { DEFAULT_OG_IMAGES } from "@/lib/meta";

const STUDY_PATH = "/learn/study";

const title = "Study tools: practise, revise and keep track · Veda Verse";
const description = "Every way to study on Veda Verse on one page: practice questions, revision sheets, the formula sheet, a study plan, your progress and more.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: STUDY_PATH },
  openGraph: { images: DEFAULT_OG_IMAGES, title, description, url: STUDY_PATH, siteName: "Veda Verse", locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

// The tools beyond the chapters, gathered on one page by what the reader
// wants to do, so a newcomer finds them without reading the footer. Names and
// lines come from the site map (content/nav.ts), so they match the menu.
const ALL = SITE_MAP.flatMap(g => g.links);
const pick = (href: string): NavLink => ALL.find(l => l.href === href) ?? { href, label: href };
const GROUPS: { label: string; blurb: string; links: NavLink[] }[] = [
  { label: "Practise", blurb: "Answer questions and see why each answer is right.", links: ["/learn/practice", "/learn/check", "/learn/apply", "/learn/quiz"].map(pick) },
  {
    label: "Revise",
    blurb: "Short pages to read again or print.",
    links: [pick("/learn/revision"), { href: "/learn/revision/pack", label: "Revision pack", about: "Your units and your weak spots, on pages to print" }, pick("/learn/formulas"), pick("/learn/glossary")],
  },
  { label: "Plan and keep track", blurb: "Kept on this device; back it up to move it.", links: ["/learn/plan", "/learn/progress", "/learn/transfer"].map(pick) },
  { label: "Go further", blurb: "The texts behind the ancient lens, and how the chapters connect.", links: ["/learn/texts", "/learn/reading-guide", "/learn/map", "/learn/weekly"].map(pick) },
];

export default function StudyPage() {
  return (
    <PageShell wide note="Spotted a mistake?">
      <header className="wrap ci-hero">
        <span className="eyebrow"><i className="sq" aria-hidden="true" />All study tools</span>
        <h1><span>Every study tool.</span><span className="red">On one page.</span></h1>
        <p className="lede">Read a chapter first. Then use these to practise, revise and keep track. What you do here is kept on this device.</p>
      </header>
      <nav className="wrap ci-more" aria-label="Study tools">
        <div className="ci-more-groups">
          {GROUPS.map(g => (
            <div key={g.label} className="ci-more-g">
              <span className="label red">{g.label}</span>
              <p className="ci-fine">{g.blurb}</p>
              <div className="ci-more-grid">
                {g.links.map(l => <Link key={l.href} href={l.href} prefetch={false}><b>{l.label}<Arrow /></b><span>{l.about}</span></Link>)}
              </div>
            </div>
          ))}
        </div>
      </nav>
    </PageShell>
  );
}
