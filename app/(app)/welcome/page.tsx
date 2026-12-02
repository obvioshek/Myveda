import { one, type Param } from "@/lib/app/params";
import { redirect } from "next/navigation";
import { db } from "@/src/prisma/db";
import { offeredTopics } from "@/lib/app/topics";
import Onboarding from "@/components/app/Onboarding";
import { requireMember } from "@/lib/app/session";
import { personRef, viewerContext } from "@/lib/app/viewer";

export const metadata = { title: "Welcome" };

export default async function WelcomePage({ searchParams }: { searchParams: Promise<{ replay?: Param }> }) {
  const me = await requireMember();
  const replay = one((await searchParams).replay);
  if (me.onboardedAt && !replay) redirect("/home");
  const v = await viewerContext(me);

  const [topics, hosts, communities] = await Promise.all([
    db.orm.public.Topic.orderBy(t => t.name.asc()).all(),
    db.orm.public.Membership.where({ isSteward: true }).include("user").all(),
    db.orm.public.Community.include("topics", t => t.include("topic")).orderBy(c => c.createdAt.asc()).all(),
  ]);
  // people worth following first: hosts and members with a verified credential
  const seen = new Set<string>();
  const people = hosts
    .map(h => h.user)
    .filter((u): u is NonNullable<typeof u> => !!u && u.id !== me.id && !seen.has(u.id) && !!seen.add(u.id))
    .slice(0, 4)
    .map(u => ({ ...personRef(u), line: u.line ?? "" }));

  // Only subjects still offered start ticked, so "three or more" counts what
  // the member can see; saving drops follows of topics no longer offered.
  const offered = offeredTopics(topics).map(t => t.name);
  return (
    <Onboarding
      replay={!!replay}
      topics={offered}
      initial={{
        name: me.name,
        topics: v.topicNames.filter(n => offered.includes(n)),
        askAbout: v.expertiseNames.filter(n => offered.includes(n)),
        brings: me.brings ?? "Asking",
        follows: people.filter(p => v.following.has(p.id)).map(p => p.id),
        circle: v.circles[0]?.id ?? null,
      }}
      people={people}
      circles={communities
        .filter(c => c.format !== "Cohort")
        .map(c => ({ id: c.id, name: c.name, week: c.weekPrompt ?? "", topics: (c.topics ?? []).map(t => t.topic?.name ?? "") }))}
    />
  );
}
