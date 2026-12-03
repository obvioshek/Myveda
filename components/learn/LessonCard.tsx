"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { Check, Lesson } from "@/content/learn";
import { NOTE_PREFIX, openConcept, showToast, useDevice, writeDevice } from "@/components/landing/device";
import { onAllLessons, setDone, useDone } from "./progress";
import { decoded } from "@/lib/app/params";
import { questionId } from "@/content/learn/question-id";
import { recordAnswer, recordedLine } from "./review";
import { saveAsk } from "./ask";
import Listen from "./Listen";
import MixupHint from "./MixupHint";
import ReadingTip from "./ReadingTip";
import ReportProblem from "./ReportProblem";
import { track, trackOpen } from "@/components/landing/track";
import { summaryCard } from "@/content/learn/summary-card";

function Part({ children }: { children: React.ReactNode }) {
  return <span className="part"><i className="sq" aria-hidden="true" />{children}</span>;
}

const Tick = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
);

// The first answer to a question counts for the review list: a wrong one puts
// it there for tomorrow. Trying again after seeing the answer changes nothing.
// "Answer from memory first": when on, each question hides its choices until
// the reader asks for them, so the answer is recalled before it is recognised.
// Recall from memory strengthens retention more than picking from a list
// (Roediger and Karpicke, 2006). The setting stays on this device.
const RECALL_KEY = "learn-recall-first";

