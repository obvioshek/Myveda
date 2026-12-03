"use client";

// Named steps on the way through the site, counted by the visitor-count
// provider chosen in lib/analytics.ts. Each step is a name and, at most, the
// chapter it happened in: nothing about the reader. With no provider set,
// nothing is loaded and every call here does nothing.
//
// The steps, in the order a reader meets them (the reading funnel):
//   home-start-reading   the home page's "Start reading" (hero or closing)
//   concept-open         a concept opened, once per concept per visit
//   concept-done         a concept marked done
//   chapter-done         the last concept of a chapter marked done
//   chapter-test         a chapter test started from its chapter
//   chapter-test-done    that test finished with at least one answer (once per test)
//   weekly-signup        the weekly email sign-up sent
// and the step out to the community:
//   community-join       any link into the community: "Join the community"
//                        on the home page, "Ask the community" under a concept,
//                        "Discuss" under a passage, and the header's "Sign in"
//                        (`at` says which)
// and the four ways in from the home page's "What brought you here?" (the
// route funnels), each with `at` naming the route: start (the five-step
// walk), check (the level check), apply (workplace situations), quiz (the
// quiz maker):
//   route-start          a route's button on the home page
//   route-done           the route's own end, once per route per visit: a
//                        link from the walk into a lesson or the chapters,
//                        the level check's results, a situation answered,
//                        a quiz's link copied
// A new step goes in this list and in docs/design-disciplines.md, so the
// funnels there still add up.
export type Step =
  | "home-start-reading" | "concept-open" | "concept-done" | "chapter-done"
  | "chapter-test" | "chapter-test-done" | "weekly-signup" | "community-join"
  | "route-start" | "route-done";

type Data = Record<string, string | number>;
type W = { umami?: { track?: (n: string, d?: Data) => void }; va?: (k: "event", e: { name: string; data?: Data }) => void };

export function track(step: Step, data?: Data) {
  try {
    const w = window as unknown as W;
    if (typeof w.umami?.track === "function") w.umami.track(step, data);
    else if (typeof w.va === "function") w.va("event", data ? { name: step, data } : { name: step });
  } catch { /* counting never gets in the reader's way */ }
}

// Steps already counted in this visit, by key, so a step that the page can
// show again (a concept reopened or restored from the address, a test's
// results restored after a reload) counts once. A funnel counts each step
// once per pass; a repeat would make the step look busier than the one before.
const COUNTED = "vv-opened";
function once(key: string): boolean {
  try {
    const seen: string[] = JSON.parse(sessionStorage.getItem(COUNTED) ?? "[]");
    if (seen.includes(key)) return false;
    sessionStorage.setItem(COUNTED, JSON.stringify([...seen, key].slice(-200)));
  } catch { /* without storage, count each time */ }
  return true;
}
export function trackOpen(chapter: string, id: string) {
  if (once(id)) track("concept-open", { chapter });
}
// A chapter test's results, counted once per test (its start time is the key).
export function trackTestDone(chapter: string, started: number) {
  if (once(`test:${chapter}:${started}`)) track("chapter-test-done", { chapter });
}
// A route reached its end (see the list above), counted once per route per visit.
export type Route = "start" | "check" | "apply" | "quiz";
export function trackRouteDone(at: Route) {
  if (once(`route:${at}`)) track("route-done", { at });
}
