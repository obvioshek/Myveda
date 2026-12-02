import Link from "next/link";
import { redirect } from "next/navigation";
import { db } from "@/src/prisma/db";
import BrandMark from "@/components/landing/Brand";
import Arrow from "@/components/landing/Arrow";
import SignInForm from "@/components/SignInForm";
import DemoMembers from "@/components/app/DemoMembers";
import { currentMember, demoLoginEnabled } from "@/lib/app/session";
import { hasDatabase, hasSupabase } from "@/lib/backend";
import { personRef } from "@/lib/app/viewer";
import { one, type Param } from "@/lib/app/params";

export const metadata = {
  title: "Sign in",
  description: "Sign in to the Veda Verse community with a one-time link sent to your email.",
};

// Why the reader was sent back here, when the auth callback says so.
const NOTICES: Record<string, string> = {
  link: "That sign-in link has expired or has already been used. Enter your email address to receive a new one.",
};

// The sign-in page: a plain header and footer around the form, with a short
// account of the community beside it (below it on a phone). The claims in the
// aside are the landing page's own, so the two never disagree.
export default async function SignInPage({ searchParams }: { searchParams: Promise<{ error?: Param }> }) {
  const me = await currentMember();
  if (me) redirect(me.onboardedAt ? "/home" : "/welcome");

  const code = one((await searchParams).error);
  const notice = code && Object.hasOwn(NOTICES, code) ? NOTICES[code] : undefined;

  const demo = hasDatabase() && demoLoginEnabled();
  const people = demo
    ? await db.orm.public.User.where(u => u.handle.isNotNull()).orderBy(u => u.createdAt.asc()).limit(12).all().toArray().catch(() => [])
    : [];

  return (
    <div className="signin">
      <header className="si-top">
        <div className="si-bar">
          <Link className="brand" href="/"><BrandMark />Veda Verse</Link>
          <Link className="si-back" href="/learn">Read the chapters<Arrow /></Link>
        </div>
      </header>

      <main className="si-main" id="main">
        <section className="si-card" aria-label="Sign in">
          {!hasDatabase() ? (
            <div className="si-step">
              <h1>Sign in to Veda Verse</h1>
              <p className="si-lede">The app needs its database. Set <code>DATABASE_URL</code>, run <code>npm run db:migrate</code> and <code>npm run db:seed</code>, then come back.</p>
            </div>
          ) : hasSupabase() ? (
            <SignInForm notice={notice} />
          ) : (
            <div className="si-step">
              <h1>Sign in to Veda Verse</h1>
              {!demo && (
                <p className="si-lede">Sign-in opens with the first invitations. Until then, everything on the learning site is open: <Link href="/learn">read the chapters</Link>, or get <Link href="/learn/weekly">one idea a week</Link> by email.</p>
              )}
            </div>
          )}
          {demo && people.length > 0 && (
            <div className="si-demo">
              <div className="kicker">{hasSupabase() ? "Or try it as a demo member" : "Try it as a demo member"}</div>
              <DemoMembers people={people.map(p => ({ ...personRef(p), line: p.line ?? "" }))} />
              <p className="si-fine">Demo sign-in is for trying the product. It is off in production unless <code>DEMO_LOGIN=1</code>.</p>
            </div>
          )}
        </section>

        <aside className="si-aside" aria-labelledby="siAsideTitle">
          <div className="kicker red">The community</div>
          <h2 id="siAsideTitle">Ask, answer, and say how you know.</h2>
          <ul className="si-points">
            <li><b>Every answer says what it rests on.</b> Lived, Told, My view or Documented, and Documented needs a source.</li>
            <li><b>Replies are grouped, never ranked.</b> Nothing climbs by votes.</li>
            <li><b>Helpful is private.</b> No likes and no follower counts.</li>
          </ul>
          <p className="si-fine">Reading the chapters never needs an account. Asking and answering do.</p>
        </aside>
      </main>

      <footer className="si-foot">
        <div className="si-bar">
          <span>Trouble signing in? Write to <a href="mailto:admin@myvedaverse.in">admin@myvedaverse.in</a></span>
          <nav aria-label="Legal" className="si-legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/learn/corrections">Corrections</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