function Question({ check, n, rid, mixups, keep, onAnswer }: { check: Check; n: number; rid: string; mixups: string[]; keep: boolean; onAnswer: (right: boolean) => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  const recallFirst = useDevice(RECALL_KEY) === "1";
  const [shown, setShown] = useState(false);
  const covered = recallFirst && !shown && picked === null;
  const [line, setLine] = useState<string | null>(null);
  const first = useRef(true);
  const id = useId();
  const right = picked === check.answer;
  const choose = (i: number) => {
    setPicked(i);
    onAnswer(i === check.answer);
    if (first.current) {
      first.current = false;
      setLine(recordedLine(recordAnswer(rid, i === check.answer, keep)));
    }
  };
  return (
    <div className="ck">
      <p className="ck-q" id={id}>{n}. {check.q}</p>
      {covered && (
        <div className="ck-cover">
          <p>Say your answer to yourself first.</p>
          <button type="button" className="btn btn-secondary ck-show" onClick={() => setShown(true)}>Show the choices</button>
        </div>
      )}
      <div className={covered ? "ck-opts is-covered" : "ck-opts"} role="group" aria-labelledby={id} hidden={covered}>
        {check.options.map((o, i) => {
          const state = picked === i ? (right ? " right" : " wrong") : "";
          return (
            <button key={o} type="button" className={`btn btn-secondary ck-opt${state}`} aria-pressed={picked === i} onClick={() => choose(i)}>{o}</button>
          );
        })}
      </div>
      <div className={picked === null ? "reveal" : "reveal open"} aria-live="polite" inert={picked === null}>
        <div className="reveal-in">
          <p className="ck-a"><b>{right ? "Correct. " : "Not quite. "}</b>{!right && <>The answer is “{check.options[check.answer]}”. </>}{check.why}</p>
          {picked !== null && !right && <MixupHint notes={mixups} />}
          {line && <p className="ck-r">{line} <Link className="link" href="/learn/practice#review" prefetch={false}>Your review</Link></p>}
          {picked !== null && <p className="ck-rp"><ReportProblem what={`The question “${check.q}”`} label="Report a problem with this question" /></p>}
        </div>
      </div>
    </div>
  );
}

function RecallFirst() {
  const on = useDevice(RECALL_KEY) === "1";
  return (
    <label className="pr-check ck-mode">
      <input type="checkbox" checked={on} onChange={e => writeDevice(RECALL_KEY, e.target.checked ? "1" : "")} />
      <span>Answer from memory first: hide the choices until I ask for them</span>
    </label>
  );
}

// One lesson: a concept taught in five steps, opened in place. The closed card
// shows only the concept, so a chapter reads as a short list; opening it starts
// with a small question to answer first, then the core idea, a quick check, the
// Ancient lens, a prompt to reflect on, and the whole thing on one page. Answering every check correctly, or pressing "Mark as
// done", marks the concept done. Notes and progress stay on this device.
export default function LessonCard({ lesson, index, total, next = null, path, chapter, detail, lens, tool = null, mixups = [] }: {
  lesson: Lesson;
  index: number;
  total: number;
  /** The concept after this one, so the summary can lead straight on to it. */
  next?: { id: string; name: string } | null;
  /** The chapter's address, so Continue can lead back here. */
  path: string;
  /** The chapter's title, for "Ask the community about this". */
  chapter: string;
  detail: React.ReactNode;
  lens: React.ReactNode | null;
  /** A calculator for the concept, shown as "Try it" after the core idea. */
  tool?: React.ReactNode | null;
  /** The concept's "Don't confuse it with" hints, shown after a wrong answer (only <b> and <i>). */
  mixups?: string[];
}) {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState<number | null>(null);
  const [right, setRight] = useState<Set<number>>(() => new Set());
  const slug = path.split("/").pop() ?? "";
  const id = `${slug}#${lesson.blockId}`;
  const doneSet = useDone();
  const done = doneSet.has(id);
  // Marking this concept done: say so, and how close the chapter now is to
  // done, since a goal in sight pulls harder than one far off (the goal-gradient
  // effect; see docs/design-disciplines.md). The last one says the chapter is done.
  const markDone = () => {
    setDone(id, true);
    const before = [...doneSet].filter(x => x.startsWith(`${slug}#`) && x !== id).length;
    const left = total - (before + 1);
    track("concept-done", { chapter: slug });
    if (left <= 0) track("chapter-done", { chapter: slug });
    showToast(left <= 0 ? `That’s every concept in ${chapter}. Well done.`
      : `${lesson.name}: done. ${left} more ${left === 1 ? "finishes" : "finish"} the chapter.`);
  };
  const noteKey = `${NOTE_PREFIX}${path}#${lesson.blockId}`;
  const note = useDevice(noteKey);
  const bodyId = useId();
  const beforeId = useId();
  const noteId = useId();
  const core = useRef<HTMLDivElement>(null);

  // A link that points at this lesson (the side list, a search result, Continue)
  // opens it, then brings it into view once it has room.
  useEffect(() => {
    const check = () => {
      if (decoded(window.location.hash.slice(1)) !== lesson.blockId) return;
      setOpen(true);
      openConcept(lesson.name, false, `${path}#${lesson.blockId}`, { title: chapter, total });
      trackOpen(slug, id);
      window.setTimeout(() => document.getElementById(lesson.blockId)?.scrollIntoView({ block: "start" }), 120);
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, [lesson.blockId, lesson.name, path, chapter, total, slug, id]);

  useEffect(() => onAllLessons(setOpen), []);

  // A closed concept stays findable. Its body is hidden "until found", so the
  // browser's find-in-page and links to a passage (#:~:text=) still reach the
  // text, and opening it happens on the match (Nielsen, 2006: deferred content
  // must stay reachable). Answers inside stay inert until a choice is made.
  const bodyIn = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = bodyIn.current;
    if (!el) return;
    const found = () => {
      setOpen(true);
      openConcept(lesson.name, false, `${path}#${lesson.blockId}`, { title: chapter, total });
      trackOpen(slug, id);
    };
    el.addEventListener("beforematch", found);
    return () => el.removeEventListener("beforematch", found);
  }, [lesson.name, lesson.blockId, path, chapter, total, slug, id]);
  useEffect(() => {
    const el = bodyIn.current;
    if (!el) return;
    if (open) { el.removeAttribute("hidden"); return; }
    // Wait for the close to finish sliding before the body is set aside.
    const t = window.setTimeout(() => el.setAttribute("hidden", "until-found"), el.isConnected && el.offsetHeight ? 650 : 0);
    return () => window.clearTimeout(t);
  }, [open]);

  const toggle = () => {
    if (open) { setOpen(false); return; }
    setOpen(true);
    openConcept(lesson.name, true, `${path}#${lesson.blockId}`, { title: chapter, total });
    trackOpen(slug, id);
  };

  const answered = (i: number, ok: boolean) => {
    const next = new Set(right);
    if (ok) next.add(i); else next.delete(i);
    setRight(next);
    if (ok && next.size === lesson.check.length && !done) markDone();
  };

  // Close this concept and open the next where it starts. The next card opens
  // itself when the address names it (see the effect above).
  const goNext = () => {
    if (!next) return;
    setOpen(false);
    if (window.location.hash === `#${next.id}`) window.dispatchEvent(new HashChangeEvent("hashchange"));
    else window.location.hash = next.id;
  };

  const card = summaryCard(lesson);
  const copy = async () => {
    const text = [`${lesson.name}`, "", ...(card.lead ? [card.lead, ""] : []), ...card.points.map(p => `• ${p}`), "", `Remember: ${lesson.summary.memory}`, "", "From Veda Verse, myvedaverse.in"].join("\n");
    try { await navigator.clipboard.writeText(text); showToast("Summary copied."); } catch { showToast("Couldn’t copy. Select the text and copy it instead."); }
  };

  return (
    <article className={done ? "ls done" : "ls"} id={lesson.blockId} aria-label={lesson.name}>
      <div className="ls-head" onClick={e => { if (!(e.target as HTMLElement).closest("button, a")) toggle(); }}>
        <span className="ls-n" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        <div className="ls-hd">
          <span className="sr-only">Concept {index + 1} of {total}. </span>
          <h3 className="ls-title">{lesson.name}</h3>
          <p className="ls-sub">{lesson.intro}</p>
        </div>
        {done && <span className="ls-done"><Tick />Done</span>}
        <button type="button" className="btn btn-secondary ls-open" aria-expanded={open} aria-controls={bodyId} onClick={toggle}>
          <span className="ls-open-l">{open ? "Close" : "Open"}</span><span className="sr-only"> {lesson.name}</span>
          <svg className={open ? "chev up" : "chev"} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
        </button>
      </div>

      <div className={open ? "reveal slow open" : "reveal slow"} id={bodyId}>
        <div className="reveal-in" ref={bodyIn}>
          <div className="ls-body">
            {open && <ReadingTip />}
            <div className="ls-before">
              <span className="label red">Before you read</span>
              <p className="ls-bq" id={beforeId}>{lesson.before.q}</p>
              <div className="choices" role="group" aria-labelledby={beforeId}>
                {lesson.before.choices.map((c, i) => (
                  <button key={c.label} type="button" className="btn btn-secondary" aria-pressed={choice === i} onClick={() => setChoice(i)}>{c.label}</button>
                ))}
              </div>
              <div className={choice !== null ? "reveal open" : "reveal"} aria-live="polite" inert={choice === null}>
                <div className="reveal-in"><p className="ls-ba">{choice !== null && lesson.before.choices[choice].reveal}</p></div>
              </div>
            </div>
            <div className="part-row">
              <Part>Core idea</Part>
              <div className="ls-core" ref={core}>
                {open && <Listen target={core} label={lesson.name} />}
                <p className="core">{lesson.lead}</p>
                {detail}
              </div>
            </div>

            {tool && (
              <div className="part-row">
                <Part>Try it</Part>
                <div className="ls-tool">{tool}</div>
              </div>
            )}

            <div className="part-row">
              <Part>Check yourself</Part>
              <div className="ls-checks">
                <RecallFirst />
                {lesson.check.map((c, i) => <Question key={c.q} check={c} n={i + 1} rid={questionId(slug, lesson.blockId, c.k ?? c.q)} mixups={mixups} keep={i === lesson.check.length - 1} onAnswer={ok => answered(i, ok)} />)}
              </div>
            </div>

            <div className="part-row">
              <Part>Ancient lens</Part>
              {lens
                ? <div className="ls-lens">{lens}</div>
                : <p className="ls-lens-none">No classical passage is paired with this concept yet. A passage is added only where a text truly meets the idea, with its source cited.</p>}
            </div>

            <div className="part-row">
              <Part>Reflect &amp; discuss</Part>
              <div className="reflect">
                <p className="reflect-q">“{lesson.reflect}”</p>
                <div className="note">
                  <label htmlFor={noteId}>Your answer, in a line or two</label>
                  <textarea id={noteId} className="input" rows={2} value={note} onChange={e => writeDevice(noteKey, e.target.value)} placeholder="Write yours before you read on." />
                  <span className="note-line">{note ? "Saved on this device. Only you can see it." : "Kept on this device. Nobody sees it unless you share it."}</span>
                </div>
                <p className="ls-ask">
                  Still unsure, or see it differently?{" "}
                  <Link className="link" href="/home" prefetch={false} onClick={() => saveAsk(lesson.name, chapter)} data-track="community-join" data-track-at="concept" data-track-chapter={slug}>Ask the community about this</Link>
                  <span className="ls-ask-note">You’ll sign in first if you haven’t. Your note above stays private.</span>
                </p>
              </div>
            </div>

            <div className="part-row">
              <Part>One-page summary</Part>
              <div className="ls-sum">
                <div className="pair-2">
                  <div className="cell">
                    <span className="story-h">{lesson.name}</span>
                    {/* The idea first, the line to remember last: the two places a
                        reader recalls best (principle 15). */}
                    {card.lead && <p className="ls-lead">{card.lead}</p>}
                    <ul className="ls-points">{card.points.map(p => <li key={p}>{p}</li>)}</ul>
                  </div>
                  <div className="cell red">
                    <span className="story-h">Remember</span>
                    <p>{lesson.summary.memory}</p>
                  </div>
                </div>
                <div className="btn-row">
                  <button type="button" data-haptic className={done ? "btn btn-secondary" : "btn btn-primary"} aria-pressed={done} onClick={() => { if (done) setDone(id, false); else markDone(); }}>
                    {done ? <><Tick />Done. Mark as not done</> : "Mark as done"}
                  </button>
                  {next ? (
                    <button type="button" className={done ? "btn btn-primary ls-next" : "btn btn-secondary ls-next"} onClick={goNext}>
                      <span><span className="ls-next-k">Next</span> {next.name}</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
                    </button>
                  ) : (
                    <Link className={done ? "btn btn-primary ls-next" : "btn btn-secondary ls-next"} href={`/learn/practice?chapter=${slug}`} prefetch={false} data-track="chapter-test" data-track-chapter={slug}>
                      <span><span className="ls-next-k">Last concept</span> Test yourself on the chapter</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
                    </Link>
                  )}
                </div>
                <div className="ls-more">
                  <button type="button" className="btn btn-ghost" onClick={copy}>Copy this summary</button>
                  <Link className="btn btn-ghost" href={`/learn/practice?recall=${slug}/${lesson.blockId}`} prefetch={false}>Recall it from a blank page</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
