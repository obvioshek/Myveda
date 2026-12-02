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
//   weekly-signup        the weekly email sign-up sent
// and the step out to the community:
//   community-join       any "Join the community" link
// A new step goes in this list and in docs/design-disciplines.md, so the
// funnels there still add up.
export type Step =
  | "home-start-reading" | "concept-open" | "concept-done" | "chapter-done"
  | "chapter-test" | "weekly-signup" | "community-join";

type Data = Record<string, string | number>;
type W = { umami?: { track?: (n: string, d?: Data) => void }; va?: (k: "event", e: { name: string; data?: Data }) => void };

export function track(step: Step, data?: Data) {
  try {
    const w = window as unknown as W;
    if (typeof w.umami?.track === "function") w.umami.track(step, data);
    else if (typeof w.va === "function") w.va("event", data ? { name: step, data } : { name: step });
  } catch { /* counting never gets in the reader's way */ }
}

// Concepts already counted as opened in this visit, so reopening one, or the
// page restoring it from the address, counts once.
const OPENED = "vv-opened";
export function trackOpen(chapter: string, id: string) {
  try {
    const seen: string[] = JSON.parse(sessionStorage.getItem(OPENED) ?? "[]");
    if (seen.includes(id)) return;
    sessionStorage.setItem(OPENED, JSON.stringify([...seen, id].slice(-200)));
  } catch { /* without storage, count each opening */ }
  track("concept-open", { chapter });
}
