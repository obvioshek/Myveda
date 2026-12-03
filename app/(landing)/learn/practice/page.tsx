import Link from "next/link";
import type { Metadata } from "next";
import PageShell from "@/components/landing/PageShell";
import { QUIZ_PATH } from "@/content/learn/quiz-link";
import Practice from "@/components/learn/Practice";
import { FORMULAS_PATH, GLOSSARY, PLAN_PATH, PRACTICE_PATH, UNITS, lessonsFor } from "@/content/learn";
import { DEFAULT_OG_IMAGES } from "@/lib/meta";

const questions = UNITS.flatMap(u => u.chapters).reduce((a, c) => a + (lessonsFor(c.slug) ?? []).reduce((b, l) => b + l.check.length, 0), 0);

const title = "Practice: spaced review and mixed questions · Veda Verse";
const description = `${questions.toLocaleString("en-IN")} questions from every chapter, each with the reason behind its answer, and ${GLOSSARY.length.toLocaleString("en-IN")} glossary cards. Mixed practice, timed tests and review of what you miss.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PRACTICE_PATH },
  openGraph: { images: DEFAULT_OG_IMAGES, title, description, url: PRACTICE_PATH, siteName: "Veda Verse", locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

// Practice across the chapters' check questions. The page itself is static; the
// questions load in the browser, and everything the reader does stays there.
export default function PracticePage() {
  return (
    <PageShell wide note="Spotted a mistake?">
      <header className="wrap ci-hero pr-hero">
        <span className="eyebrow"><i className="sq" aria-hidden="true" />Practice and review</span>
        <h1><span>Answer, then remember.</span><span className="red">The ones you miss come back.</span></h1>
        <p className="lede">{questions.toLocaleString("en-IN")} questions from the chapters, each with the reason behind its answer, and {GLOSSARY.length.toLocaleString("en-IN")} glossary cards. The ones you miss come back on the day they are due.</p>
        <p className="ci-fine">Working to a date? <Link className="link" href={PLAN_PATH} prefetch={false}>Make a study plan</Link> to the date, and keep the <Link className="link" href={FORMULAS_PATH} prefetch={false}>formula sheet</Link> open. Teaching a class? <Link className="link" href={QUIZ_PATH} prefetch={false}>Make a quiz from these questions</Link> and share one link.</p>
      </header>
      <Practice />
    </PageShell>
  );
}
