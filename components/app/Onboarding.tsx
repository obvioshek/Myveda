"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import BrandMark from "@/components/landing/Brand";
import { Avatar } from "@/components/app/bits";
import { completeOnboarding, skipOnboarding } from "@/actions/app/profile";
import { BRINGS } from "@/lib/app/labels";
import type { PersonRef } from "@/lib/app/types";
import SubmitButton from "@/components/SubmitButton";

interface Props {
  replay: boolean;
  topics: string[];
  initial: { name: string; topics: string[]; askAbout: string[]; brings: string; follows: string[]; circle: string | null };
  people: (PersonRef & { line: string })[];
  circles: { id: string; name: string; week: string; topics: string[] }[];
}

const toggle = (arr: string[], v: string, max?: number) =>
  arr.includes(v) ? arr.filter(x => x !== v) : max && arr.length >= max ? arr : [...arr, v];

// The steps after a first sign-in: about you, the subjects of interest, a few
// people and one community to follow, and a last word before starting. It can
// be skipped, and replayed later from settings.
export default function Onboarding({ replay, topics, initial, people, circles }: Props) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [name, setName] = useState(initial.name);
  const [chosen, setChosen] = useState<string[]>(initial.topics);
  const [brings, setBrings] = useState(initial.brings);
  const [askAbout, setAskAbout] = useState<string[]>(initial.askAbout);
  const [follows, setFollows] = useState<string[]>(initial.follows);
  const [circle, setCircle] = useState<string | null>(initial.circle);
  const [guess, setGuess] = useState<"documented" | "told" | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // circles that match what you chose first
  const suggestedCircles = [...circles]
    .sort((a, b) => Number(b.topics.some(t => chosen.includes(t))) - Number(a.topics.some(t => chosen.includes(t))))
    .slice(0, 2);
  // The subjects just chosen come first; anything no longer offered is left out.
  const askOptions = Array.from(new Set([...chosen.filter(t => topics.includes(t)), ...topics])).slice(0, 8);
  // The people-and-communities step only shows when there is someone or
  // something to follow, so a new community never shows an empty step.
  const steps = people.length || suggestedCircles.length ? [1, 2, 3, 4] : [1, 2, 4];
  const at = steps.indexOf(step);
  const last = at === steps.length - 1;
  const nameOk = name.trim().length >= 2 && name.trim().length <= 60;
  const nextOff = (step === 1 && chosen.length < 3) || (step === 2 && !nameOk) || (step === 4 && !guess) || busy;

  async function next() {
    if (!last) { setStep(steps[at + 1]); return; }
    setBusy(true);
    const r = await completeOnboarding({ name, topics: chosen, brings, askAbout, follows, circle });
    setBusy(false);
    if (!r.ok) { setError(r.error); return; }
    router.push("/home?welcome=1");
  }

  return (
    <div className="onb">
      <div className="onb-top">
        <span className="brand"><BrandMark />Veda Verse</span>
        <div className="dots" aria-hidden="true">
          {steps.map((i, k) => <span key={i} className={i === step ? "now" : k < at ? "done" : ""} />)}
        </div>
      </div>
      <div className="onb-body">
        <div className="kicker" style={{ fontSize: 13 }} aria-live="polite">Step {at + 1} of {steps.length}</div>

        {step === 1 && (
          <>
            <h1>Which subjects interest you?</h1>
            <p className="lede">Choose three or more. They decide what your daily Edition brings you, and you can change them at any time.</p>
            <div className="wrap-chips" style={{ gap: 8 }} role="group" aria-label="Topics">
              {topics.map(t => (
                <button key={t} type="button" className="pill" aria-pressed={chosen.includes(t)} onClick={() => setChosen(toggle(chosen, t))}>
                  {chosen.includes(t) ? "✓ " : ""}{t}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h1>About you</h1>
            <div className="stack" style={{ gap: 8 }}>
              <label htmlFor="onbName" style={{ fontWeight: 700, fontSize: 15 }}>Your name</label>
              <input
                id="onbName"
                className="input"
                type="text"
                autoComplete="name"
                maxLength={60}
                value={name}
                onChange={e => setName(e.target.value)}
                aria-describedby="onbNameHint"
              />
              <p id="onbNameHint" className="muted" style={{ fontSize: 14, margin: 0 }}>Shown beside your questions and answers. Use the name colleagues know you by.</p>
            </div>
            <div style={{ fontWeight: 700, fontSize: 15, marginTop: 8 }}>What brings you here?</div>
            <div className="stack" style={{ gap: 8 }} role="group" aria-label="What brings you here">
              {BRINGS.map(([name, desc]) => (
                <button key={name} type="button" className="choice" aria-pressed={brings === name} onClick={() => setBrings(name)}>
                  <span style={{ fontWeight: 700, fontSize: 16 }}>{name}</span>
                  <span className="muted" style={{ fontSize: 14 }}>{desc}</span>
                </button>
              ))}
            </div>
            <div style={{ fontWeight: 700, fontSize: 15, marginTop: 8 }}>Ask me about <span className="muted" style={{ fontWeight: 400 }}>(optional, up to 3)</span></div>
            <p className="muted" style={{ marginTop: -12, fontSize: 14 }}>Questions on these subjects will be sent to you.</p>
            <div className="wrap-chips" style={{ gap: 8 }} role="group" aria-label="Ask me about">
              {askOptions.map(t => (
                <button key={t} type="button" className="pill" aria-pressed={askAbout.includes(t)} onClick={() => setAskAbout(toggle(askAbout, t, 3))}>
                  {askAbout.includes(t) ? "✓ " : ""}{t}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h1>Follow a few people and one community</h1>
            <p className="lede">Optional. Their posts and questions will appear in your Edition.</p>
            <div className="stack">
              {people.map(p => (
                <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 0", borderBottom: "2px solid var(--color-divider)" }}>
                  <Avatar person={p} size={44} link={false} />
                  <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontWeight: 700 }}>{p.name}</div><div className="muted" style={{ fontSize: 14 }}>{p.line}</div></div>
                  <button className="btn btn-secondary" type="button" aria-pressed={follows.includes(p.id)} onClick={() => setFollows(toggle(follows, p.id))}>
                    {follows.includes(p.id) ? "Following" : "Follow"}
                  </button>
                </div>
              ))}
            </div>
            <div className="stack">
              {suggestedCircles.map(c => (
                <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 0", borderBottom: "2px solid var(--color-divider)" }}>
                  <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontWeight: 700 }}>{c.name}</div><div className="muted" style={{ fontSize: 14 }}>{c.week}</div></div>
                  <button className="btn btn-secondary" type="button" aria-pressed={circle === c.id} onClick={() => setCircle(circle === c.id ? null : c.id)}>
                    {circle === c.id ? "Joined" : "Join"}
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <h1>One thing before you start</h1>
            <p className="lede">Every post here says what it rests on. Try it on a line you may have heard: is this Documented or Told?</p>
            <blockquote className="quote">“Culture eats strategy for breakfast,” as Peter Drucker said.</blockquote>
            <div className="wrap-chips" style={{ gap: 8 }}>
              <button type="button" className="chip basis-btn lb-documented" aria-pressed={guess === "documented"} onClick={() => setGuess("documented")}>✓ Documented</button>
              <button type="button" className="chip basis-btn lb-told" aria-pressed={guess === "told"} onClick={() => setGuess("told")}>❞ Told</button>
            </div>
            {guess && (
              <p style={{ fontSize: 16, lineHeight: 1.55 }} aria-live="polite">
                {guess === "told"
                  ? "Right. The line is widely credited to Peter Drucker, but it has not been traced to anything he wrote. That is what Told means here: worth repeating, and kept apart from what is on record."
                  : "Not quite. The line is widely credited to Peter Drucker, but it has not been traced to anything he wrote, so it cannot be cited as his. That makes it Told: repeated, not on record."}
              </p>
            )}
          </>
        )}

        {error && <p className="error" role="alert">{error}</p>}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 12 }}>
          {at > 0 && <button className="btn btn-secondary" type="button" onClick={() => setStep(steps[at - 1])}>Back</button>}
          <button className="btn btn-primary" type="button" disabled={nextOff} onClick={next}>
            {last ? (busy ? "Saving…" : replay ? "Back to my Edition" : "See my first Edition") : "Continue"}
          </button>
          <form action={skipOnboarding} style={{ marginLeft: "auto" }}>
            <SubmitButton className="btn btn-ghost" style={{ color: "var(--soft)" }} pending="Skipping…">Skip for now</SubmitButton>
          </form>
        </div>
      </div>
    </div>
  );
}
